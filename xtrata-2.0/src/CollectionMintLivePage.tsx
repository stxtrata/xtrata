import { isCollectionV15, isFixedPriceCollection, readCollectionV15FeeUnits, quoteCollectionV15Mint, type CollectionV15FeeUnits } from '../packages/xtrata-sdk/src/collection-v15';
import { buildCollectionAssetPreviewUrl } from './lib/collections/inventory-replacement';
import { startJourney, event } from './lib/telemetry/client';
import { classify } from './lib/telemetry/classify';
import { useCallback, useEffect, useMemo, useRef, useState, type SyntheticEvent } from 'react';
import { showContractCall } from './lib/wallet/connect';
import { sha256 } from '@noble/hashes/sha256';
import {
  bufferCV,
  callReadOnlyFunction,
  ClarityType,
  cvToValue,
  listCV,
  type PostCondition,
  PostConditionMode,
  principalCV,
  stringAsciiCV,
  uintCV,
  validateStacksAddress,
  type ClarityValue
} from '@stacks/transactions';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createXtrataClient } from './lib/contract/client';
import { getContractId } from './lib/contract/config';
import {
  batchChunks,
  CHUNK_SIZE,
  chunkBytes,
  computeExpectedHash,
  FEE_BATCH_SIZE
} from './lib/chunking/hash';
import {
  buildCollectionSmallSingleTxStxPostConditions,
  buildCollectionSealStxPostConditions,
  buildMintBeginStxPostConditions,
  buildSealStxPostConditions,
  resolveCollectionBeginSpendCapMicroStx,
  resolveCollectionSmallSingleTxSpendCapMicroStx,
  resolveCollectionSealSpendCapMicroStx,
  resolveSealSpendCapMicroStx
} from './lib/mint/post-conditions';
import { resolveCollectionContractLink } from './lib/collections/contract-link';
import {
  formatMiningFeeMicroStx,
  type CollectionMiningFeeGuidance
} from './lib/collection-mint/mining-fee-guidance';
import { formatMicroStxWithUsd } from './lib/pricing/format';
import { useUsdPriceBook } from './lib/pricing/hooks';
import {
  isDisplayedCollectionMintFree,
  resolveCollectionMintPricingMetadata,
  type CollectionMintPricingMetadata
} from './lib/collection-mint/pricing-metadata';
import { resolveCollectionMintPriceTone } from './lib/collection-mint/price-tone';
import {
  resolveCollectionMintPaymentModel,
  type CollectionMintPaymentModel
} from './lib/collection-mint/payment-model';
import { findFirstMatchInBatches } from './lib/collection-mint/resume-scan';
import {
  collectionSingleTxChunkLimit,
  shouldUseCollectionSmallSingleTx,
  supportsCollectionSmallSingleTx
} from './lib/collection-mint/routing';
import { parseDeployPricingLockSnapshot } from './lib/deploy/pricing-lock';
import { PUBLIC_CONTRACT } from './config/public';
import {
  DEFAULT_TOKEN_URI,
  TX_DELAY_SECONDS
} from './lib/mint/constants';
import { getNetworkFromAddress, getNetworkMismatch } from './lib/network/guard';
import { toStacksNetwork } from './lib/network/stacks';
import type { NetworkType } from './lib/network/types';
import type { UploadState } from './lib/protocol/types';
import {
  applyThemeToDocument,
  coerceThemeMode,
  resolveInitialTheme,
  THEME_OPTIONS,
  type ThemeMode,
  writeThemePreference
} from './lib/theme/preferences';
import { getMediaKind } from './lib/viewer/content';
import {
  loadInscriptionFromCache,
  loadInscriptionThumbnailFromCache,
  saveInscriptionThumbnailToCache,
  saveInscriptionToCache
} from './lib/viewer/cache';
import { shouldUsePixelatedImageRendering } from './lib/viewer/image-rendering';
import { createImageThumbnail, THUMBNAIL_SIZE } from './lib/viewer/thumbnail';
import { getTokenThumbnailKey, useTokenSummaries } from './lib/viewer/queries';
import { createObjectUrl } from './lib/utils/blob';
import { bytesToHex } from './lib/utils/encoding';
import { resolveMintedAssetsFast, runWithConcurrency } from './lib/collection-mint/minted-assets';
import { formatBytes } from './lib/utils/format';
import { createStacksWalletAdapter } from './lib/wallet/adapter';
import { createWalletSessionStore } from './lib/wallet/session';
import type { WalletSession } from './lib/wallet/types';
import AddressLabel from './components/AddressLabel';
import LinkifiedText from './components/LinkifiedText';
import CollectionCoverImage from './components/CollectionCoverImage';
import TokenCardMedia from './components/TokenCardMedia';
import WalletTopBar from './components/WalletTopBar';

const walletSessionStore = createWalletSessionStore();
const CONTRACT_NAME_PATTERN = /^[a-zA-Z][a-zA-Z0-9-_]{0,127}$/;
const HASH_HEX_PATTERN = /^[0-9a-f]{64}$/;
const MINT_CHUNK_BATCH_SIZE = 30;
// The large single-item preview under the gallery is off for now; tiles play inline.
const SHOW_GALLERY_DETAIL = false;
const STATUS_REFRESH_ACTIVE_MS = 6_000;
const STATUS_REFRESH_BACKGROUND_MS = 20_000;
const STATUS_REFRESH_MINTING_MS = 3_000;
const MINTED_SCAN_BATCH_SIZE = 8;
const CHAIN_SYNC_INTERVAL_MS = 3_000;
const CHAIN_SYNC_MAX_ATTEMPTS = 25;
const COLLECTION_UPLOAD_EXPIRY_BLOCKS = 4_320;
const APPROX_BLOCKS_PER_DAY = 144;
const COLLECTION_SNAPSHOT_CACHE_MS = 2 * 60_000;
const COLLECTION_ASSET_BYTES_CACHE_MS = 10 * 60_000;
const RESUMABLE_LOOKUP_CACHE_MS = 10_000;
const RESERVATION_SCAN_BATCH_SIZE = 6;
const RESERVATION_SCAN_COMPUTE_BATCH_SIZE = 3;
const CANONICAL_HASH_STORAGE_PREFIX = 'xtrata-live-canonical-hashes';
const XTRATA_APP_ICON_DATA_URI =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="%23f97316"/><path d="M18 20h28v6H18zm0 12h28v6H18zm0 12h28v6H18z" fill="white"/></svg>';

type StepState = 'idle' | 'pending' | 'done' | 'error';

type CollectionMintLivePageProps = {
  collectionKey: string;
};

type CollectionRecord = {
  id: string;
  slug: string;
  display_name: string | null;
  artist_address: string | null;
  contract_address: string | null;
  state: string;
  metadata?: Record<string, unknown> | null;
};

type CollectionAsset = {
  asset_id: string;
  path: string;
  filename: string | null;
  mime_type: string;
  expected_hash: string | null;
  total_bytes: number;
  total_chunks: number;
  state: string;
};

type CollectionContractTarget = {
  address: string;
  contractName: string;
  network: NetworkType;
};

type ContractStatus = {
  paused: boolean | null;
  finalized: boolean | null;
  mintPrice: bigint | null;
  coreFeeUnitMicroStx: bigint | null;
  v15Fees: CollectionV15FeeUnits | null;
  activePhaseId: bigint | null;
  activePhaseMintPrice: bigint | null;
  maxSupply: bigint | null;
  mintedCount: bigint | null;
  reservedCount: bigint | null;
};

type TxPayload = {
  txId: string;
};

type MintProgress = {
  reservedMintPrice: bigint | null;
  hasReservation: boolean;
  uploadState: UploadState | null;
  tokenId: bigint | null;
};

type ResumableLookupCacheEntry = {
  owner: string;
  checkedAt: number;
  assetId: string | null;
  promise: Promise<string | null> | null;
};

type CollectionMintPricingConfig = {
  mode: CollectionMintPricingMetadata['mode'];
  mintPriceMicroStx: bigint | null;
  onChainMintPriceMicroStx: bigint | null;
  absorbedSealFeeMicroStx: bigint | null;
  absorbedBeginFeeMicroStx: bigint | null;
  absorbedProtocolFeeMicroStx: bigint | null;
  absorptionModel: string | null;
};

type CollectionSnapshot = {
  collection: CollectionRecord;
  assets: CollectionAsset[];
  feeGuidance: CollectionMiningFeeGuidance | null;
};

type TimedCacheEntry<T> = {
  updatedAt: number;
  value: T;
};

const collectionSnapshotCache = new Map<string, TimedCacheEntry<CollectionSnapshot>>();
const collectionSnapshotInFlight = new Map<string, Promise<CollectionSnapshot>>();
const collectionAssetBytesCache = new Map<string, TimedCacheEntry<Uint8Array>>();
const collectionAssetBytesInFlight = new Map<string, Promise<Uint8Array>>();

const readTimedCache = <T,>(
  cache: Map<string, TimedCacheEntry<T>>,
  key: string,
  maxAgeMs: number
) => {
  const record = cache.get(key);
  if (!record) {
    return null;
  }
  if (Date.now() - record.updatedAt > maxAgeMs) {
    cache.delete(key);
    return null;
  }
  return record.value;
};

const writeTimedCache = <T,>(cache: Map<string, TimedCacheEntry<T>>, key: string, value: T) => {
  cache.set(key, {
    updatedAt: Date.now(),
    value
  });
};

const cloneBytes = (value: Uint8Array) => new Uint8Array(value);

const isActiveCollectionAssetState = (value: unknown) => {
  const state = String(value ?? '')
    .trim()
    .toLowerCase();
  return state !== 'expired' && state !== 'sold-out';
};

const toText = (value: unknown) => {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
};

const toMultilineText = (value: unknown) => {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\r\n/g, '\n');
};

const toRecord = (value: unknown): Record<string, unknown> | null => {
  if (!value || typeof value !== 'object') {
    return null;
  }
  return value as Record<string, unknown>;
};

type CollectionLivePreviewImageProps = {
  src: string;
  alt: string;
  loading?: 'lazy' | 'eager';
  mimeType?: string | null;
  isSvgSource?: boolean;
};

const CollectionLivePreviewImage = ({
  src,
  alt,
  loading,
  mimeType,
  isSvgSource
}: CollectionLivePreviewImageProps) => {
  const [pixelatePreview, setPixelatePreview] = useState(false);

  useEffect(() => {
    setPixelatePreview(false);
  }, [src, mimeType, isSvgSource]);

  const handleLoad = useCallback(
    (event: SyntheticEvent<HTMLImageElement>) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const nextPixelate = shouldUsePixelatedImageRendering({
        naturalWidth: target.naturalWidth || 0,
        naturalHeight: target.naturalHeight || 0,
        renderedWidth: rect.width,
        renderedHeight: rect.height,
        mimeType,
        isSvgSource
      });
      setPixelatePreview((previous) => (previous === nextPixelate ? previous : nextPixelate));
    },
    [mimeType, isSvgSource]
  );

  return (
    <img
      src={src}
      alt={alt}
      loading={loading ?? 'lazy'}
      decoding="async"
      onLoad={handleLoad}
      className={pixelatePreview ? 'preview-media--pixelated' : undefined}
    />
  );
};

type CollectionLiveGalleryMediaProps = {
  asset: CollectionAsset;
  previewUrl: string;
  collectionTitle: string;
  loading?: 'lazy' | 'eager';
};

const CollectionLiveGalleryMedia = ({
  asset,
  previewUrl,
  collectionTitle,
  loading
}: CollectionLiveGalleryMediaProps) => {
  const mediaKind = getMediaKind(asset.mime_type);
  if (mediaKind === 'image' || mediaKind === 'svg') {
    return (
      <CollectionLivePreviewImage
        src={previewUrl}
        alt={`${collectionTitle} artwork`}
        loading={loading}
        mimeType={asset.mime_type}
        isSvgSource={mediaKind === 'svg'}
      />
    );
  }
  if (mediaKind === 'video') {
    return <video src={previewUrl} controls preload="metadata" />;
  }
  if (mediaKind === 'audio') {
    return <audio src={previewUrl} controls preload="metadata" />;
  }
  if (mediaKind === 'html' || mediaKind === 'text') {
    return (
      <iframe
        src={previewUrl}
        title={asset.filename ?? asset.path}
        sandbox="allow-scripts"
      />
    );
  }
  return (
    <span className="collection-live-page__gallery-fallback">{asset.mime_type || 'binary'}</span>
  );
};

type CollectionLiveCachedImageMediaProps = {
  asset: CollectionAsset;
  tokenId: bigint | null;
  previewUrl: string;
  collectionTitle: string;
  contractId: string;
};

const CollectionLiveCachedImageMedia = ({
  asset,
  tokenId,
  previewUrl,
  collectionTitle,
  contractId
}: CollectionLiveCachedImageMediaProps) => {
  const queryClient = useQueryClient();
  const thumbnailSeededRef = useRef(false);
  const thumbnailQuery = useQuery({
    queryKey:
      tokenId === null
        ? ['collection-live', 'gallery-thumbnail', previewUrl]
        : getTokenThumbnailKey(contractId, tokenId),
    enabled: tokenId !== null,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async () => {
      if (tokenId === null) {
        return null;
      }
      return loadInscriptionThumbnailFromCache(contractId, tokenId);
    }
  });
  const thumbnailUrl = useMemo(() => {
    const thumbnail = thumbnailQuery.data;
    if (!thumbnail?.data || thumbnail.data.length === 0) {
      return null;
    }
    return createObjectUrl(thumbnail.data, thumbnail.mimeType ?? 'image/webp');
  }, [thumbnailQuery.data]);

  useEffect(() => {
    if (!thumbnailUrl) {
      return;
    }
    return () => {
      URL.revokeObjectURL(thumbnailUrl);
    };
  }, [thumbnailUrl]);

  useEffect(() => {
    thumbnailSeededRef.current = false;
  }, [previewUrl, tokenId]);

  useEffect(() => {
    if (tokenId === null) {
      return;
    }
    if (thumbnailQuery.data?.data && thumbnailQuery.data.data.length > 0) {
      return;
    }
    if (thumbnailSeededRef.current) {
      return;
    }
    thumbnailSeededRef.current = true;
    let cancelled = false;
    const run = async () => {
      try {
        const response = await fetch(previewUrl, {
          cache: 'force-cache'
        });
        if (!response.ok) {
          return;
        }
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (bytes.length === 0) {
          return;
        }
        await saveInscriptionToCache(contractId, tokenId, bytes, asset.mime_type);
        const thumbnail = await createImageThumbnail({
          bytes,
          mimeType: asset.mime_type,
          size: THUMBNAIL_SIZE
        });
        if (!thumbnail || thumbnail.data.length === 0 || cancelled) {
          return;
        }
        await saveInscriptionThumbnailToCache(contractId, tokenId, thumbnail.data, {
          mimeType: thumbnail.mimeType,
          width: thumbnail.width,
          height: thumbnail.height
        });
        if (cancelled) {
          return;
        }
        queryClient.setQueryData(getTokenThumbnailKey(contractId, tokenId), {
          data: thumbnail.data,
          mimeType: thumbnail.mimeType,
          width: thumbnail.width,
          height: thumbnail.height
        });
      } catch {
        // Fall back to the collection preview route when cache seeding fails.
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [asset.mime_type, contractId, previewUrl, queryClient, thumbnailQuery.data, tokenId]);

  if (thumbnailUrl) {
    return (
      <CollectionLivePreviewImage
        src={thumbnailUrl}
        alt={`${collectionTitle} artwork`}
        loading="lazy"
        mimeType={asset.mime_type}
        isSvgSource={asset.mime_type.trim().toLowerCase() === 'image/svg+xml'}
      />
    );
  }

  return (
    <CollectionLiveGalleryMedia
      asset={asset}
      previewUrl={previewUrl}
      collectionTitle={collectionTitle}
      loading="lazy"
    />
  );
};

type CollectionLiveCachedDetailMediaProps = {
  asset: CollectionAsset;
  tokenId: bigint | null;
  previewUrl: string;
  collectionTitle: string;
  contractId: string;
};

const CollectionLiveCachedDetailMedia = ({
  asset,
  tokenId,
  previewUrl,
  collectionTitle,
  contractId
}: CollectionLiveCachedDetailMediaProps) => {
  const queryClient = useQueryClient();
  const contentSeededRef = useRef(false);
  // HTML/text must run from its server URL: a blob: copy cannot resolve the
  // relative /i/<id> requests recursive inscriptions make ("Player unavailable").
  const mediaKind = getMediaKind(asset.mime_type);
  const isDocument = mediaKind === 'html' || mediaKind === 'text';
  const cachedContentKey = useMemo(
    () => ['collection-live', 'detail-content', contractId, tokenId?.toString() ?? 'none'],
    [contractId, tokenId]
  );
  const cachedContentQuery = useQuery({
    queryKey: cachedContentKey,
    enabled: tokenId !== null && !isDocument,
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async () => {
      if (tokenId === null) {
        return null;
      }
      return loadInscriptionFromCache(contractId, tokenId);
    }
  });
  const cachedContentUrl = useMemo(() => {
    const cached = cachedContentQuery.data;
    if (!cached?.data || cached.data.length === 0) {
      return null;
    }
    return createObjectUrl(cached.data, cached.mimeType ?? asset.mime_type);
  }, [asset.mime_type, cachedContentQuery.data]);

  useEffect(() => {
    if (!cachedContentUrl) {
      return;
    }
    return () => {
      URL.revokeObjectURL(cachedContentUrl);
    };
  }, [cachedContentUrl]);

  useEffect(() => {
    contentSeededRef.current = false;
  }, [previewUrl, tokenId]);

  useEffect(() => {
    if (tokenId === null || isDocument) {
      return;
    }
    if (cachedContentQuery.data?.data && cachedContentQuery.data.data.length > 0) {
      return;
    }
    if (contentSeededRef.current) {
      return;
    }
    contentSeededRef.current = true;
    let cancelled = false;
    const run = async () => {
      try {
        const response = await fetch(previewUrl, {
          cache: 'force-cache'
        });
        if (!response.ok) {
          return;
        }
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (bytes.length === 0) {
          return;
        }
        const resolvedMimeType = response.headers.get('content-type')?.trim() || asset.mime_type;
        await saveInscriptionToCache(contractId, tokenId, bytes, resolvedMimeType);
        if (
          getMediaKind(resolvedMimeType) === 'image' ||
          getMediaKind(resolvedMimeType) === 'svg'
        ) {
          const thumbnail = await createImageThumbnail({
            bytes,
            mimeType: resolvedMimeType,
            size: THUMBNAIL_SIZE
          });
          if (thumbnail && thumbnail.data.length > 0) {
            await saveInscriptionThumbnailToCache(contractId, tokenId, thumbnail.data, {
              mimeType: thumbnail.mimeType,
              width: thumbnail.width,
              height: thumbnail.height
            });
            if (!cancelled) {
              queryClient.setQueryData(getTokenThumbnailKey(contractId, tokenId), {
                data: thumbnail.data,
                mimeType: thumbnail.mimeType,
                width: thumbnail.width,
                height: thumbnail.height
              });
            }
          }
        }
        if (cancelled) {
          return;
        }
        queryClient.setQueryData(cachedContentKey, {
          data: bytes,
          mimeType: resolvedMimeType
        });
      } catch {
        // Fall back to the collection preview route when cache seeding fails.
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [
    asset.mime_type,
    cachedContentKey,
    cachedContentQuery.data,
    contractId,
    isDocument,
    previewUrl,
    queryClient,
    tokenId
  ]);

  return (
    <CollectionLiveGalleryMedia
      asset={asset}
      previewUrl={isDocument ? previewUrl : cachedContentUrl ?? previewUrl}
      collectionTitle={collectionTitle}
      loading="eager"
    />
  );
};

const getCollectionLivePosterLabel = (mimeType: string) => {
  const mediaKind = getMediaKind(mimeType);
  switch (mediaKind) {
    case 'audio':
      return 'AUDIO';
    case 'video':
      return 'VIDEO';
    case 'html':
      return 'HTML';
    case 'text':
      return 'TEXT';
    case 'svg':
      return 'SVG';
    case 'image':
      return 'IMAGE';
    default:
      return 'MEDIA';
  }
};

type CollectionLiveGalleryCardMediaProps = {
  asset: CollectionAsset;
  tokenId: bigint | null;
  previewUrl: string;
  collectionTitle: string;
  senderAddress: string;
  client: ReturnType<typeof createXtrataClient>;
  contractId: string;
};

const CollectionLiveGalleryCardMedia = ({
  asset,
  tokenId,
  previewUrl,
  collectionTitle,
  senderAddress,
  client,
  contractId
}: CollectionLiveGalleryCardMediaProps) => {
  const mediaKind = getMediaKind(asset.mime_type);
  const dependencyIdsQuery = useQuery({
    queryKey: [
      'collection-live',
      'gallery-dependencies',
      contractId,
      tokenId?.toString() ?? 'none'
    ],
    enabled: tokenId !== null && mediaKind !== 'image' && mediaKind !== 'svg',
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      if (tokenId === null) {
        return [] as bigint[];
      }
      return client.getDependencies(tokenId, senderAddress).catch(() => [] as bigint[]);
    }
  });
  const dependencyPreviewIds = useMemo(
    () => (dependencyIdsQuery.data ?? []).slice(0, 8),
    [dependencyIdsQuery.data]
  );
  const { tokenQueries: dependencyQueries } = useTokenSummaries({
    client,
    senderAddress,
    tokenIds: dependencyPreviewIds,
    enabled: dependencyPreviewIds.length > 0,
    contractIdOverride: contractId
  });
  const representativeDependencyToken = useMemo(
    () =>
      dependencyQueries
        .map((query) => query.data ?? null)
        .find((token) => {
          const mimeType = token?.meta?.mimeType ?? null;
          const dependencyKind = getMediaKind(mimeType);
          return dependencyKind === 'image' || dependencyKind === 'svg';
        }) ?? null,
    [dependencyQueries]
  );

  if (mediaKind === 'image' || mediaKind === 'svg') {
    return (
      <CollectionLiveCachedImageMedia
        asset={asset}
        tokenId={tokenId}
        previewUrl={previewUrl}
        collectionTitle={collectionTitle}
        contractId={contractId}
      />
    );
  }

  if (mediaKind === 'html' || mediaKind === 'text') {
    // Runs from its server URL so recursive /i/<id> requests resolve.
    return (
      <iframe
        className="collection-live-page__gallery-live-frame"
        src={previewUrl}
        title={asset.filename ?? asset.path}
        sandbox="allow-scripts"
        loading="lazy"
      />
    );
  }

  if (representativeDependencyToken) {
    return (
      <TokenCardMedia
        token={representativeDependencyToken}
        contractId={representativeDependencyToken.sourceContractId ?? contractId}
        senderAddress={senderAddress}
        client={client}
        pixelateOnUpscale
        letterboxNonSquare
      />
    );
  }

  return (
    <div className="collection-live-page__gallery-poster">
      <span className="collection-live-page__gallery-poster-badge">
        {getCollectionLivePosterLabel(asset.mime_type)}
      </span>
      <span className="collection-live-page__gallery-poster-title">
        {asset.filename ?? asset.path}
      </span>
      <span className="collection-live-page__gallery-poster-note">Preview on selection</span>
    </div>
  );
};

const parseJsonResponse = async <T,>(response: Response, label: string) => {
  const text = await response.text();
  let payload: unknown = null;
  if (text.length > 0) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      const snippet = text.slice(0, 180).replace(/\s+/g, ' ').trim();
      throw new Error(`${label} is not JSON: ${snippet}`);
    }
  }
  if (!response.ok) {
    const message =
      payload &&
      typeof payload === 'object' &&
      typeof (payload as { error?: unknown }).error === 'string'
        ? ((payload as { error: string }).error ?? '').trim()
        : '';
    throw new Error(message || `${label} request failed (${response.status}).`);
  }
  return payload as T;
};

const unwrapReadOnly = (value: ClarityValue) => {
  if (value.type === ClarityType.ResponseOk) {
    return value.value;
  }
  if (value.type === ClarityType.ResponseErr) {
    throw new Error('Read-only call failed.');
  }
  return value;
};

const parseUintCv = (value: ClarityValue) => {
  const parsed = cvToValue(value) as unknown;
  if (parsed === null || parsed === undefined) {
    return null;
  }
  if (typeof parsed === 'bigint') {
    return parsed;
  }
  if (typeof parsed === 'string') {
    try {
      return BigInt(parsed);
    } catch {
      return null;
    }
  }
  if (typeof parsed === 'number') {
    if (!Number.isFinite(parsed)) {
      return null;
    }
    return BigInt(Math.floor(parsed));
  }
  if (parsed && typeof parsed === 'object' && 'value' in (parsed as Record<string, unknown>)) {
    const raw = (parsed as { value?: unknown }).value;
    if (typeof raw === 'bigint') {
      return raw;
    }
    if (typeof raw !== 'string' || raw.length === 0) {
      return null;
    }
    try {
      return BigInt(raw);
    } catch {
      return null;
    }
  }
  return null;
};

const parseMintedIndexTokenId = (value: ClarityValue) => {
  const optional = value.type === ClarityType.ResponseOk ? value.value : value;
  if (optional.type !== ClarityType.OptionalSome) {
    return null;
  }
  const tuple = optional.value;
  if (tuple.type !== ClarityType.Tuple) {
    return null;
  }
  const tokenIdCv = tuple.data['token-id'];
  if (!tokenIdCv) {
    return null;
  }
  return parseUintCv(tokenIdCv);
};

const normalizeHashHex = (value: string | null | undefined) => {
  const normalized = (value ?? '').trim().toLowerCase().replace(/^0x/, '');
  if (!HASH_HEX_PATTERN.test(normalized)) {
    return null;
  }
  return normalized;
};

const hashHexToBytes = (hashHex: string) => {
  const normalized = normalizeHashHex(hashHex);
  if (!normalized) {
    return null;
  }
  const bytes = new Uint8Array(32);
  for (let index = 0; index < 32; index += 1) {
    bytes[index] = Number.parseInt(normalized.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
};

const inferNetworkFromContract = (value: string) => getNetworkFromAddress(value) ?? 'mainnet';

const parseContractId = (value: string): CollectionContractTarget | null => {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const [address = '', contractName = ''] = trimmed.split('.');
  if (!validateStacksAddress(address) || !CONTRACT_NAME_PATTERN.test(contractName)) {
    return null;
  }
  return {
    address,
    contractName,
    network: inferNetworkFromContract(address)
  };
};

const toMicroStxLabel = (value: bigint | null) => {
  if (value === null) {
    return 'Unknown';
  }
  const negative = value < 0n;
  const normalized = negative ? -value : value;
  const whole = normalized / 1_000_000n;
  const fraction = (normalized % 1_000_000n).toString().padStart(6, '0');
  const fractionTrimmed = fraction.replace(/0+$/, '');
  const base = fractionTrimmed.length > 0 ? `${whole}.${fractionTrimmed}` : `${whole}`;
  return `${negative ? '-' : ''}${base} STX`;
};

const humanizeStateLabel = (value: string) => {
  const normalized = value.trim().replace(/[-_]+/g, ' ');
  if (!normalized) {
    return 'Unknown';
  }
  return normalized.replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatCount = (value: bigint | null) => {
  if (value === null) {
    return 'Unknown';
  }
  return value.toString();
};

const formatItemLabel = (value: bigint) => (value === 1n ? 'item' : 'items');

const pause = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(() => resolve(), ms);
  });

const toPositiveInteger = (value: number) => {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const normalized = Math.floor(value);
  return normalized > 0 ? normalized : 0;
};

const resolveAssetChunkCount = (asset: CollectionAsset) => {
  const totalChunks = toPositiveInteger(asset.total_chunks);
  if (totalChunks > 0) {
    return totalChunks;
  }
  const totalBytes = toPositiveInteger(asset.total_bytes);
  if (totalBytes <= 0) {
    return 0;
  }
  return Math.ceil(totalBytes / CHUNK_SIZE);
};

const toResumeStorageKey = (collectionId: string, address: string | null) => {
  if (!collectionId || !address) {
    return null;
  }
  return `xtrata-live-resume:${collectionId}:${address.toUpperCase()}`;
};

const toCanonicalHashStorageKey = (collectionId: string) => {
  if (!collectionId) {
    return null;
  }
  return `${CANONICAL_HASH_STORAGE_PREFIX}:${collectionId}`;
};

const shuffleAssets = (assets: CollectionAsset[]) => {
  const next = [...assets];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[target];
    next[target] = current;
  }
  return next;
};

const resolveCollectionMintPricingConfig = (
  metadata: Record<string, unknown> | null
): CollectionMintPricingConfig => {
  const pricing = resolveCollectionMintPricingMetadata(metadata?.pricing);
  return {
    mode: pricing.mode,
    mintPriceMicroStx: pricing.mintPriceMicroStx,
    onChainMintPriceMicroStx: pricing.onChainMintPriceMicroStx,
    absorbedSealFeeMicroStx: pricing.absorbedSealFeeMicroStx,
    absorbedBeginFeeMicroStx: pricing.absorbedBeginFeeMicroStx,
    absorbedProtocolFeeMicroStx: pricing.absorbedProtocolFeeMicroStx,
    absorptionModel: pricing.absorptionModel
  };
};

const isOptionalSome = (value: ClarityValue | null) => {
  if (!value) {
    return false;
  }
  const resolved = value.type === ClarityType.ResponseOk ? value.value : value;
  return resolved.type === ClarityType.OptionalSome;
};

export default function CollectionMintLivePage(props: CollectionMintLivePageProps) {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => resolveInitialTheme());
  const [walletSession, setWalletSession] = useState<WalletSession>(() =>
    walletSessionStore.load()
  );
  const [walletPending, setWalletPending] = useState(false);
  const usdPriceBook = useUsdPriceBook().data ?? null;
  const [collection, setCollection] = useState<CollectionRecord | null>(null);
  const [assets, setAssets] = useState<CollectionAsset[]>([]);
  const [feeGuidance, setFeeGuidance] = useState<CollectionMiningFeeGuidance | null>(null);
  const [collectionLoading, setCollectionLoading] = useState(false);
  const [collectionMessage, setCollectionMessage] = useState<string | null>(null);
  const [contractStatus, setContractStatus] = useState<ContractStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusLastUpdatedAt, setStatusLastUpdatedAt] = useState<number | null>(null);
  const [mintPending, setMintPending] = useState(false);
  const [mintRoute, setMintRoute] = useState<'single' | 'staged' | null>(null);
  const [mintMessage, setMintMessage] = useState<string | null>(null);
  const [mintLog, setMintLog] = useState<string[]>([]);
  const [mintedTokenIds, setMintedTokenIds] = useState<Record<string, string>>({});
  const [collectionTokenNumberByGlobalId, setCollectionTokenNumberByGlobalId] = useState<
    Record<string, number>
  >({});
  const [collectionIndexCount, setCollectionIndexCount] = useState(0);
  const [collectionIndexSyncPending, setCollectionIndexSyncPending] = useState(false);
  const [collectionIndexSyncMessage, setCollectionIndexSyncMessage] = useState<string | null>(null);
  const galleryDetailRef = useRef<HTMLDivElement | null>(null);
  const previousSelectedGalleryAssetIdRef = useRef<string | null>(null);
  const resumableLookupCacheRef = useRef<ResumableLookupCacheEntry | null>(null);
  const canonicalHashStorageLoadedRef = useRef(false);
  const [canonicalHashHexByAssetId, setCanonicalHashHexByAssetId] = useState<
    Record<string, string>
  >({});
  const [mintedScanPending, setMintedScanPending] = useState(false);
  const [pendingMintAssetIds, setPendingMintAssetIds] = useState<string[]>([]);
  const [selectedGalleryAssetId, setSelectedGalleryAssetId] = useState<string | null>(null);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [resumeAssetId, setResumeAssetId] = useState<string | null>(null);
  const [showMintGuide, setShowMintGuide] = useState(false);
  const [beginState, setBeginState] = useState<StepState>('idle');
  const [uploadState, setUploadState] = useState<StepState>('idle');
  const [sealState, setSealState] = useState<StepState>('idle');
  const [batchProgress, setBatchProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [txDelaySeconds, setTxDelaySeconds] = useState<number | null>(null);
  const [txDelayLabel, setTxDelayLabel] = useState<string | null>(null);

  const normalizedCollectionKey = useMemo(() => props.collectionKey.trim(), [props.collectionKey]);

  const walletAdapter = useMemo(
    () =>
      createStacksWalletAdapter({
        appName: 'Xtrata Collection Mint',
        appIcon:
          'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="%23f97316"/><path d="M18 20h28v6H18zm0 12h28v6H18zm0 12h28v6H18z" fill="white"/></svg>'
      }),
    []
  );

  const metadata = useMemo(() => toRecord(collection?.metadata) ?? null, [collection]);
  const deployPricingLock = useMemo(() => parseDeployPricingLockSnapshot(metadata), [metadata]);
  const templateVersion = useMemo(() => toText(metadata?.templateVersion), [metadata]);
  const collectionMintPaymentModel = useMemo(
    () => resolveCollectionMintPaymentModel(templateVersion),
    [templateVersion]
  );
  const collectionMintPricingConfig = useMemo(
    () => resolveCollectionMintPricingConfig(metadata),
    [metadata]
  );
  // Keep legacy v1.1 compatibility (mint price charged at begin) while allowing
  // v1.2 collections to charge only protocol fee at begin and settle price at seal.
  const chargeMintPriceAtBegin = collectionMintPaymentModel !== 'seal';
  const metadataCollection = useMemo(() => toRecord(metadata?.collection) ?? null, [metadata]);
  const metadataCollectionPage = useMemo(
    () => toRecord(metadata?.collectionPage) ?? null,
    [metadata]
  );
  const metadataCover = useMemo(
    () => toRecord(metadataCollectionPage?.coverImage) ?? null,
    [metadataCollectionPage]
  );
  const resolvedCollectionId = useMemo(() => toText(collection?.id), [collection]);
  const resolvedCollectionSlug = useMemo(() => toText(collection?.slug), [collection]);
  const resumeStorageKey = useMemo(
    () => toResumeStorageKey(resolvedCollectionId, walletSession.address ?? null),
    [resolvedCollectionId, walletSession.address]
  );
  const canonicalHashStorageKey = useMemo(
    () => toCanonicalHashStorageKey(resolvedCollectionId),
    [resolvedCollectionId]
  );

  const collectionContract = useMemo(() => {
    const resolved = resolveCollectionContractLink({
      collectionId: toText(collection?.id),
      collectionSlug: toText(collection?.slug),
      contractAddress: toText(collection?.contract_address),
      metadata
    });
    if (!resolved) {
      return null;
    }
    return {
      address: resolved.address,
      contractName: resolved.contractName,
      network: inferNetworkFromContract(resolved.address)
    } as CollectionContractTarget;
  }, [collection, metadata]);

  const coreContract = useMemo(() => {
    const configuredCore = parseContractId(toText(metadata?.coreContractId));
    if (configuredCore) {
      return configuredCore;
    }
    return {
      address: PUBLIC_CONTRACT.address,
      contractName: PUBLIC_CONTRACT.contractName,
      network: PUBLIC_CONTRACT.network
    } satisfies CollectionContractTarget;
  }, [metadata]);

  const usesV15 = isCollectionV15(templateVersion);
  // v1.7: one fixed collector price for every file; protocol fees come out of it.
  const fixedPrice = isFixedPriceCollection(templateVersion);

  const coreClient = useMemo(
    () =>
      createXtrataClient({
        contract: {
          address: coreContract.address,
          contractName: coreContract.contractName,
          network: coreContract.network
        }
      }),
    [coreContract]
  );
  const coreContractId = useMemo(() => getContractId(coreContract), [coreContract]);

  const networkMismatch = useMemo(
    () =>
      collectionContract
        ? getNetworkMismatch(collectionContract.network, walletSession.network)
        : null,
    [collectionContract, walletSession.network]
  );

  const imageAssets = useMemo(
    () =>
      assets.filter((asset) => {
        if (!isActiveCollectionAssetState(asset.state)) {
          return false;
        }
        const mime = asset.mime_type.trim().toLowerCase();
        return mime.startsWith('image/');
      }),
    [assets]
  );

  const mintableAssets = useMemo(
    () => assets.filter((asset) => isActiveCollectionAssetState(asset.state)),
    [assets]
  );

  const largestMintableAsset = useMemo(() => {
    if (mintableAssets.length === 0) {
      return null;
    }
    let selected: CollectionAsset | null = null;
    let maxChunks = 0;
    for (const asset of mintableAssets) {
      const chunkCount = resolveAssetChunkCount(asset);
      if (chunkCount <= maxChunks) {
        continue;
      }
      maxChunks = chunkCount;
      selected = asset;
    }
    if (!selected) {
      return null;
    }
    return {
      totalChunks: maxChunks,
      totalBytes: toPositiveInteger(selected.total_bytes)
    };
  }, [mintableAssets]);

  const mintedGallery = useMemo(() => {
    const minted = mintableAssets.filter(
      (asset) => typeof mintedTokenIds[asset.asset_id] === 'string'
    );
    minted.sort((left, right) => {
      const leftGlobal = mintedTokenIds[left.asset_id] ?? '';
      const rightGlobal = mintedTokenIds[right.asset_id] ?? '';
      const leftLocal = leftGlobal ? collectionTokenNumberByGlobalId[leftGlobal] : undefined;
      const rightLocal = rightGlobal ? collectionTokenNumberByGlobalId[rightGlobal] : undefined;
      if (typeof leftLocal === 'number' && typeof rightLocal === 'number') {
        return leftLocal - rightLocal;
      }
      if (typeof leftLocal === 'number') {
        return -1;
      }
      if (typeof rightLocal === 'number') {
        return 1;
      }
      const leftName = left.filename ?? left.path;
      const rightName = right.filename ?? right.path;
      return leftName.localeCompare(rightName);
    });
    return minted;
  }, [collectionTokenNumberByGlobalId, mintableAssets, mintedTokenIds]);

  useEffect(() => {
    if (mintedGallery.length === 0) {
      if (selectedGalleryAssetId !== null) {
        setSelectedGalleryAssetId(null);
      }
      return;
    }
    if (
      selectedGalleryAssetId &&
      mintedGallery.some((asset) => asset.asset_id === selectedGalleryAssetId)
    ) {
      return;
    }
    setSelectedGalleryAssetId(mintedGallery[0]?.asset_id ?? null);
  }, [mintedGallery, selectedGalleryAssetId]);

  const galleryReadSenderAddress = useMemo(
    () => walletSession.address ?? coreContract.address,
    [walletSession.address, coreContract.address]
  );
  // How many of this collection's minted tokens the connected wallet owns.
  // A failed owner read is "could not check", never "you own none".
  const mintedGlobalTokenIds = useMemo(
    () =>
      Array.from(new Set(Object.values(mintedTokenIds).filter((id) => /^\d+$/.test(id)))).sort(
        (left, right) => Number(left) - Number(right)
      ),
    [mintedTokenIds]
  );
  const myHoldingsQuery = useQuery({
    queryKey: [
      'collection-live',
      'my-holdings',
      coreContractId,
      walletSession.address ?? 'none',
      mintedGlobalTokenIds.join(',')
    ],
    enabled: Boolean(walletSession.address) && mintedGlobalTokenIds.length > 0,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const wallet = walletSession.address ?? '';
      const owned: string[] = [];
      let failed = 0;
      const queue = [...mintedGlobalTokenIds];
      const worker = async () => {
        while (queue.length > 0) {
          const id = queue.shift()!;
          try {
            const owner = await coreClient.getOwner(BigInt(id), wallet);
            if (owner && owner === wallet) owned.push(id);
          } catch {
            failed += 1;
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(4, queue.length) }, worker));
      return { owned, failed };
    }
  });
  const myHoldingsCount = myHoldingsQuery.data?.owned.length ?? 0;
  const myOwnedTokenIds = useMemo(
    () => new Set(myHoldingsQuery.data?.owned ?? []),
    [myHoldingsQuery.data]
  );
  const myHoldingsUnknown =
    Boolean(walletSession.address) &&
    (myHoldingsQuery.isError || ((myHoldingsQuery.data?.failed ?? 0) > 0 && myHoldingsCount === 0));

  const selectedGalleryAsset = useMemo(() => {
    if (mintedGallery.length === 0) {
      return null;
    }
    if (selectedGalleryAssetId) {
      const matched = mintedGallery.find((asset) => asset.asset_id === selectedGalleryAssetId);
      if (matched) {
        return matched;
      }
    }
    return mintedGallery[0] ?? null;
  }, [mintedGallery, selectedGalleryAssetId]);

  const selectedGalleryTokenId = useMemo(() => {
    if (!selectedGalleryAsset) {
      return null;
    }
    const raw = mintedTokenIds[selectedGalleryAsset.asset_id];
    if (!raw) {
      return null;
    }
    try {
      return BigInt(raw);
    } catch {
      return null;
    }
  }, [mintedTokenIds, selectedGalleryAsset]);

  const selectedGalleryTokenIdLabel = useMemo(
    () => selectedGalleryTokenId?.toString() ?? null,
    [selectedGalleryTokenId]
  );

  const selectedGalleryLocalTokenNumber = useMemo(() => {
    if (!selectedGalleryTokenIdLabel) {
      return null;
    }
    const localTokenNumber = collectionTokenNumberByGlobalId[selectedGalleryTokenIdLabel];
    return typeof localTokenNumber === 'number' ? localTokenNumber : null;
  }, [collectionTokenNumberByGlobalId, selectedGalleryTokenIdLabel]);

  const selectedGalleryPreviewUrl = useMemo(() => {
    if (!selectedGalleryAsset || !resolvedCollectionId) {
      return null;
    }
    return buildCollectionAssetPreviewUrl(resolvedCollectionId, selectedGalleryAsset.asset_id, {
      version: selectedGalleryAsset.expected_hash
    });
  }, [resolvedCollectionId, selectedGalleryAsset]);

  const selectedGalleryDetailsQuery = useQuery({
    queryKey: [
      'collection-live',
      resolvedCollectionId || normalizedCollectionKey || 'unknown',
      'selected-gallery-token',
      selectedGalleryTokenIdLabel ?? 'none'
    ],
    enabled: selectedGalleryTokenId !== null && galleryReadSenderAddress.length > 0,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      if (selectedGalleryTokenId === null) {
        return null;
      }
      const [meta, tokenUri] = await Promise.all([
        coreClient
          .getInscriptionMeta(selectedGalleryTokenId, galleryReadSenderAddress)
          .catch(() => null),
        coreClient.getTokenUri(selectedGalleryTokenId, galleryReadSenderAddress).catch(() => null)
      ]);
      return {
        meta,
        tokenUri
      };
    }
  });

  const selectedGalleryMeta = selectedGalleryDetailsQuery.data?.meta ?? null;
  const selectedGalleryTokenUri = selectedGalleryDetailsQuery.data?.tokenUri ?? null;
  const selectedGalleryOwnerAddress = selectedGalleryMeta?.owner ?? null;
  const selectedGalleryCreatorAddress = selectedGalleryMeta?.creator ?? null;
  const selectedGalleryMimeType =
    selectedGalleryMeta?.mimeType ?? selectedGalleryAsset?.mime_type ?? 'Unknown';
  const selectedGalleryTotalSize =
    selectedGalleryMeta?.totalSize ??
    (selectedGalleryAsset ? BigInt(toPositiveInteger(selectedGalleryAsset.total_bytes)) : null);
  const selectedGalleryTotalChunks =
    selectedGalleryMeta?.totalChunks ??
    (selectedGalleryAsset ? BigInt(resolveAssetChunkCount(selectedGalleryAsset)) : null);
  const selectedGallerySealed = selectedGalleryMeta?.sealed ?? null;
  const selectedGalleryFinalHash = selectedGalleryMeta?.finalHash
    ? bytesToHex(selectedGalleryMeta.finalHash)
    : null;
  const selectedGalleryMainViewerHref = useMemo(() => {
    if (!selectedGalleryTokenIdLabel) {
      return '/';
    }
    return `/x/${encodeURIComponent(selectedGalleryTokenIdLabel)}`;
  }, [selectedGalleryTokenIdLabel]);
  const selectedGalleryCreatorViewerHref = useMemo(() => {
    if (!selectedGalleryCreatorAddress) {
      return null;
    }
    return `/?viewer-wallet=${encodeURIComponent(selectedGalleryCreatorAddress)}`;
  }, [selectedGalleryCreatorAddress]);

  useEffect(() => {
    const currentAssetId = selectedGalleryAsset?.asset_id ?? null;
    const previousAssetId = previousSelectedGalleryAssetIdRef.current;
    previousSelectedGalleryAssetIdRef.current = currentAssetId;
    if (!currentAssetId || !galleryDetailRef.current) {
      return;
    }
    if (!previousAssetId || previousAssetId === currentAssetId) {
      return;
    }
    galleryDetailRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, [selectedGalleryAsset]);

  const fallbackCoverUrl = useMemo(() => {
    const fallback = imageAssets[0];
    if (!fallback || !resolvedCollectionId) {
      return null;
    }
    const query = new URLSearchParams({
      assetId: fallback.asset_id,
      purpose: 'cover'
    });
    return `/collections/${encodeURIComponent(
      resolvedCollectionId
    )}/asset-preview?${query.toString()}`;
  }, [imageAssets, resolvedCollectionId]);

  const collectionTitle = useMemo(
    () =>
      toText(collection?.display_name) ||
      toText(metadataCollection?.name) ||
      toText(collection?.slug) ||
      'Untitled collection',
    [collection, metadataCollection]
  );

  const collectionDescription = useMemo(
    () =>
      toMultilineText(metadataCollectionPage?.description) ||
      toMultilineText(metadataCollection?.description) ||
      'This collection is live on Xtrata.',
    [metadataCollection, metadataCollectionPage]
  );
  const artistAddress = useMemo(() => toText(collection?.artist_address), [collection]);
  const artistNetwork = useMemo(
    () =>
      (artistAddress ? getNetworkFromAddress(artistAddress) : null) ??
      collectionContract?.network ??
      null,
    [artistAddress, collectionContract]
  );

  const collectionSymbol = useMemo(
    () => toText(metadataCollection?.symbol) || 'NO-TICKER',
    [metadataCollection]
  );

  const collectionState = toText(collection?.state).toLowerCase() || 'unknown';
  const published = collectionState === 'published';

  const remaining = useMemo(() => {
    if (!contractStatus?.maxSupply || contractStatus.mintedCount === null) {
      return null;
    }
    const reserved = contractStatus.reservedCount ?? 0n;
    const used = contractStatus.mintedCount + reserved;
    if (used >= contractStatus.maxSupply) {
      return 0n;
    }
    return contractStatus.maxSupply - used;
  }, [contractStatus]);

  const soldOut = useMemo(() => {
    if (!contractStatus) {
      return false;
    }
    if (remaining !== null && remaining <= 0n) {
      return true;
    }
    if (contractStatus.finalized === true) {
      return true;
    }
    if (
      contractStatus.maxSupply !== null &&
      contractStatus.mintedCount !== null &&
      contractStatus.mintedCount >= contractStatus.maxSupply
    ) {
      return true;
    }
    return false;
  }, [contractStatus, remaining]);
  const shouldProbeWalletReservation = useMemo(
    () => (contractStatus?.reservedCount ?? 0n) > 0n && remaining !== null && remaining <= 0n,
    [contractStatus?.reservedCount, remaining]
  );

  const mintUnavailableReason = useMemo(() => {
    if (!published) {
      return 'This collection is not live yet.';
    }
    if (!collectionContract) {
      return 'Collection contract details are missing.';
    }
    if (usesV15 && !contractStatus?.v15Fees) return 'Verified core fee information is unavailable. Refresh collection status before minting.';
    if (contractStatus?.paused) {
      return 'Minting is currently paused.';
    }
    if (contractStatus?.finalized) {
      return 'Minting is finalized.';
    }
    if (remaining !== null && remaining <= 0n) {
      if ((contractStatus?.reservedCount ?? 0n) > 0n) {
        return null;
      }
      return 'This collection is sold out.';
    }
    if (mintableAssets.length === 0) {
      return 'No staged assets are available for minting.';
    }
    return null;
  }, [
    collectionContract, usesV15, contractStatus?.v15Fees,
    contractStatus?.finalized,
    contractStatus?.paused,
    contractStatus?.reservedCount,
    mintableAssets.length,
    published,
    remaining
  ]);

  const appendMintLog = useCallback((message: string) => {
    setMintLog((current) => [...current, message].slice(-20));
  }, []);

  const resetSteps = useCallback(() => {
    setMintRoute(null);
    setBeginState('idle');
    setUploadState('idle');
    setSealState('idle');
    setBatchProgress(null);
    setTxDelaySeconds(null);
    setTxDelayLabel(null);
  }, []);

  const pauseBeforeNextTx = useCallback(async (label: string) => {
    setTxDelayLabel(label);
    for (let remaining = TX_DELAY_SECONDS; remaining > 0; remaining -= 1) {
      setTxDelaySeconds(remaining);
      await pause(1000);
    }
    setTxDelaySeconds(null);
    setTxDelayLabel(null);
  }, []);

  const normalizeMintError = useCallback((error: unknown) => {
    const raw = error instanceof Error ? error.message : String(error);
    const normalized = raw.toLowerCase();
    if (normalized.includes('bad nonce')) {
      return 'Wallet nonce is behind a pending transaction. Wait for confirmations, then click Resume mint.';
    }
    if (normalized.includes('(err u105)') || normalized.includes('contract error u105')) {
      return 'Mint session was not found on-chain (u105). Click Resume mint to restart safely from chain state.';
    }
    if (normalized.includes('(err u2)')) {
      return 'STX payout transfer failed (err u2). A payout recipient is likely the same as the minting wallet. Use a different minter wallet or update payout recipients/splits.';
    }
    if (normalized.includes('(err u122)') || normalized.includes('contract error u122')) {
      return 'This asset hash is already sealed on-chain (u122). Refresh collection status and continue with the next item.';
    }
    if (normalized.includes('u123')) return 'This file is not registered in the collection inventory. The collection owner must register it before minting.';
    if (normalized.includes('u124')) return 'This file is reserved by another buyer. Choose another item or wait for the reservation to be released.';
    if (normalized.includes('post-condition check failure')) {
      return 'Wallet safety checks blocked this transaction. This usually means payout settings or mint price changed. Refresh status and retry.';
    }
    if (normalized.includes('wallet cancelled') || normalized.includes('failed to broadcast')) {
      return 'Wallet cancelled or could not broadcast. No new mint step was confirmed. You can safely resume.';
    }
    return raw;
  }, []);

  const v15Quote = useCallback((chunks: number) => {
    const units = contractStatus?.v15Fees;
    const price = contractStatus?.activePhaseMintPrice ?? contractStatus?.mintPrice;
    if (!units || price == null || chunks < 1) return null;
    return quoteCollectionV15Mint(units, chunks, price, { fixedPrice });
  }, [contractStatus, fixedPrice]);

  const useMintPriceSealCap =
    !usesV15 && collectionMintPaymentModel === 'seal' &&
    contractStatus?.activePhaseMintPrice === null &&
    collectionMintPricingConfig.mode === 'price-includes-seal-fee' &&
    collectionMintPricingConfig.onChainMintPriceMicroStx !== null &&
    collectionMintPricingConfig.onChainMintPriceMicroStx === (contractStatus?.mintPrice ?? null) &&
    collectionMintPricingConfig.mintPriceMicroStx !== null;
  const useMintPriceTotalCap =
    !usesV15 && collectionMintPaymentModel === 'seal' &&
    contractStatus?.activePhaseMintPrice === null &&
    collectionMintPricingConfig.mode === 'price-includes-total-fees' &&
    collectionMintPricingConfig.onChainMintPriceMicroStx !== null &&
    collectionMintPricingConfig.onChainMintPriceMicroStx === (contractStatus?.mintPrice ?? null) &&
    collectionMintPricingConfig.mintPriceMicroStx !== null;

  const resolveBeginSpendCapForMintPriceTotal = useCallback(() => {
    if (!useMintPriceTotalCap) {
      return null;
    }
    return resolveCollectionBeginSpendCapMicroStx({
      mintPrice: contractStatus?.mintPrice ?? null,
      activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
      protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
      chargeMintPriceAtBegin
    });
  }, [
    chargeMintPriceAtBegin,
    contractStatus?.activePhaseMintPrice,
    contractStatus?.coreFeeUnitMicroStx,
    contractStatus?.mintPrice,
    useMintPriceTotalCap
  ]);

  const resolveMintBeginPostConditions = useCallback(
    (sender: string) => {
      if (usesV15) return buildMintBeginStxPostConditions({ sender, mintPrice: v15Quote(1)?.begin ?? null });
      const beginSpendCap = resolveCollectionBeginSpendCapMicroStx({
        mintPrice: contractStatus?.mintPrice ?? null,
        activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
        protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
        chargeMintPriceAtBegin
      });
      if (beginSpendCap === null) {
        return null;
      }
      return buildMintBeginStxPostConditions({
        sender,
        mintPrice: beginSpendCap
      });
    },
    [
      usesV15, v15Quote,
      chargeMintPriceAtBegin,
      contractStatus?.activePhaseMintPrice,
      contractStatus?.coreFeeUnitMicroStx,
      contractStatus?.mintPrice
    ]
  );

  const resolveSealPostConditions = useCallback(
    (sender: string, totalChunks: number) => {
      if (usesV15) return buildMintBeginStxPostConditions({ sender, mintPrice: v15Quote(totalChunks)?.seal ?? null });
      if (collectionMintPaymentModel === 'begin') {
        // Temporary legacy compatibility (v1.1): mint price already paid at begin.
        return buildSealStxPostConditions({
          sender,
          protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
          totalChunks
        });
      }
      if (useMintPriceTotalCap) {
        const beginCap = resolveBeginSpendCapForMintPriceTotal();
        if (beginCap === null || collectionMintPricingConfig.mintPriceMicroStx === null) {
          return null;
        }
        const sealCap = collectionMintPricingConfig.mintPriceMicroStx - beginCap;
        if (sealCap < 0n) {
          return null;
        }
        return buildMintBeginStxPostConditions({
          sender,
          mintPrice: sealCap
        });
      }
      if (useMintPriceSealCap) {
        return buildMintBeginStxPostConditions({
          sender,
          mintPrice: collectionMintPricingConfig.mintPriceMicroStx
        });
      }
      return buildCollectionSealStxPostConditions({
        sender,
        mintPrice: contractStatus?.mintPrice ?? null,
        activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
        protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
        totalChunks
      });
    },
    [
      usesV15, v15Quote,
      collectionMintPaymentModel,
      collectionMintPricingConfig.mintPriceMicroStx,
      collectionMintPricingConfig.mode,
      collectionMintPricingConfig.onChainMintPriceMicroStx,
      resolveBeginSpendCapForMintPriceTotal,
      useMintPriceTotalCap,
      useMintPriceSealCap,
      contractStatus?.activePhaseMintPrice,
      contractStatus?.coreFeeUnitMicroStx,
      contractStatus?.mintPrice
    ]
  );

  const resolveSingleTxSealSpendCapOverride = useCallback(() => {
    if (useMintPriceSealCap) {
      return collectionMintPricingConfig.mintPriceMicroStx;
    }
    if (useMintPriceTotalCap) {
      const beginCap = resolveBeginSpendCapForMintPriceTotal();
      if (beginCap === null || collectionMintPricingConfig.mintPriceMicroStx === null) {
        return null;
      }
      const sealCap = collectionMintPricingConfig.mintPriceMicroStx - beginCap;
      return sealCap >= 0n ? sealCap : null;
    }
    return undefined;
  }, [
    collectionMintPricingConfig.mintPriceMicroStx,
    resolveBeginSpendCapForMintPriceTotal,
    useMintPriceSealCap,
    useMintPriceTotalCap
  ]);

  const resolveSmallSingleTxSpendCap = useCallback(
    (totalChunks: number) => {
      if (usesV15) return v15Quote(totalChunks)?.total ?? null;
      const sealSpendCapOverride = resolveSingleTxSealSpendCapOverride();
      if (sealSpendCapOverride === null) {
        return null;
      }
      return resolveCollectionSmallSingleTxSpendCapMicroStx({
        mintPrice: contractStatus?.mintPrice ?? null,
        activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
        protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
        totalChunks,
        chargeMintPriceAtBegin,
        sealSpendCapMicroStx: sealSpendCapOverride === undefined ? null : sealSpendCapOverride
      });
    },
    [
      usesV15, v15Quote,
      chargeMintPriceAtBegin,
      collectionMintPricingConfig.mintPriceMicroStx,
      contractStatus?.activePhaseMintPrice,
      contractStatus?.coreFeeUnitMicroStx,
      contractStatus?.mintPrice,
      resolveSingleTxSealSpendCapOverride,
      useMintPriceTotalCap,
      useMintPriceSealCap
    ]
  );

  const resolveSmallSingleTxPostConditions = useCallback(
    (sender: string, totalChunks: number) => {
      if (usesV15) return buildMintBeginStxPostConditions({ sender, mintPrice: v15Quote(totalChunks)?.total ?? null });
      const sealSpendCapOverride = resolveSingleTxSealSpendCapOverride();
      if (sealSpendCapOverride === null) {
        return null;
      }
      return buildCollectionSmallSingleTxStxPostConditions({
        sender,
        mintPrice: contractStatus?.mintPrice ?? null,
        activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
        protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
        totalChunks,
        chargeMintPriceAtBegin,
        sealSpendCapMicroStx: sealSpendCapOverride === undefined ? null : sealSpendCapOverride
      });
    },
    [
      usesV15, v15Quote,
      chargeMintPriceAtBegin,
      collectionMintPricingConfig.mintPriceMicroStx,
      contractStatus?.activePhaseMintPrice,
      contractStatus?.coreFeeUnitMicroStx,
      contractStatus?.mintPrice,
      resolveSingleTxSealSpendCapOverride,
      useMintPriceTotalCap,
      useMintPriceSealCap
    ]
  );

  const fetchAssetBytes = useCallback(
    // `version` (the file's content hash) keys every cache layer, so a file
    // replaced while the collection was paused is never served from a stale copy.
    async (assetId: string, version?: string | null) => {
      if (!resolvedCollectionId) {
        throw new Error('Collection id missing.');
      }
      const cacheKey = `${resolvedCollectionId}:${assetId}:${version ?? ''}`;
      const cached = readTimedCache(
        collectionAssetBytesCache,
        cacheKey,
        COLLECTION_ASSET_BYTES_CACHE_MS
      );
      if (cached) {
        return cloneBytes(cached);
      }
      const inFlight = collectionAssetBytesInFlight.get(cacheKey);
      if (inFlight) {
        return cloneBytes(await inFlight);
      }
      const loadPromise = (async () => {
        const response = await fetch(
          buildCollectionAssetPreviewUrl(resolvedCollectionId, assetId, { version }),
          { cache: 'default' }
        );
        if (!response.ok) {
          const text = (await response.text()).slice(0, 180).replace(/\s+/g, ' ').trim();
          throw new Error(
            `Unable to load asset bytes (${response.status})${text ? `: ${text}` : ''}.`
          );
        }
        const bytes = new Uint8Array(await response.arrayBuffer());
        writeTimedCache(collectionAssetBytesCache, cacheKey, bytes);
        return bytes;
      })();
      collectionAssetBytesInFlight.set(cacheKey, loadPromise);
      try {
        return cloneBytes(await loadPromise);
      } finally {
        collectionAssetBytesInFlight.delete(cacheKey);
      }
    },
    [resolvedCollectionId]
  );

  const loadCollectionSnapshot = useCallback(async () => {
    if (!normalizedCollectionKey) {
      setCollection(null);
      setAssets([]);
      setFeeGuidance(null);
      setCollectionMessage('Collection key missing from URL.');
      return;
    }
    setCollectionLoading(true);
    setCollectionMessage(null);
    try {
      const cached = readTimedCache(
        collectionSnapshotCache,
        normalizedCollectionKey,
        COLLECTION_SNAPSHOT_CACHE_MS
      );
      let snapshot: CollectionSnapshot;
      if (cached) {
        snapshot = cached;
      } else {
        const inFlight = collectionSnapshotInFlight.get(normalizedCollectionKey);
        if (inFlight) {
          snapshot = await inFlight;
        } else {
          const loadPromise = (async () => {
            const collectionResponse = await fetch(
              `/collections/${encodeURIComponent(normalizedCollectionKey)}`,
              {
                cache: 'default'
              }
            );
            const loadedCollection = await parseJsonResponse<CollectionRecord>(
              collectionResponse,
              'Collection'
            );
            const loadedCollectionId = toText(loadedCollection.id);
            if (!loadedCollectionId) {
              throw new Error('Collection record is missing an id.');
            }
            const [assetsResponse, feeGuidanceResponse] = await Promise.all([
              fetch(`/collections/${encodeURIComponent(loadedCollectionId)}/assets`, {
                cache: 'default'
              }),
              fetch(`/collections/${encodeURIComponent(loadedCollectionId)}/fee-guidance`, {
                cache: 'default'
              })
            ]);
            const loadedAssets = await parseJsonResponse<CollectionAsset[]>(
              assetsResponse,
              'Collection assets'
            );
            let loadedFeeGuidance: CollectionMiningFeeGuidance | null = null;
            try {
              loadedFeeGuidance = await parseJsonResponse<CollectionMiningFeeGuidance>(
                feeGuidanceResponse,
                'Collection fee guidance'
              );
            } catch {
              loadedFeeGuidance = null;
            }
            const nextSnapshot = {
              collection: loadedCollection,
              assets: loadedAssets,
              feeGuidance: loadedFeeGuidance
            } satisfies CollectionSnapshot;
            writeTimedCache(collectionSnapshotCache, normalizedCollectionKey, nextSnapshot);
            return nextSnapshot;
          })();
          collectionSnapshotInFlight.set(normalizedCollectionKey, loadPromise);
          try {
            snapshot = await loadPromise;
          } finally {
            collectionSnapshotInFlight.delete(normalizedCollectionKey);
          }
        }
      }
      setCollection(snapshot.collection);
      setAssets(snapshot.assets);
      setFeeGuidance(snapshot.feeGuidance);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setCollection(null);
      setAssets([]);
      setFeeGuidance(null);
      setCollectionMessage(message);
    } finally {
      setCollectionLoading(false);
    }
  }, [normalizedCollectionKey]);

  const loadContractStatus = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!collectionContract) {
        setContractStatus(null);
        setStatusLastUpdatedAt(null);
        return null;
      }
      const silent = options?.silent ?? false;
      if (!silent) {
        setStatusLoading(true);
        setStatusMessage(null);
      }
      try {
        const network = toStacksNetwork(collectionContract.network);
        const senderAddress = walletSession.address ?? collectionContract.address;
        const readOnly = async (functionName: string) => {
          const value = await callReadOnlyFunction({
            contractAddress: collectionContract.address,
            contractName: collectionContract.contractName,
            functionName,
            functionArgs: [],
            senderAddress,
            network
          });
          return unwrapReadOnly(value);
        };

        const [pausedCv, finalizedCv, mintPriceCv, maxSupplyCv, mintedCountCv, reservedCountCv] =
          await Promise.all([
            readOnly('is-paused'),
            readOnly('get-finalized'),
            readOnly('get-mint-price'),
            readOnly('get-max-supply'),
            readOnly('get-minted-count'),
            readOnly('get-reserved-count')
          ]);
        const coreFeeUnitMicroStx = await coreClient.getFeeUnit(senderAddress).catch(() => null);
        let v15Fees: CollectionV15FeeUnits | null = null;
        if (usesV15) {
          const locked = await readOnly('get-locked-core-contract');
          if (String(cvToValue(locked)) !== getContractId(coreContract) ||
              coreContract.contractName !== 'xtrata-v3-2-3' || coreContract.network !== collectionContract.network)
            throw new Error('Collection v1.5 must be pinned to the configured v3.2.3 core on this network.');
          v15Fees = await readCollectionV15FeeUnits(async functionName => parseUintCv(unwrapReadOnly(await callReadOnlyFunction({
            contractAddress: coreContract.address, contractName: coreContract.contractName,
            functionName, functionArgs: [], senderAddress, network
          }))));
        }

        const activePhaseCv = await readOnly('get-active-phase');
        const activePhaseId = parseUintCv(activePhaseCv);
        let activePhaseMintPrice: bigint | null = null;
        if (activePhaseId !== null && activePhaseId > 0n) {
          const phaseCv = await callReadOnlyFunction({
            contractAddress: collectionContract.address,
            contractName: collectionContract.contractName,
            functionName: 'get-phase',
            functionArgs: [uintCV(activePhaseId)],
            senderAddress,
            network
          });
          const phaseValue = unwrapReadOnly(phaseCv);
          if (phaseValue.type === ClarityType.OptionalSome) {
            const tuple = phaseValue.value;
            if (tuple.type === ClarityType.Tuple) {
              const phasePriceCv = tuple.data['mint-price'];
              if (phasePriceCv) {
                activePhaseMintPrice = parseUintCv(phasePriceCv);
              }
            }
          }
        }

        const nextStatus = {
          paused: Boolean(cvToValue(pausedCv)),
          finalized: Boolean(cvToValue(finalizedCv)),
          mintPrice: parseUintCv(mintPriceCv),
          coreFeeUnitMicroStx,
          v15Fees,
          activePhaseId,
          activePhaseMintPrice,
          maxSupply: parseUintCv(maxSupplyCv),
          mintedCount: parseUintCv(mintedCountCv),
          reservedCount: parseUintCv(reservedCountCv)
        } satisfies ContractStatus;
        setContractStatus(nextStatus);
        setStatusMessage(null);
        setStatusLastUpdatedAt(Date.now());
        return nextStatus;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (usesV15) setContractStatus(null);
        setStatusMessage(`Unable to refresh contract status: ${message}`);
        return null;
      } finally {
        if (!silent) {
          setStatusLoading(false);
        }
      }
    },
    [collectionContract, coreClient, coreContract, usesV15, walletSession.address]
  );

  const readCollectionMintOwner = useCallback(async (tokenId: bigint, senderAddress: string) => {
    if (!collectionContract) throw new Error('Collection contract is missing.');
    const value = unwrapReadOnly(await callReadOnlyFunction({
      contractAddress: collectionContract.address, contractName: collectionContract.contractName,
      functionName: 'get-token-mint-context', functionArgs: [uintCV(tokenId)], senderAddress,
      network: toStacksNetwork(collectionContract.network)
    }));
    if (value.type === ClarityType.OptionalNone) return null;
    if (value.type !== ClarityType.OptionalSome || value.value.type !== ClarityType.Tuple)
      throw new Error('Collection mint receipt is invalid.');
    const owner = value.value.data.owner;
    return owner ? String(cvToValue(owner)) : null;
  }, [collectionContract]);

  // Minted indexes are append-only, so entries and token hashes are cached for the page's life.
  const mintedIndexCacheRef = useRef<{ key: string; ids: Map<number, string> }>({ key: '', ids: new Map() });
  const tokenHashCacheRef = useRef<Map<string, string>>(new Map());
  const mintedScanSeqRef = useRef(0);
  const canonicalHashRef = useRef<Record<string, string>>({});
  canonicalHashRef.current = canonicalHashHexByAssetId;

  const readMintedTokenIdsRange = useCallback(
    async (from: number, to: number, senderAddress: string): Promise<Array<string | null>> => {
      if (!collectionContract) throw new Error('Collection contract is missing.');
      const key = `${collectionContract.address}.${collectionContract.contractName}`;
      if (mintedIndexCacheRef.current.key !== key) {
        mintedIndexCacheRef.current = { key, ids: new Map() };
      }
      const cache = mintedIndexCacheRef.current.ids;
      const missing: number[] = [];
      for (let index = from; index < to; index += 1) {
        if (!cache.has(index)) missing.push(index);
      }
      const network = toStacksNetwork(collectionContract.network);
      await runWithConcurrency(missing, 6, async (index) => {
        const entryCv = await callReadOnlyFunction({
          contractAddress: collectionContract.address,
          contractName: collectionContract.contractName,
          functionName: 'get-minted-id',
          functionArgs: [uintCV(BigInt(index))],
          senderAddress,
          network
        });
        const tokenId = parseMintedIndexTokenId(entryCv);
        if (tokenId !== null) cache.set(index, tokenId.toString());
      });
      return Array.from({ length: Math.max(0, to - from) }, (_, offset) => cache.get(from + offset) ?? null);
    },
    [collectionContract]
  );

  const syncCollectionTokenNumbers = useCallback(
    async (options?: { forceFull?: boolean; mintedCount?: bigint | null }) => {
      if (!collectionContract) {
        setCollectionTokenNumberByGlobalId({});
        setCollectionIndexCount(0);
        setCollectionIndexSyncMessage(null);
        return null;
      }
      const mintedCountValue = options?.mintedCount ?? contractStatus?.mintedCount ?? null;
      if (mintedCountValue === null) {
        return null;
      }
      const targetCount = Number(mintedCountValue);
      if (!Number.isSafeInteger(targetCount) || targetCount < 0) {
        setCollectionIndexSyncMessage(
          'Collection numbering is too large to index safely in this view.'
        );
        return null;
      }
      if (targetCount === 0) {
        setCollectionTokenNumberByGlobalId({});
        setCollectionIndexCount(0);
        setCollectionIndexSyncMessage(null);
        return {};
      }

      const needsFullSync = options?.forceFull === true || targetCount < collectionIndexCount;
      const startIndex = needsFullSync ? 0 : collectionIndexCount;
      if (startIndex >= targetCount) {
        setCollectionIndexSyncMessage(null);
        return collectionTokenNumberByGlobalId;
      }

      setCollectionIndexSyncPending(true);
      setCollectionIndexSyncMessage(null);
      try {
        const senderAddress = walletSession.address ?? collectionContract.address;
        const nextEntries: Record<string, number> = {};
        const rangeIds = await readMintedTokenIdsRange(startIndex, targetCount, senderAddress);
        rangeIds.forEach((tokenId, offset) => {
          if (tokenId !== null) nextEntries[tokenId] = startIndex + offset + 1;
        });

        const nextMap =
          needsFullSync || startIndex === 0
            ? nextEntries
            : { ...collectionTokenNumberByGlobalId, ...nextEntries };
        setCollectionTokenNumberByGlobalId(nextMap);
        setCollectionIndexCount(targetCount);
        return nextMap;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        setCollectionIndexSyncMessage(`Unable to refresh collection numbering: ${message}`);
        return null;
      } finally {
        setCollectionIndexSyncPending(false);
      }
    },
    [
      collectionContract,
      collectionIndexCount,
      collectionTokenNumberByGlobalId,
      contractStatus?.mintedCount,
      readMintedTokenIdsRange,
      walletSession.address
    ]
  );

  const formatTokenReference = useCallback(
    (globalTokenId: string) => {
      const localTokenNumber = collectionTokenNumberByGlobalId[globalTokenId];
      if (typeof localTokenNumber === 'number') {
        return `${collectionTitle} #${localTokenNumber}`;
      }
      return `${collectionTitle} #...`;
    },
    [collectionTitle, collectionTokenNumberByGlobalId]
  );

  const scanMintedAssets = useCallback(async () => {
    if (!resolvedCollectionId || mintableAssets.length === 0) {
      setMintedTokenIds({});
      return;
    }
    if (contractStatus?.mintedCount === 0n) {
      setMintedTokenIds({});
      return;
    }
    setMintedScanPending(true);
    const scanSeq = (mintedScanSeqRef.current += 1);
    const senderAddress = walletSession.address ?? coreContract.address;
    const next: Record<string, string> = {};
    const hashCorrections: Record<string, string> = {};
    try {
      // Fast path: the contract's own minted list + each token's final hash (~2 reads per
      // MINTED token). Anything uncertain falls through to the thorough per-file scan below.
      const fast = await resolveMintedAssetsFast({
        mintedCount:
          contractStatus?.mintedCount === null || contractStatus?.mintedCount === undefined
            ? Number.NaN
            : Number(contractStatus.mintedCount),
        assets: mintableAssets,
        canonicalHashHexByAssetId: canonicalHashRef.current,
        readTokenIds: (count) => readMintedTokenIdsRange(0, count, senderAddress),
        readTokenHash: async (tokenId) => {
          const cached = tokenHashCacheRef.current.get(tokenId);
          if (cached) return cached;
          const meta = await coreClient.getInscriptionMeta(BigInt(tokenId), senderAddress);
          if (!meta) return null;
          const hex = bytesToHex(meta.finalHash);
          tokenHashCacheRef.current.set(tokenId, hex);
          return hex;
        }
      });
      if (fast.status === 'ok') {
        if (scanSeq === mintedScanSeqRef.current) setMintedTokenIds(fast.mintedTokenIds);
        return;
      }

      const lookupTokenId = async (hashHex: string) => {
        const hashBytes = hashHexToBytes(hashHex);
        if (!hashBytes) {
          return null;
        }
        try {
          const tokenId = await coreClient.getIdByHash(hashBytes, senderAddress);
          if (tokenId !== null && usesV15 && !await readCollectionMintOwner(tokenId, senderAddress)) return null;
          return tokenId === null ? null : tokenId.toString();
        } catch {
          return null;
        }
      };

      for (let offset = 0; offset < mintableAssets.length; offset += MINTED_SCAN_BATCH_SIZE) {
        const batch = mintableAssets.slice(offset, offset + MINTED_SCAN_BATCH_SIZE);
        const settled = await Promise.all(
          batch.map(async (asset) => {
            const knownHashHex =
              normalizeHashHex(canonicalHashRef.current[asset.asset_id]) ??
              normalizeHashHex(asset.expected_hash ?? '');
            if (knownHashHex) {
              const tokenId = await lookupTokenId(knownHashHex);
              if (tokenId) {
                return { assetId: asset.asset_id, tokenId };
              }
            }

            try {
              const rawBytes = await fetchAssetBytes(asset.asset_id, asset.expected_hash);
              const computedHash = computeExpectedHash(chunkBytes(rawBytes));
              const computedHex = bytesToHex(computedHash);
              const rawShaHex = bytesToHex(sha256(rawBytes));

              if (knownHashHex && knownHashHex !== computedHex) {
                // Legacy uploads saved raw SHA-256. Auto-correct in-memory for reads.
                if (knownHashHex === rawShaHex) {
                  hashCorrections[asset.asset_id] = computedHex;
                } else {
                  return null;
                }
              }

              if (!knownHashHex) {
                hashCorrections[asset.asset_id] = computedHex;
              }

              const tokenId = await lookupTokenId(computedHex);
              if (tokenId) {
                return { assetId: asset.asset_id, tokenId };
              }
            } catch {
              return null;
            }
            return null;
          })
        );
        settled.forEach((entry) => {
          if (!entry) {
            return;
          }
          next[entry.assetId] = entry.tokenId;
        });
      }
      if (scanSeq === mintedScanSeqRef.current) setMintedTokenIds(next);
      if (Object.keys(hashCorrections).length > 0) {
        setCanonicalHashHexByAssetId((current) => ({
          ...current,
          ...hashCorrections
        }));
      }
    } finally {
      if (scanSeq === mintedScanSeqRef.current) setMintedScanPending(false);
    }
  }, [
    contractStatus?.mintedCount,
    coreClient, usesV15, readCollectionMintOwner, readMintedTokenIdsRange,
    coreContract.address,
    fetchAssetBytes,
    mintableAssets,
    resolvedCollectionId,
    walletSession.address
  ]);

  const ensureConnectedWallet = useCallback(async () => {
    if (walletSession.address && walletSession.network) {
      return walletSession;
    }
    setWalletPending(true);
    try {
      const session = await walletAdapter.connect();
      setWalletSession(session);
      return session;
    } finally {
      setWalletPending(false);
    }
  }, [walletAdapter, walletSession]);

  const requestCollectionContractCall = useCallback(
    (
      params: {
        functionName: string;
        functionArgs: ClarityValue[];
        postConditionMode?: PostConditionMode;
        postConditions?: PostCondition[];
      },
      session: WalletSession
    ) => {
      if (!collectionContract) {
        throw new Error('Collection contract is not configured.');
      }
      if (!session.address) {
        throw new Error('Connect a wallet before minting.');
      }
      const network = session.network ?? collectionContract.network;
      return new Promise<TxPayload>((resolve, reject) => {
        showContractCall({
          contractAddress: collectionContract.address,
          contractName: collectionContract.contractName,
          functionName: params.functionName,
          functionArgs: params.functionArgs,
          network,
          stxAddress: session.address,
          postConditionMode: params.postConditionMode ?? PostConditionMode.Deny,
          postConditions: params.postConditions,
          appDetails: {
            name: 'Xtrata Collection Mint',
            icon: XTRATA_APP_ICON_DATA_URI
          },
          onFinish: (payload) => resolve(payload as TxPayload),
          onCancel: () => reject(new Error('Wallet cancelled or failed to broadcast transaction.'))
        });
      });
    },
    [collectionContract]
  );

  const getMintProgress = useCallback(
    async (expectedHashBytes: Uint8Array, session: WalletSession): Promise<MintProgress> => {
      if (!collectionContract || !session.address) {
        throw new Error('Connect a wallet before minting.');
      }
      const senderAddress = session.address;
      const network = toStacksNetwork(collectionContract.network);
      const [tokenId, uploadStateResult, reservationCv] = await Promise.all([
        coreClient.getIdByHash(expectedHashBytes, senderAddress).catch(error => { if (usesV15) throw error; return null; }),
        coreClient
          .getUploadState(expectedHashBytes, senderAddress, senderAddress)
          .catch(error => { if (usesV15) throw error; return null; }),
        callReadOnlyFunction({
          contractAddress: collectionContract.address,
          contractName: collectionContract.contractName,
          functionName: 'get-reservation',
          functionArgs: [principalCV(senderAddress), bufferCV(expectedHashBytes)],
          senderAddress,
          network
        }).catch(error => { if (usesV15) throw error; return null; })
      ]);
      if (usesV15 && tokenId !== null) {
        const owner = await readCollectionMintOwner(tokenId, senderAddress);
        if (owner !== senderAddress) throw new Error('This hash already exists on-chain, but it is not a mint by this wallet through this collection. No duplicate will be minted.');
      }
      const reservationValue = reservationCv ? unwrapReadOnly(reservationCv) : null;
      const hasReservation = reservationValue?.type === ClarityType.OptionalSome;
      const reservedMintPrice = reservationValue?.type === ClarityType.OptionalSome && reservationValue.value.type === ClarityType.Tuple
        ? parseUintCv(reservationValue.value.data['mint-price']) : null;
      return {
        tokenId,
        uploadState: uploadStateResult,
        reservedMintPrice,
        hasReservation
      };
    },
    [collectionContract, coreClient, usesV15, readCollectionMintOwner]
  );

  const checkReservationForHash = useCallback(
    async (owner: string, hashBytes: Uint8Array) => {
      if (!collectionContract) {
        return false;
      }
      const network = toStacksNetwork(collectionContract.network);
      const reservationCv = await callReadOnlyFunction({
        contractAddress: collectionContract.address,
        contractName: collectionContract.contractName,
        functionName: 'get-reservation',
        functionArgs: [principalCV(owner), bufferCV(hashBytes)],
        senderAddress: owner,
        network
      }).catch(() => null);
      return isOptionalSome(reservationCv);
    },
    [collectionContract]
  );

  const findResumableAssetForWallet = useCallback(
    async (owner: string) => {
      const resolveAsset = (assetId: string | null) => {
        if (!assetId) {
          return null;
        }
        return mintableAssets.find((asset) => asset.asset_id === assetId) ?? null;
      };

      const cached = resumableLookupCacheRef.current;
      if (cached && cached.owner === owner) {
        if (cached.promise) {
          return resolveAsset(await cached.promise);
        }
        if (Date.now() - cached.checkedAt < RESUMABLE_LOOKUP_CACHE_MS) {
          return resolveAsset(cached.assetId);
        }
      }

      const scanPromise = (async (): Promise<string | null> => {
        const candidates = mintableAssets.filter(
          (asset) =>
            !pendingMintAssetIds.includes(asset.asset_id) && !mintedTokenIds[asset.asset_id]
        );
        if (candidates.length === 0) {
          return null;
        }

        const knownHashCandidates = candidates.flatMap((candidate) => {
          const knownHashHex =
            normalizeHashHex(canonicalHashHexByAssetId[candidate.asset_id]) ??
            normalizeHashHex(candidate.expected_hash ?? '');
          if (!knownHashHex) {
            return [];
          }
          const knownHashBytes = hashHexToBytes(knownHashHex);
          if (!knownHashBytes) {
            return [];
          }
          return [{ asset: candidate, hashBytes: knownHashBytes }];
        });

        const knownMatch = await findFirstMatchInBatches({
          items: knownHashCandidates,
          batchSize: RESERVATION_SCAN_BATCH_SIZE,
          predicate: async ({ hashBytes }) => checkReservationForHash(owner, hashBytes)
        });
        if (knownMatch) {
          return knownMatch.asset.asset_id;
        }

        const hashCorrections: Record<string, string> = {};
        let matchedAssetId: string | null = null;
        await findFirstMatchInBatches({
          items: candidates,
          batchSize: RESERVATION_SCAN_COMPUTE_BATCH_SIZE,
          predicate: async (candidate) => {
            try {
              const rawBytes = await fetchAssetBytes(candidate.asset_id, candidate.expected_hash);
              const computedHash = computeExpectedHash(chunkBytes(rawBytes));
              const computedHex = bytesToHex(computedHash);
              const rawShaHex = bytesToHex(sha256(rawBytes));
              const knownHashHex =
                normalizeHashHex(canonicalHashHexByAssetId[candidate.asset_id]) ??
                normalizeHashHex(candidate.expected_hash ?? '');

              if (knownHashHex && knownHashHex !== computedHex) {
                if (knownHashHex === rawShaHex) {
                  hashCorrections[candidate.asset_id] = computedHex;
                } else {
                  return false;
                }
              }

              if (!knownHashHex) {
                hashCorrections[candidate.asset_id] = computedHex;
              }

              if (await checkReservationForHash(owner, computedHash)) {
                matchedAssetId = candidate.asset_id;
                return true;
              }
            } catch {
              // Ignore candidate fetch/read failures while scanning for resumable mints.
            }
            return false;
          }
        });

        if (Object.keys(hashCorrections).length > 0) {
          setCanonicalHashHexByAssetId((current) => ({
            ...current,
            ...hashCorrections
          }));
        }

        return matchedAssetId;
      })();

      resumableLookupCacheRef.current = {
        owner,
        checkedAt: Date.now(),
        assetId: null,
        promise: scanPromise
      };

      try {
        const assetId = await scanPromise;
        if (resumableLookupCacheRef.current?.promise === scanPromise) {
          resumableLookupCacheRef.current = {
            owner,
            checkedAt: Date.now(),
            assetId,
            promise: null
          };
        }
        return resolveAsset(assetId);
      } catch (error) {
        if (resumableLookupCacheRef.current?.promise === scanPromise) {
          resumableLookupCacheRef.current = null;
        }
        throw error;
      }
    },
    [
      canonicalHashHexByAssetId,
      checkReservationForHash,
      fetchAssetBytes,
      mintableAssets,
      mintedTokenIds,
      pendingMintAssetIds
    ]
  );

  const waitForMintProgress = useCallback(
    async (
      expectedHashBytes: Uint8Array,
      session: WalletSession,
      statusLabel: string,
      predicate: (progress: MintProgress) => boolean
    ) => {
      for (let attempt = 1; attempt <= CHAIN_SYNC_MAX_ATTEMPTS; attempt += 1) {
        const progress = await getMintProgress(expectedHashBytes, session);
        if (predicate(progress)) {
          return progress;
        }
        setMintMessage(`${statusLabel} (${attempt}/${CHAIN_SYNC_MAX_ATTEMPTS})...`);
        await pause(CHAIN_SYNC_INTERVAL_MS);
      }
      throw new Error(
        `${statusLabel} timed out. Wait for chain confirmation, then click Resume mint.`
      );
    },
    [getMintProgress]
  );

  const mintAsset = useCallback(
    async (asset: CollectionAsset, session: WalletSession) => {
      let activeStage: 'begin' | 'upload' | 'seal' | 'single' = 'begin';
      const senderAddress = session.address;
      if (!senderAddress) {
        throw new Error('Connect a wallet before minting.');
      }
      const knownHashHex =
        normalizeHashHex(canonicalHashHexByAssetId[asset.asset_id]) ??
        normalizeHashHex(asset.expected_hash ?? '');
      const tokenUri = DEFAULT_TOKEN_URI;
      const freshV15Quote = async (chunks: number, reservedPrice?: bigint) => {
        const latest = await loadContractStatus({ silent: true });
        const price = reservedPrice ?? latest?.activePhaseMintPrice ?? latest?.mintPrice;
        if (!latest?.v15Fees || price == null) throw new Error('Verified core fees and collection price are unavailable.');
        return quoteCollectionV15Mint(latest.v15Fees, chunks, price, { fixedPrice });
      };
      try {
        const rawBytes = await fetchAssetBytes(asset.asset_id, asset.expected_hash);
        const chunks = chunkBytes(rawBytes);
        const computedHash = computeExpectedHash(chunks);
        const computedHex = bytesToHex(computedHash);
        const rawShaHex = bytesToHex(sha256(rawBytes));

        if (knownHashHex && knownHashHex !== computedHex) {
          if (knownHashHex === rawShaHex) {
            appendMintLog('Legacy hash format detected for a collection item. Auto-correcting.');
          } else {
            throw new Error(
              'Asset hash metadata does not match uploaded bytes. Re-upload this asset to continue.'
            );
          }
        }

        if (!knownHashHex || knownHashHex !== computedHex) {
          setCanonicalHashHexByAssetId((current) => ({
            ...current,
            [asset.asset_id]: computedHex
          }));
        }

        if (asset.total_bytes > 0 && asset.total_bytes !== rawBytes.length) {
          throw new Error('Asset byte size does not match staged metadata.');
        }
        if (asset.total_chunks > 0 && asset.total_chunks !== chunks.length) {
          throw new Error('Asset chunk count does not match staged metadata.');
        }

        const expectedHashBytes = computedHash;
        if (usesV15) {
          if (!collectionContract || !contractStatus?.v15Fees) throw new Error('Refresh verified collection status before minting.');
          const registered = unwrapReadOnly(await callReadOnlyFunction({
            contractAddress: collectionContract.address, contractName: collectionContract.contractName,
            functionName: 'get-registered-token-uri', functionArgs: [bufferCV(expectedHashBytes)], senderAddress,
            network: toStacksNetwork(collectionContract.network)
          }));
          if (registered.type !== ClarityType.OptionalSome) throw new Error('This asset is not registered in the collection inventory (u123).');
        }

        const coreContractId = `${coreContract.address}.${coreContract.contractName}`;
        let progress = await getMintProgress(expectedHashBytes, session);
        if (progress.tokenId !== null) {
          const existing = progress.tokenId.toString();
          setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: existing }));
          appendMintLog(`Already minted as ${formatTokenReference(existing)}.`);
          setBeginState('done');
          setUploadState('done');
          setSealState('done');
          return existing;
        }

        const useSmallSingleTxRoute = shouldUseCollectionSmallSingleTx({
          templateVersion,
          chunkCount: chunks.length,
          hasReservation: progress.hasReservation,
          hasUploadState: progress.uploadState !== null
        });
        setMintRoute(useSmallSingleTxRoute ? 'single' : 'staged');
        if (useSmallSingleTxRoute) {
          activeStage = 'single';
          setBeginState('pending');
          setUploadState('pending');
          setSealState('pending');
          appendMintLog(
            `Small-file single-tx route active (<=${collectionSingleTxChunkLimit(templateVersion)} chunks).`
          );

          const singleTxSpendCap = usesV15 ? (await freshV15Quote(chunks.length)).total : resolveSmallSingleTxSpendCap(chunks.length);
          if (singleTxSpendCap === null) {
            throw new Error(
              'Single-tx safety cap is unavailable. Refresh on-chain status, then retry.'
            );
          }
          appendMintLog(
            collectionMintPaymentModel === 'begin'
              ? `Single-tx safety cap <= ${toMicroStxLabel(singleTxSpendCap)} (begin fee + seal protocol fee; mint price settled at begin).`
              : useMintPriceTotalCap
                ? `Single-tx safety cap <= ${toMicroStxLabel(singleTxSpendCap)} (displayed mint price includes begin + seal protocol fees).`
                : useMintPriceSealCap
                  ? `Single-tx safety cap <= ${toMicroStxLabel(singleTxSpendCap)} (displayed mint price + begin anti-spam fee).`
                  : `Single-tx safety cap <= ${toMicroStxLabel(singleTxSpendCap)} (mint price + begin anti-spam + seal protocol fee).`
          );

          const singleTxPostConditions = usesV15 ? buildMintBeginStxPostConditions({ sender: senderAddress, mintPrice: singleTxSpendCap }) : resolveSmallSingleTxPostConditions(
            senderAddress,
            chunks.length
          );
          if (!singleTxPostConditions) {
            throw new Error(
              'Single-tx wallet safety checks are unavailable. Refresh status, then retry.'
            );
          }

          setMintMessage('Approve single-transaction mint in wallet.');
          const singleTx = await requestCollectionContractCall(
            {
              functionName: 'mint-small-single-tx',
              functionArgs: [
                principalCV(coreContractId),
                bufferCV(expectedHashBytes),
                stringAsciiCV(asset.mime_type || 'application/octet-stream'),
                uintCV(BigInt(rawBytes.length)),
                listCV(chunks.map((chunk) => bufferCV(chunk))),
                stringAsciiCV(tokenUri)
              ],
              postConditionMode: PostConditionMode.Deny,
              postConditions: singleTxPostConditions
            },
            session
          );
          appendMintLog(`Single-tx mint submitted: ${singleTx.txId}`);
          progress = await waitForMintProgress(
            expectedHashBytes,
            session,
            'Waiting for single-tx mint confirmation',
            (next) => next.tokenId !== null
          );
          if (progress.tokenId === null) {
            throw new Error(
              'Single-tx mint submitted but token id is not confirmed yet. Wait for confirmation, then resume.'
            );
          }
          const tokenId = progress.tokenId.toString();
          setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: tokenId }));
          setBeginState('done');
          setUploadState('done');
          setSealState('done');
          return tokenId;
        }

        const needsBegin = !progress.hasReservation || progress.uploadState === null;
        if (needsBegin) {
          const beginSpendCap = usesV15 ? (await freshV15Quote(chunks.length)).begin : resolveCollectionBeginSpendCapMicroStx({
            mintPrice: contractStatus?.mintPrice ?? null,
            activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
            protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
            chargeMintPriceAtBegin
          });
          if (beginSpendCap !== null) {
            appendMintLog(
              chargeMintPriceAtBegin
                ? `Begin safety cap <= ${toMicroStxLabel(beginSpendCap)} (mint price + protocol begin fee).`
                : `Begin safety cap <= ${toMicroStxLabel(beginSpendCap)} (protocol anti-spam fee only).`
            );
          }
          const beginPostConditions = usesV15 ? buildMintBeginStxPostConditions({ sender: senderAddress, mintPrice: beginSpendCap }) : resolveMintBeginPostConditions(senderAddress);
          if (!beginPostConditions) {
            throw new Error(
              'Mint pricing data is unavailable for wallet safety checks. Refresh status, then retry.'
            );
          }
          setBeginState('pending');
          setMintMessage('Approve begin transaction in wallet.');
          const beginTx = await requestCollectionContractCall(
            {
              functionName: 'mint-begin',
              functionArgs: [
                principalCV(coreContractId),
                bufferCV(expectedHashBytes),
                stringAsciiCV(asset.mime_type || 'application/octet-stream'),
                uintCV(BigInt(rawBytes.length)),
                uintCV(BigInt(chunks.length))
              ],
              postConditionMode: PostConditionMode.Deny,
              postConditions: beginPostConditions
            },
            session
          );
          appendMintLog(`Begin submitted: ${beginTx.txId}`);
          progress = await waitForMintProgress(
            expectedHashBytes,
            session,
            'Waiting for begin confirmation',
            (next) => next.tokenId !== null || next.uploadState !== null
          );
          setBeginState('done');
          if (progress.tokenId !== null) {
            const tokenId = progress.tokenId.toString();
            setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: tokenId }));
            setUploadState('done');
            setSealState('done');
            return tokenId;
          }
          await pauseBeforeNextTx('Next batch in');
        } else {
          setBeginState('done');
          appendMintLog('Begin already confirmed on-chain. Resuming upload.');
        }

        activeStage = 'upload';
        const onChainIndexRaw = progress.uploadState?.currentIndex ?? 0n;
        const onChainIndex = Number(onChainIndexRaw);
        if (!Number.isSafeInteger(onChainIndex) || onChainIndex < 0) {
          throw new Error('Invalid on-chain upload index. Try again in a moment.');
        }
        if (onChainIndex > chunks.length) {
          throw new Error('On-chain upload index exceeds staged chunk count.');
        }

        const remainingChunkBatches = batchChunks(
          chunks.slice(onChainIndex),
          MINT_CHUNK_BATCH_SIZE
        );
        if (remainingChunkBatches.length > 0) {
          setUploadState('pending');
          setBatchProgress({ current: 0, total: remainingChunkBatches.length });
          let committedIndex = onChainIndex;
          for (let index = 0; index < remainingChunkBatches.length; index += 1) {
            const batch = remainingChunkBatches[index];
            const targetIndex = committedIndex + batch.length;
            setBatchProgress({ current: index + 1, total: remainingChunkBatches.length });
            setMintMessage(
              `Approve chunk upload ${index + 1}/${remainingChunkBatches.length} in wallet.`
            );
            const uploadTx = await requestCollectionContractCall(
              {
                functionName: 'mint-add-chunk-batch',
                functionArgs: [
                  principalCV(coreContractId),
                  bufferCV(expectedHashBytes),
                  listCV(batch.map((chunk) => bufferCV(chunk)))
                ],
                postConditionMode: PostConditionMode.Deny
              },
              session
            );
            appendMintLog(
              `Chunk batch ${index + 1}/${remainingChunkBatches.length} submitted: ${uploadTx.txId}`
            );
            progress = await waitForMintProgress(
              expectedHashBytes,
              session,
              `Waiting for batch ${index + 1}/${remainingChunkBatches.length}`,
              (next) => {
                if (next.tokenId !== null) {
                  return true;
                }
                const currentIndex = next.uploadState?.currentIndex;
                return currentIndex ? currentIndex >= BigInt(targetIndex) : false;
              }
            );
            if (progress.tokenId !== null) {
              break;
            }
            committedIndex = Number(progress.uploadState?.currentIndex ?? BigInt(targetIndex));
            if (index < remainingChunkBatches.length - 1) {
              await pauseBeforeNextTx('Next batch in');
            }
          }
          setUploadState('done');
          setBatchProgress(null);
        } else {
          setUploadState('done');
          appendMintLog('Upload already complete on-chain. Moving to seal.');
        }

        if (progress.tokenId !== null) {
          const tokenId = progress.tokenId.toString();
          setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: tokenId }));
          setSealState('done');
          return tokenId;
        }

        progress = await getMintProgress(expectedHashBytes, session);
        if (progress.tokenId !== null) {
          const tokenId = progress.tokenId.toString();
          setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: tokenId }));
          setSealState('done');
          return tokenId;
        }
        if (!progress.hasReservation) {
          throw new Error(
            'Mint reservation is missing before seal. Click Resume mint to recover from chain state.'
          );
        }

        activeStage = 'seal';
        if (usesV15 && progress.reservedMintPrice == null) throw new Error('The reserved mint price could not be verified.');
        const v15Seal = usesV15 ? (await freshV15Quote(chunks.length, progress.reservedMintPrice!)).seal : null;
        const sealPostConditions = usesV15 ? buildMintBeginStxPostConditions({ sender: senderAddress, mintPrice: v15Seal }) : resolveSealPostConditions(senderAddress, chunks.length);
        if (!sealPostConditions) {
          throw new Error('Seal fee safety cap is unavailable. Refresh contract status and retry.');
        }
        const sealSpendCap = usesV15 ? v15Seal :
          collectionMintPaymentModel === 'begin'
            ? resolveSealSpendCapMicroStx({
                protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
                totalChunks: chunks.length
              })
            : useMintPriceTotalCap
              ? (() => {
                  const beginCap = resolveBeginSpendCapForMintPriceTotal();
                  if (beginCap === null || collectionMintPricingConfig.mintPriceMicroStx === null) {
                    return null;
                  }
                  const cap = collectionMintPricingConfig.mintPriceMicroStx - beginCap;
                  return cap >= 0n ? cap : null;
                })()
              : useMintPriceSealCap
                ? collectionMintPricingConfig.mintPriceMicroStx
                : resolveCollectionSealSpendCapMicroStx({
                    mintPrice: contractStatus?.mintPrice ?? null,
                    activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
                    protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
                    totalChunks: chunks.length
                  });
        if (sealSpendCap !== null) {
          appendMintLog(
            collectionMintPaymentModel === 'begin'
              ? `Seal safety cap <= ${toMicroStxLabel(sealSpendCap)} for ${chunks.length} chunk(s) (protocol seal fee only; mint price was charged at begin).`
              : useMintPriceTotalCap
                ? `Seal safety cap <= ${toMicroStxLabel(sealSpendCap)} for ${chunks.length} chunk(s) (displayed mint price includes begin + seal protocol fees).`
                : useMintPriceSealCap
                  ? `Seal safety cap <= ${toMicroStxLabel(sealSpendCap)} for ${chunks.length} chunk(s) (displayed mint price includes worst-case seal fee).`
                  : `Seal safety cap <= ${toMicroStxLabel(sealSpendCap)} for ${chunks.length} chunk(s) (mint price + protocol seal fee).`
          );
        }
        setSealState('pending');
        await pauseBeforeNextTx('Sealing in');
        setMintMessage('Approve seal transaction in wallet.');
        const sealTx = await requestCollectionContractCall(
          {
            functionName: 'mint-seal',
            functionArgs: [
              principalCV(coreContractId),
              bufferCV(expectedHashBytes),
              stringAsciiCV(tokenUri)
            ],
            postConditionMode: PostConditionMode.Deny,
            postConditions: sealPostConditions
          },
          session
        );
        appendMintLog(`Seal submitted: ${sealTx.txId}`);
        progress = await waitForMintProgress(
          expectedHashBytes,
          session,
          'Waiting for seal confirmation',
          (next) => next.tokenId !== null
        );
        if (progress.tokenId === null) {
          throw new Error(
            'Seal submitted but token id is not confirmed yet. Wait for confirmation, then resume.'
          );
        }
        const tokenId = progress.tokenId.toString();
        setMintedTokenIds((current) => ({ ...current, [asset.asset_id]: tokenId }));
        setSealState('done');
        return tokenId;
      } catch (error) {
        if (activeStage === 'begin') {
          setBeginState('error');
        } else if (activeStage === 'single') {
          setBeginState('error');
          setUploadState('error');
          setSealState('error');
        } else if (activeStage === 'upload') {
          setUploadState('error');
        } else {
          setSealState('error');
        }
        setBatchProgress(null);
        throw error;
      }
    },
    [
      appendMintLog,
      canonicalHashHexByAssetId,
      chargeMintPriceAtBegin,
      collectionMintPaymentModel,
      collectionMintPricingConfig.mintPriceMicroStx,
      contractStatus?.activePhaseMintPrice,
      contractStatus?.coreFeeUnitMicroStx,
      contractStatus?.mintPrice,
      coreContract.address,
      coreContract.contractName,
      fetchAssetBytes,
      formatTokenReference,
      getMintProgress,
      pauseBeforeNextTx,
      resolveSmallSingleTxPostConditions,
      resolveSmallSingleTxSpendCap,
      resolveBeginSpendCapForMintPriceTotal,
      resolveSealPostConditions,
      resolveMintBeginPostConditions,
      requestCollectionContractCall,
      templateVersion,
      useMintPriceTotalCap,
      useMintPriceSealCap,
      waitForMintProgress, usesV15, fixedPrice, loadContractStatus, collectionContract, contractStatus?.v15Fees
    ]
  );

  const handleMintNow = useCallback(async () => {
    if (mintPending || walletPending) {
      setMintMessage('Mint is already in progress. Complete the current step first.');
      return;
    }
    if (mintUnavailableReason) {
      setMintMessage(mintUnavailableReason);
      return;
    }

    setMintPending(true);
    resetSteps();
    setMintMessage(null);
    setMintLog([]);
    let selectedAssetId: string | null = null;
    const mintJourney = startJourney('mint');
    event({ journey: mintJourney, step: 'begin', outcome: 'start' });
    try {
      const session = await ensureConnectedWallet();
      if (!session.address || !session.network) {
        throw new Error('Connect a wallet before minting.');
      }
      if (!collectionContract) {
        throw new Error('Collection contract is not configured.');
      }
      const mismatch = getNetworkMismatch(collectionContract.network, session.network);
      if (mismatch) {
        throw new Error(`Switch wallet to ${mismatch.expected} before minting.`);
      }
      const senderAddress = session.address;

      const shuffled = shuffleAssets(mintableAssets);
      const nextMinted = { ...mintedTokenIds };
      let target: CollectionAsset | null = null;

      if (resumeAssetId) {
        const resumeTarget = mintableAssets.find((asset) => asset.asset_id === resumeAssetId);
        if (
          resumeTarget &&
          !pendingMintAssetIds.includes(resumeTarget.asset_id) &&
          !nextMinted[resumeTarget.asset_id]
        ) {
          target = resumeTarget;
          appendMintLog('Resuming previous collection mint attempt.');
        }
      }

      if (!target && shouldProbeWalletReservation) {
        setMintMessage('Checking for one of your existing reservations...');
        const reservable = await findResumableAssetForWallet(senderAddress);
        if (reservable) {
          target = reservable;
          setResumeAssetId(reservable.asset_id);
          appendMintLog('Active reservation detected for this wallet. Resuming that item.');
          setMintMessage('Active reservation found. Opening wallet for the next mint step.');
        } else if (remaining !== null && remaining <= 0n) {
          throw new Error(
            'The final mint slot is reserved by another wallet (or awaiting release). If this should be yours, wait for confirmations then retry, or ask admin to release the stale reservation.'
          );
        }
      }

      for (const candidate of shuffled) {
        if (target) {
          break;
        }
        if (pendingMintAssetIds.includes(candidate.asset_id)) {
          continue;
        }
        if (nextMinted[candidate.asset_id]) {
          continue;
        }
        const knownHashHex =
          normalizeHashHex(canonicalHashHexByAssetId[candidate.asset_id]) ??
          normalizeHashHex(candidate.expected_hash ?? '');
        if (knownHashHex) {
          const hashBytes = hashHexToBytes(knownHashHex);
          if (hashBytes) {
            try {
              const existingId = await coreClient.getIdByHash(hashBytes, senderAddress);
              if (existingId !== null) {
                nextMinted[candidate.asset_id] = existingId.toString();
                continue;
              }
            } catch {
              // If this lookup fails, keep trying other candidates.
            }
          }
        }
        target = candidate;
        break;
      }

      setMintedTokenIds(nextMinted);

      if (!target) {
        setMintMessage('No unminted items remain. This collection appears sold out.');
        setResumeAssetId(null);
        await loadContractStatus();
        await scanMintedAssets();
        return;
      }

      selectedAssetId = target.asset_id;
      setResumeAssetId(target.asset_id);
      setPendingMintAssetIds((current) =>
        current.includes(target.asset_id) ? current : [...current, target.asset_id]
      );
      setMintMessage('Preparing next collection item...');
      const tokenId = await mintAsset(target, session);
      event({ journey: mintJourney, step: 'confirm', outcome: 'success', target: target.asset_id });
      const refreshedStatus = await loadContractStatus();
      const syncedIds = await syncCollectionTokenNumbers({
        forceFull: true,
        mintedCount: refreshedStatus?.mintedCount ?? null
      });
      const localTokenNumber = syncedIds ? syncedIds[tokenId] : undefined;
      if (typeof localTokenNumber === 'number') {
        setMintMessage(`Mint confirmed as ${collectionTitle} #${localTokenNumber}.`);
      } else {
        setMintMessage('Mint confirmed. Collection numbering is syncing now.');
      }
      setResumeAssetId(null);
      window.setTimeout(() => {
        void loadContractStatus();
        void syncCollectionTokenNumbers();
        void scanMintedAssets();
      }, 8_000);
    } catch (error) {
      const message = normalizeMintError(error);
      event({
        journey: mintJourney,
        step: 'mint',
        outcome: 'error',
        errorCode: classify(error, 'mint'),
        error,
        context: { assetId: selectedAssetId }
      });
      setMintMessage(message);
      appendMintLog(`Mint failed: ${message}`);
      if (selectedAssetId) {
        setResumeAssetId(selectedAssetId);
      }
    } finally {
      if (selectedAssetId) {
        setPendingMintAssetIds((current) => current.filter((value) => value !== selectedAssetId));
      }
      setMintPending(false);
    }
  }, [
    appendMintLog,
    canonicalHashHexByAssetId,
    collectionContract,
    contractStatus?.finalized,
    contractStatus?.paused,
    coreClient,
    ensureConnectedWallet,
    findResumableAssetForWallet,
    mintableAssets,
    loadContractStatus,
    mintAsset,
    mintPending,
    mintUnavailableReason,
    mintedTokenIds,
    normalizeMintError,
    pendingMintAssetIds,
    resetSteps,
    resumeAssetId,
    remaining,
    scanMintedAssets,
    setResumeAssetId,
    shouldProbeWalletReservation,
    syncCollectionTokenNumbers,
    walletPending
  ]);

  useEffect(() => {
    resumableLookupCacheRef.current = null;
  }, [
    canonicalHashHexByAssetId,
    contractStatus?.reservedCount,
    mintableAssets,
    mintedTokenIds,
    pendingMintAssetIds,
    resolvedCollectionId
  ]);

  useEffect(() => {
    const walletAddress = walletSession.address;
    if (!walletAddress || !shouldProbeWalletReservation) {
      return;
    }
    if (mintPending) {
      return;
    }
    if (resumeAssetId && !mintedTokenIds[resumeAssetId]) {
      return;
    }

    let cancelled = false;
    void (async () => {
      const resumable = await findResumableAssetForWallet(walletAddress);
      if (cancelled) {
        return;
      }
      if (resumable && !mintedTokenIds[resumable.asset_id]) {
        setResumeAssetId(resumable.asset_id);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    shouldProbeWalletReservation,
    findResumableAssetForWallet,
    mintPending,
    mintedTokenIds,
    resumeAssetId,
    walletSession.address
  ]);

  const handleConnectWallet = useCallback(async () => {
    setWalletPending(true);
    try {
      const session = await walletAdapter.connect();
      setWalletSession(session);
    } finally {
      setWalletPending(false);
    }
  }, [walletAdapter]);

  const handleDisconnectWallet = useCallback(async () => {
    setWalletPending(true);
    try {
      await walletAdapter.disconnect();
      setWalletSession(walletAdapter.getSession());
    } finally {
      setWalletPending(false);
    }
  }, [walletAdapter]);

  const resolveStatusRefreshIntervalMs = useCallback(() => {
    if (typeof document !== 'undefined' && document.hidden) {
      return STATUS_REFRESH_BACKGROUND_MS;
    }
    if (mintPending) {
      return STATUS_REFRESH_MINTING_MS;
    }
    return STATUS_REFRESH_ACTIVE_MS;
  }, [mintPending]);

  useEffect(() => {
    applyThemeToDocument(themeMode);
    writeThemePreference(themeMode);
  }, [themeMode]);

  useEffect(() => {
    setWalletSession(walletAdapter.getSession());
  }, [walletAdapter]);

  useEffect(() => {
    void loadCollectionSnapshot();
  }, [loadCollectionSnapshot]);

  useEffect(() => {
    if (!resumeStorageKey) {
      setResumeAssetId(null);
      return;
    }
    if (typeof window === 'undefined') {
      return;
    }
    const stored = window.localStorage.getItem(resumeStorageKey);
    setResumeAssetId(stored && stored.trim().length > 0 ? stored.trim() : null);
  }, [resumeStorageKey]);

  useEffect(() => {
    if (!resumeStorageKey || typeof window === 'undefined') {
      return;
    }
    if (resumeAssetId) {
      window.localStorage.setItem(resumeStorageKey, resumeAssetId);
      return;
    }
    window.localStorage.removeItem(resumeStorageKey);
  }, [resumeAssetId, resumeStorageKey]);

  useEffect(() => {
    canonicalHashStorageLoadedRef.current = false;
    if (!canonicalHashStorageKey) {
      setCanonicalHashHexByAssetId({});
      canonicalHashStorageLoadedRef.current = true;
      return;
    }
    if (typeof window === 'undefined') {
      canonicalHashStorageLoadedRef.current = true;
      return;
    }
    const stored = window.localStorage.getItem(canonicalHashStorageKey);
    if (!stored) {
      setCanonicalHashHexByAssetId({});
      canonicalHashStorageLoadedRef.current = true;
      return;
    }
    try {
      const parsed = JSON.parse(stored) as Record<string, unknown>;
      const normalizedEntries = Object.entries(parsed).flatMap(([assetId, value]) => {
        const normalized = normalizeHashHex(typeof value === 'string' ? value : null);
        return normalized ? [[assetId, normalized] as const] : [];
      });
      setCanonicalHashHexByAssetId(Object.fromEntries(normalizedEntries));
    } catch {
      setCanonicalHashHexByAssetId({});
    } finally {
      canonicalHashStorageLoadedRef.current = true;
    }
  }, [canonicalHashStorageKey]);

  useEffect(() => {
    if (
      !canonicalHashStorageLoadedRef.current ||
      !canonicalHashStorageKey ||
      typeof window === 'undefined'
    ) {
      return;
    }
    const normalizedEntries = Object.entries(canonicalHashHexByAssetId).flatMap(
      ([assetId, hashHex]) => {
        const normalized = normalizeHashHex(hashHex);
        return normalized ? [[assetId, normalized] as const] : [];
      }
    );
    if (normalizedEntries.length === 0) {
      window.localStorage.removeItem(canonicalHashStorageKey);
      return;
    }
    window.localStorage.setItem(
      canonicalHashStorageKey,
      JSON.stringify(Object.fromEntries(normalizedEntries))
    );
  }, [canonicalHashHexByAssetId, canonicalHashStorageKey]);

  useEffect(() => {
    setCanonicalHashHexByAssetId({});
    setMintedTokenIds({});
    setCollectionTokenNumberByGlobalId({});
    setCollectionIndexCount(0);
    setCollectionIndexSyncPending(false);
    setCollectionIndexSyncMessage(null);
    setStatusLastUpdatedAt(null);
    setPendingMintAssetIds([]);
    setResumeAssetId(null);
    setMintLog([]);
    setMintMessage(null);
    resetSteps();
  }, [normalizedCollectionKey, resetSteps]);

  useEffect(() => {
    if (!collectionContract) {
      return;
    }

    let cancelled = false;
    let timerId: number | null = null;
    let inFlight = false;

    const clearTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const scheduleNext = (delayMs?: number) => {
      clearTimer();
      if (cancelled) {
        return;
      }
      const delay = delayMs ?? resolveStatusRefreshIntervalMs();
      timerId = window.setTimeout(() => {
        void runPoll();
      }, delay);
    };

    const runPoll = async () => {
      if (cancelled || inFlight) {
        return;
      }
      inFlight = true;
      try {
        await loadContractStatus({ silent: true });
      } finally {
        inFlight = false;
        scheduleNext();
      }
    };

    const handleVisibilityOrFocus = () => {
      if (cancelled || inFlight) {
        return;
      }
      clearTimer();
      void runPoll();
    };

    void loadContractStatus();
    scheduleNext(resolveStatusRefreshIntervalMs());
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      cancelled = true;
      clearTimer();
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [collectionContract, loadContractStatus, resolveStatusRefreshIntervalMs]);

  useEffect(() => {
    if (!collectionContract || contractStatus?.mintedCount === null) {
      return;
    }
    void syncCollectionTokenNumbers();
  }, [collectionContract, contractStatus?.mintedCount, syncCollectionTokenNumbers]);

  useEffect(() => {
    if (!collection || !published || !collectionContract || mintableAssets.length === 0) {
      return;
    }
    void scanMintedAssets();
  }, [
    collection,
    collectionContract,
    mintableAssets.length,
    published,
    scanMintedAssets,
    contractStatus?.mintedCount
  ]);

  useEffect(() => {
    if (!resumeAssetId) {
      return;
    }
    if (mintedTokenIds[resumeAssetId]) {
      setResumeAssetId(null);
    }
  }, [mintedTokenIds, resumeAssetId]);

  const mintedCountLabel = formatCount(contractStatus?.mintedCount ?? null);
  const maxSupplyLabel = formatCount(contractStatus?.maxSupply ?? null);
  const reservedCountLabel = formatCount(contractStatus?.reservedCount ?? null);
  const remainingLabel = remaining === null ? 'Unknown' : remaining.toString();
  const knownMintedGalleryCount = useMemo(() => {
    let next = 0n;
    const contractMinted = contractStatus?.mintedCount ?? null;
    if (contractMinted !== null && contractMinted > next) {
      next = contractMinted;
    }
    const indexedMinted = BigInt(Math.max(0, collectionIndexCount));
    if (indexedMinted > next) {
      next = indexedMinted;
    }
    const resolvedMinted = BigInt(Object.keys(mintedTokenIds).length);
    if (resolvedMinted > next) {
      next = resolvedMinted;
    }
    return next;
  }, [collectionIndexCount, contractStatus?.mintedCount, mintedTokenIds]);
  const mintedGalleryEmptyMessage = useMemo(() => {
    if (knownMintedGalleryCount > 0n) {
      const countLabel = knownMintedGalleryCount.toString();
      const itemLabel = formatItemLabel(knownMintedGalleryCount);
      if (collectionLoading) {
        return `This collection has ${countLabel} minted ${itemLabel}. Collection assets are still loading before the gallery can be built.`;
      }
      if (mintedScanPending) {
        return `This collection has ${countLabel} minted ${itemLabel}. Gallery images and previews are loading now.`;
      }
      if (collectionIndexSyncPending) {
        return `This collection has ${countLabel} minted ${itemLabel}. Collection numbering is still syncing while the gallery resolves.`;
      }
      if (mintableAssets.length === 0) {
        return `This collection has ${countLabel} minted ${itemLabel} on-chain, but there are no active collection assets available to render in this gallery.`;
      }
      if (assets.length > mintableAssets.length) {
        return `This collection has ${countLabel} minted ${itemLabel}, but none of the currently active collection assets could be matched for display yet. Some staged assets may be inactive or still syncing.`;
      }
      return `This collection has ${countLabel} minted ${itemLabel}, but the page could not finish matching them to previewable collection assets yet. If this persists after refresh, some asset previews or hash mappings may be unavailable.`;
    }
    if (collectionLoading || statusLoading || mintedScanPending || collectionIndexSyncPending) {
      return 'Checking for previously inscribed items...';
    }
    return 'No minted assets yet. This gallery updates as new mints are confirmed.';
  }, [
    assets.length,
    collectionIndexSyncPending,
    collectionLoading,
    knownMintedGalleryCount,
    mintableAssets.length,
    mintedScanPending,
    statusLoading
  ]);
  const statusRefreshNote = statusLastUpdatedAt
    ? `Auto-refreshing every ~6s while active (${STATUS_REFRESH_BACKGROUND_MS / 1000}s in background). Last sync ${new Date(
        statusLastUpdatedAt
      ).toLocaleTimeString()}.`
    : 'Auto-refreshing every ~6s while active. Waiting for first sync...';
  const effectiveOnChainMintPrice =
    contractStatus?.activePhaseMintPrice ?? contractStatus?.mintPrice ?? null;
  const useDisplayedMintPrice = useMintPriceSealCap || useMintPriceTotalCap;
  const displayedMintPriceMicroStx = useDisplayedMintPrice
    ? collectionMintPricingConfig.mintPriceMicroStx
    : effectiveOnChainMintPrice;
  const buyerQuotes = usesV15 && effectiveOnChainMintPrice !== null && contractStatus?.v15Fees
    ? assets.map(asset => resolveAssetChunkCount(asset)).filter(chunks => chunks > 0)
        .map(chunks => quoteCollectionV15Mint(contractStatus.v15Fees!, chunks, effectiveOnChainMintPrice, { fixedPrice }).total)
    : [];
  const buyerMax = buyerQuotes.length ? buyerQuotes.reduce((a,b) => a > b ? a : b) : null;
  const mintPriceLabel = toMicroStxLabel(displayedMintPriceMicroStx);
  const mintPriceDisplay = formatMicroStxWithUsd(displayedMintPriceMicroStx, usdPriceBook);
  const freeMint = isDisplayedCollectionMintFree({
    activePhaseMintPriceMicroStx: contractStatus?.activePhaseMintPrice ?? null,
    paymentModel: collectionMintPaymentModel,
    pricing: collectionMintPricingConfig,
    statusMintPriceMicroStx: contractStatus?.mintPrice ?? null
  });
  const statePillLabel = soldOut
    ? 'Sold out'
    : contractStatus?.finalized
      ? 'Finalized'
      : contractStatus?.paused
        ? 'Paused'
        : published
          ? 'Live'
          : humanizeStateLabel(collectionState);
  const statePillTone = soldOut
    ? 'sold-out'
    : contractStatus?.finalized
      ? 'finalized'
      : contractStatus?.paused
        ? 'paused'
        : published
          ? 'live'
          : 'unknown';
  const mintPriceTone = resolveCollectionMintPriceTone({
    displayedMintPriceMicroStx,
    freeMint
  });
  const mintPriceToneClass = `collection-live-page__hero-price-card--${mintPriceTone}`;
  const heroStatusLabel = soldOut ? 'Sold out' : freeMint ? 'Free mint' : null;
  const mintBeginSpendCap = usesV15 ? v15Quote(1)?.begin ?? null : resolveCollectionBeginSpendCapMicroStx({
    mintPrice: contractStatus?.mintPrice ?? null,
    activePhaseMintPrice: contractStatus?.activePhaseMintPrice ?? null,
    protocolFeeMicroStx: contractStatus?.coreFeeUnitMicroStx ?? null,
    chargeMintPriceAtBegin
  });
  const protocolFeeUnitLabel = toMicroStxLabel(usesV15 ? contractStatus?.v15Fees?.begin ?? null : contractStatus?.coreFeeUnitMicroStx ?? null);
  const fallbackMaxChunkCount = largestMintableAsset?.totalChunks ?? null;
  const fallbackMaxBytes = largestMintableAsset?.totalBytes ?? null;
  const collectionMaxChunkCount = deployPricingLock?.maxChunks ?? fallbackMaxChunkCount;
  const collectionMaxBytes = deployPricingLock?.maxBytes ?? fallbackMaxBytes;
  const estimatedUploadTransactionCount =
    collectionMaxChunkCount === null || collectionMaxChunkCount <= 0
      ? null
      : Math.max(1, Math.ceil(collectionMaxChunkCount / MINT_CHUNK_BATCH_SIZE));
  const estimatedWalletApprovals =
    estimatedUploadTransactionCount === null ? null : 2 + estimatedUploadTransactionCount;
  const supportsSingleTxRoute = supportsCollectionSmallSingleTx(templateVersion);
  const hasSingleTxEligibleAssets =
    supportsSingleTxRoute &&
    mintableAssets.some((asset) => {
      const chunkCount = resolveAssetChunkCount(asset);
      return chunkCount > 0 && chunkCount <= collectionSingleTxChunkLimit(templateVersion);
    });
  const estimatedSealFeeUnits =
    collectionMaxChunkCount === null || collectionMaxChunkCount <= 0
      ? null
      : 1 + Math.ceil(collectionMaxChunkCount / FEE_BATCH_SIZE);
  const minimumProtocolFeeTotal = usesV15 && contractStatus?.v15Fees ? quoteCollectionV15Mint(contractStatus.v15Fees, 1, 0n).total :
    contractStatus?.coreFeeUnitMicroStx && contractStatus.coreFeeUnitMicroStx > 0n
      ? contractStatus.coreFeeUnitMicroStx * 3n
      : null;
  const estimatedMaxProtocolFeeTotal = usesV15 && contractStatus?.v15Fees && collectionMaxChunkCount ? quoteCollectionV15Mint(contractStatus.v15Fees, collectionMaxChunkCount, 0n).total :
    contractStatus?.coreFeeUnitMicroStx &&
    contractStatus.coreFeeUnitMicroStx > 0n &&
    estimatedSealFeeUnits !== null
      ? contractStatus.coreFeeUnitMicroStx * BigInt(1 + estimatedSealFeeUnits)
      : null;
  const sealMinProtocolFee = usesV15 && contractStatus?.v15Fees ? quoteCollectionV15Mint(contractStatus.v15Fees, 1, 0n).sealProtocol :
    contractStatus?.coreFeeUnitMicroStx && contractStatus.coreFeeUnitMicroStx > 0n
      ? contractStatus.coreFeeUnitMicroStx * 2n
      : null;
  const exampleSealTotalForFiveStx =
    sealMinProtocolFee === null ? null : 5_000_000n + sealMinProtocolFee;
  const uploadExpiryDays = Math.round(COLLECTION_UPLOAD_EXPIRY_BLOCKS / APPROX_BLOCKS_PER_DAY);
  const collectionMaxSizeLabel =
    collectionMaxBytes && collectionMaxBytes > 0 ? formatBytes(BigInt(collectionMaxBytes)) : null;
  const protocolFeeRangeLabel =
    minimumProtocolFeeTotal && estimatedMaxProtocolFeeTotal
      ? minimumProtocolFeeTotal === estimatedMaxProtocolFeeTotal
        ? toMicroStxLabel(minimumProtocolFeeTotal)
        : `${toMicroStxLabel(minimumProtocolFeeTotal)} - ${toMicroStxLabel(
            estimatedMaxProtocolFeeTotal
          )}`
      : minimumProtocolFeeTotal
        ? `from ${toMicroStxLabel(minimumProtocolFeeTotal)}`
        : 'Loading...';
  const miningFeeBallparkLabel =
    feeGuidance?.available && feeGuidance.totals.highBallparkMicroStx > 0
      ? `${formatMiningFeeMicroStx(
          feeGuidance.totals.lowBallparkMicroStx
        )} - ${formatMiningFeeMicroStx(feeGuidance.totals.highBallparkMicroStx)}`
      : null;
  const miningFeeDefaultComparisonLabel =
    feeGuidance?.available && feeGuidance.totals.walletDefaultMicroStx > 0
      ? `${formatMiningFeeMicroStx(
          feeGuidance.totals.recommendedMicroStx
        )} vs wallet-default ${formatMiningFeeMicroStx(feeGuidance.totals.walletDefaultMicroStx)}`
      : null;
  const pausedStatus = contractStatus?.paused;
  const pausedLabel =
    pausedStatus === null || pausedStatus === undefined ? 'Unknown' : pausedStatus ? 'Yes' : 'No';
  const finalizedStatus = contractStatus?.finalized;
  const finalizedLabel =
    finalizedStatus === null || finalizedStatus === undefined
      ? 'Unknown'
      : finalizedStatus
        ? 'Yes'
        : 'No';
  const resumeTargetAsset = useMemo(
    () =>
      resumeAssetId
        ? (mintableAssets.find((asset) => asset.asset_id === resumeAssetId) ?? null)
        : null,
    [mintableAssets, resumeAssetId]
  );
  const heroMintStatusMessage = useMemo(() => {
    if (mintMessage) {
      return mintMessage;
    }
    if (networkMismatch) {
      return `Wallet is on ${networkMismatch.actual}. Switch to ${networkMismatch.expected} to mint.`;
    }
    if (!published) {
      return 'This collection is not live yet. Publishing is required before public minting.';
    }
    if (mintUnavailableReason) {
      return mintUnavailableReason;
    }
    return null;
  }, [mintMessage, mintUnavailableReason, networkMismatch, published]);
  const formattedTxDelay =
    txDelaySeconds === null ? null : txDelaySeconds.toString().padStart(2, '0');

  const mintProgressPercent = (() => {
    const minted = Number(contractStatus?.mintedCount ?? NaN);
    const max = Number(contractStatus?.maxSupply ?? NaN);
    if (!Number.isFinite(minted) || !Number.isFinite(max) || max <= 0) {
      return null;
    }
    return Math.max(0, Math.min(100, (minted / max) * 100));
  })();
  const showMintStatusPanel =
    mintPending ||
    Boolean(mintMessage) ||
    Boolean(resumeTargetAsset) ||
    mintRoute === 'staged' ||
    [beginState, uploadState, sealState].some((state) => state !== 'idle');
  // Collapsed description. The artist can choose exactly where it is cut by putting
  // [[more]] on its own line in the description: everything above it is always shown and
  // everything below sits behind "Read more". With no marker, the cut falls just after the
  // first link (so a key reference such as an Ordinals inscription stays visible), and
  // with no link either, a four-line clamp is used.
  const descriptionMoreMarker = /\s*\[\[more\]\]\s*/i.exec(collectionDescription);
  const descriptionFull = descriptionMoreMarker
    ? collectionDescription.replace(descriptionMoreMarker[0], '\n\n')
    : collectionDescription;
  const descriptionLinkMatch = descriptionMoreMarker ? null : /https?:\/\/\S+/.exec(collectionDescription);
  const descriptionPreview = descriptionMoreMarker
    ? collectionDescription.slice(0, descriptionMoreMarker.index)
    : descriptionLinkMatch
      ? collectionDescription.slice(0, descriptionLinkMatch.index + descriptionLinkMatch[0].length)
      : null;
  const descriptionIsLong = descriptionPreview
    ? descriptionFull.slice(descriptionPreview.length).trim().length > 0
    : collectionDescription.length > 260;

  const renderGalleryTile = (asset: (typeof mintedGallery)[number]) => {
    const tokenId = mintedTokenIds[asset.asset_id] ?? null;
    const tileTokenId = (() => {
      if (!tokenId || tokenId.length === 0) {
        return null;
      }
      try {
        return BigInt(tokenId);
      } catch {
        return null;
      }
    })();
    const localTokenNumber =
      tokenId && tokenId.length > 0 ? collectionTokenNumberByGlobalId[tokenId] : undefined;
    const isMine = Boolean(tokenId && myOwnedTokenIds.has(tokenId));
    const previewUrl = buildCollectionAssetPreviewUrl(resolvedCollectionId, asset.asset_id, {
      version: asset.expected_hash
    });
    // The file's own edition number (e.g. 029.html -> "029") is the piece's identity
    // inside the collection; the mint-order number is only a fallback.
    const editionMatch = /^(\d+)\.[a-z0-9]+$/i.exec(
      String(asset.path ?? asset.filename ?? '').split(/[\\/]/).pop() ?? ''
    );
    const pieceNumber = editionMatch
      ? editionMatch[1]
      : typeof localTokenNumber === 'number'
        ? String(localTokenNumber)
        : '...';
    const tileLabel = `${collectionTitle} #${pieceNumber}`;
    return (
      <article
        key={asset.asset_id}
        className={`collection-live-page__gallery-item${
          isMine ? ' collection-live-page__gallery-item--mine' : ''
        }`}
        aria-label={tileLabel}
        onClick={() => setSelectedGalleryAssetId(asset.asset_id)}
      >
        <div className="collection-live-page__gallery-frame">
          <CollectionLiveGalleryCardMedia
            asset={asset}
            tokenId={tileTokenId}
            previewUrl={previewUrl}
            collectionTitle={collectionTitle}
            senderAddress={galleryReadSenderAddress}
            client={coreClient}
            contractId={coreContractId}
          />
          {isMine && <span className="collection-live-page__gallery-owned-badge">You own</span>}
        </div>
        <div className="collection-live-page__gallery-meta">
          <span className="meta-value">#{pieceNumber}</span>
          {tokenId ? (
            <a
              className="button button--ghost button--mini collection-live-page__gallery-select"
              href={`/x/${encodeURIComponent(tokenId)}`}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              Open
            </a>
          ) : null}
        </div>
      </article>
    );
  };
  const myGalleryTiles = mintedGallery.filter((asset) => {
    const tokenId = mintedTokenIds[asset.asset_id];
    return Boolean(tokenId && myOwnedTokenIds.has(tokenId));
  });

  return (
    <div className="app collection-live-page">
      <header className="app__header collection-live-page__header">
        <div className="collection-live-page__brandbar">
          <a
            className="collection-live-page__brand"
            href="/"
            aria-label="Go to the Xtrata homepage"
          >
            <span className="collection-live-page__brand-mark">XTRATA</span>
            <span className="collection-live-page__brand-context">Live collection mint</span>
          </a>
          <a className="collection-live-page__brand-link" href="/">
            Back to homepage
          </a>
        </div>
        <WalletTopBar
          walletSession={walletSession}
          walletPending={walletPending}
          onConnect={handleConnectWallet}
          onDisconnect={handleDisconnectWallet}
        />
        <section className="collection-live-page__hero">
          <div className="collection-live-page__hero-media-column">
            <div className="collection-live-page__hero-media">
              <CollectionCoverImage
                coverImage={metadataCover}
                collectionId={resolvedCollectionId}
                fallbackCoreContractId={toText(metadata?.coreContractId)}
                fallbackUrl={fallbackCoverUrl}
                alt={`${collectionTitle} cover`}
                placeholderClassName="collection-live-page__hero-placeholder"
                emptyMessage="Cover image unavailable"
                loadingMessage="Resolving cover image..."
                errorMessage="Cover image unavailable"
                loading="eager"
                debugLabel={`live-hero:${resolvedCollectionId || collectionTitle}`}
                pixelateOnUpscale
              />
            </div>
            <div className="collection-live-page__hero-media-summary">
              <div className="collection-live-page__hero-pills">
                <span className="collection-live-page__hero-pill collection-live-page__hero-pill--ticker">
                  {collectionSymbol}
                </span>
                <span
                  className={`collection-live-page__hero-pill collection-live-page__hero-pill--state collection-live-page__hero-pill--state-${statePillTone}`}
                >
                  {statePillLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void handleMintNow()}
                disabled={mintPending || walletPending || Boolean(mintUnavailableReason)}
                title={mintUnavailableReason ?? undefined}
                className={`collection-live-page__hero-price-card ${mintPriceToneClass}${
                  usesV15 ? ' collection-live-page__hero-price-card--collection' : ''
                }`}
              >
                <span className="collection-live-page__hero-price-label">{mintPending
                  ? 'Minting…'
                  : mintUnavailableReason
                    ? 'Mint unavailable'
                    : resumeTargetAsset
                      ? 'Resume mint'
                      : 'Mint now'}</span>
                <strong>{usesV15 ? buyerMax === null ? 'Loading price…' : toMicroStxLabel(buyerMax) : mintPriceLabel}</strong>
                {!usesV15 && (
                  <span className="collection-live-page__hero-price-subtle">
                    {mintPriceDisplay.secondary ?? '\u00a0'}
                  </span>
                )}
              </button>
              <p className="collection-live-page__mint-note">
                No limit per wallet. Batch minting is coming, for now mint one after another.
              </p>
              {freeMint && (
                <p className="collection-live-page__hero-media-note">
                  This price covers Xtrata protocol fees only. Collectors still pay wallet mining
                  fees, while artist, marketplace, and operator payouts stay at 0 STX.
                </p>
              )}
            </div>
          </div>
          <div className="collection-live-page__hero-copy">
            <div className="collection-live-page__title-row">
              <div className="collection-live-page__title-block">
                <p className="collection-live-page__eyebrow">Live collection mint</p>
                <h1>{collectionTitle}</h1>
                <p className="collection-live-page__byline">
                  <span className="meta-label">by</span>
                  <AddressLabel
                    className="collection-live-page__artist-label"
                    address={artistAddress || null}
                    network={artistNetwork}
                    fallback="Artist address unavailable"
                  />
                </p>
              </div>
              {heroStatusLabel && (
                <div className="collection-live-page__hero-badge-slot">
                  <span
                    className={`collection-live-page__hero-banner ${
                      soldOut
                        ? 'collection-live-page__hero-banner--sold-out'
                        : 'collection-live-page__hero-banner--free-mint'
                    }`}
                  >
                    {heroStatusLabel}
                  </span>
                </div>
              )}
            </div>
            <p
              className={`collection-live-page__description${
                descriptionIsLong && !descriptionExpanded && !descriptionPreview
                  ? ' collection-live-page__description--clamped'
                  : ''
              }`}
            >
              <LinkifiedText
                text={
                  descriptionIsLong && !descriptionExpanded && descriptionPreview
                    ? descriptionPreview
                    : descriptionFull
                }
              />
            </p>
            {descriptionIsLong && (
              <button
                type="button"
                className="collection-live-page__read-more"
                aria-expanded={descriptionExpanded}
                onClick={() => setDescriptionExpanded((open) => !open)}
              >
                {descriptionExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
            <div className="collection-live-page__hero-stats">
              <article className="collection-live-page__hero-stat">
                <span className="meta-label">Minted / max</span>
                <strong>
                  {mintedCountLabel} / {maxSupplyLabel}
                </strong>
              </article>
              <article className="collection-live-page__hero-stat">
                <span className="meta-label">Reserved</span>
                <strong>{reservedCountLabel}</strong>
              </article>
              <article className="collection-live-page__hero-stat">
                <span className="meta-label">Remaining</span>
                <strong>{remainingLabel}</strong>
              </article>
            </div>
            {mintProgressPercent !== null && (
              <div
                className="collection-live-page__progress"
                role="progressbar"
                aria-label="Collection minted"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(mintProgressPercent)}
              >
                <span style={{ width: `${Math.max(mintProgressPercent, 1.5)}%` }} />
              </div>
            )}
            <div className="collection-live-page__hero-actions">
              <button
                className="button button--ghost"
                type="button"
                onClick={() => setShowMintGuide((current) => !current)}
                aria-expanded={showMintGuide}
                aria-controls="live-mint-guide"
              >
                {showMintGuide ? 'Hide mint guide' : 'How minting works'}
              </button>
            </div>
            {walletSession.address && myHoldingsCount > 0 && (
              <p className="collection-live-page__my-holdings">
                You own {myHoldingsCount} from {collectionTitle} ·{' '}
                <a href="/my-wallet">View in Your wallet</a>
              </p>
            )}
            {myHoldingsUnknown && (
              <p className="collection-live-page__my-holdings collection-live-page__my-holdings--muted">
                Couldn't check your holdings right now. <a href="/my-wallet">Open Your wallet</a>
              </p>
            )}
            {showMintGuide && (
              <div id="live-mint-guide" className="collection-live-page__mint-guide">
                <p className="collection-live-page__mint-guide-title">
                  {hasSingleTxEligibleAssets
                    ? `Xtrata mint flow: 1-3 wallet signatures (<=${collectionSingleTxChunkLimit(templateVersion)} chunks auto-route to single-tx)`
                    : 'Xtrata mint flow: minimum 3 wallet signatures'}
                </p>
                <div className="collection-live-page__mint-guide-summary">
                  <p className="collection-live-page__mint-guide-summary-title">
                    Collection-specific values for {collectionTitle}
                  </p>
                  <ul className="collection-live-page__mint-guide-summary-list">
                    <li>Max size: {collectionMaxSizeLabel ?? 'Loading...'}</li>
                    <li>Max upload batches: {estimatedUploadTransactionCount ?? '...'}</li>
                    <li>Max total signatures: {estimatedWalletApprovals ?? '...'}</li>
                    {hasSingleTxEligibleAssets && (
                      <li>
                        Small-file route: one signature for assets up to{' '}
                        {collectionSingleTxChunkLimit(templateVersion)} chunks
                      </li>
                    )}
                    <li>Protocol fee range: {protocolFeeRangeLabel}</li>
                    <li>
                      Mining fee ballpark:{' '}
                      {miningFeeBallparkLabel ?? 'Upload at least one file to estimate'}
                    </li>
                  </ul>
                </div>
                <ol className="collection-live-page__mint-guide-list">
                  <li className="collection-live-page__mint-guide-item">
                    <strong>Begin transaction</strong>
                    <span>
                      Starts your mint session and anti-spam protection. This includes one protocol
                      fee unit ({protocolFeeUnitLabel}).
                    </span>
                  </li>
                  <li className="collection-live-page__mint-guide-item">
                    <strong>Upload batch transactions</strong>
                    <span>
                      Data is inscribed here. These can require multiple signatures, but upload
                      batches do not add Xtrata protocol fees (only network mining fees). If a
                      session is interrupted, resume will continue from confirmed chunks so data is
                      not uploaded twice. With the current collection max (
                      {collectionMaxSizeLabel ?? 'loading...'}), this is typically{' '}
                      {estimatedUploadTransactionCount ?? '...'} upload signatures or fewer.
                    </span>
                    <span className="collection-live-page__mint-guide-note">
                      {hasSingleTxEligibleAssets
                        ? `Expected wallet prompts: 1 total for <=${collectionSingleTxChunkLimit(templateVersion)} chunks, otherwise 3+ based on upload batches.`
                        : estimatedWalletApprovals === null
                          ? 'Expected wallet prompts: at least 3 total (begin, upload, seal).'
                          : `Expected wallet prompts for a max-size mint in this collection: up to ${estimatedWalletApprovals} total (${estimatedUploadTransactionCount} upload batch signatures).`}
                    </span>
                    {collectionMaxChunkCount !== null && (
                      <span className="collection-live-page__mint-guide-note">
                        Collection max-size estimate: {collectionMaxChunkCount} chunks
                        {collectionMaxSizeLabel ? ` (${collectionMaxSizeLabel})` : ''}.
                      </span>
                    )}
                  </li>
                  <li className="collection-live-page__mint-guide-item">
                    <strong>Seal transaction</strong>
                    <span>
                      Finalizes the mint, assigns IDs, and confirms the inscription on-chain.
                    </span>
                  </li>
                </ol>
                <p className="collection-live-page__mint-guide-note">
                  Current v1 collection mint behavior: protocol fees settle across begin + seal.
                  Minimum protocol fee is{' '}
                  {minimumProtocolFeeTotal ? toMicroStxLabel(minimumProtocolFeeTotal) : 'unknown'}
                  {sealMinProtocolFee
                    ? ` (begin ${protocolFeeUnitLabel} + seal ${toMicroStxLabel(sealMinProtocolFee)} for ${usesV15 ? 'one chunk' : '<=50 chunks'}).`
                    : '.'}
                </p>
                {estimatedMaxProtocolFeeTotal !== null && collectionMaxChunkCount !== null && (
                  <p className="collection-live-page__mint-guide-note">
                    Estimated protocol fee for a max-size mint in this collection:{' '}
                    {toMicroStxLabel(estimatedMaxProtocolFeeTotal)} total.
                  </p>
                )}
                {feeGuidance?.available && (
                  <>
                    <p className="collection-live-page__mint-guide-note">
                      Largest-file mining-fee estimate from backend:{' '}
                      {feeGuidance.largestAsset?.totalChunks.toLocaleString() ?? '0'} chunk(s) →{' '}
                      {feeGuidance.batchCount.toLocaleString()} upload batch(es).
                    </p>
                    <div className="fee-guidance-table-wrapper">
                      <table className="fee-guidance-table">
                        <thead>
                          <tr>
                            <th>Step</th>
                            <th>Tx count</th>
                            <th>Chunk count</th>
                            <th>Suggested mining fee</th>
                            <th>Wallet default</th>
                            <th>Note</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feeGuidance.table.map((row) => (
                            <tr key={row.step}>
                              <td>{row.label}</td>
                              <td>{row.txCount.toLocaleString()}</td>
                              <td>{row.chunkCount > 0 ? row.chunkCount.toLocaleString() : '—'}</td>
                              <td>
                                {formatMiningFeeMicroStx(row.recommendedTotalMicroStx)}
                                {row.recommendedPerTxMicroStx !== null
                                  ? ` total (~${formatMiningFeeMicroStx(
                                      row.recommendedPerTxMicroStx
                                    )} each)`
                                  : ' total'}
                              </td>
                              <td>
                                {formatMiningFeeMicroStx(row.walletDefaultTotalMicroStx)}
                                {row.walletDefaultPerTxMicroStx !== null
                                  ? ` total (${formatMiningFeeMicroStx(
                                      row.walletDefaultPerTxMicroStx
                                    )} each)`
                                  : ''}
                              </td>
                              <td className="fee-guidance-table__note">{row.note}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {miningFeeDefaultComparisonLabel && (
                      <p className="collection-live-page__mint-guide-note">
                        Suggested mining total vs wallet defaults: {miningFeeDefaultComparisonLabel}
                        .
                      </p>
                    )}
                    {feeGuidance.uploadBatches.length > 0 && (
                      <ul className="collection-live-page__mint-guide-list">
                        {feeGuidance.uploadBatches.map((batch) => (
                          <li key={batch.label} className="collection-live-page__mint-guide-item">
                            <strong>{batch.label}</strong>
                            <span>
                              {batch.batchCount.toLocaleString()} tx · suggested{' '}
                              {formatMiningFeeMicroStx(batch.recommendedPerTxMicroStx)} each ·
                              wallet default{' '}
                              {formatMiningFeeMicroStx(batch.walletDefaultPerTxMicroStx)} each.
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {feeGuidance.warnings.map((warning) => (
                      <p key={warning} className="collection-live-page__mint-guide-note">
                        {warning}
                      </p>
                    ))}
                  </>
                )}
                <p className="collection-live-page__mint-guide-note">
                  {useMintPriceTotalCap
                    ? 'Single-tx wallet cap is locked to the displayed mint price for this collection mode (begin + seal protocol fees absorbed).'
                    : useMintPriceSealCap
                      ? 'Wallet seal cap is set to the displayed mint price for this collection mode.'
                      : `If mint price is 5 STX, wallet may currently show ${
                          exampleSealTotalForFiveStx
                            ? `${toMicroStxLabel(exampleSealTotalForFiveStx)}`
                            : '5 STX + completion fee'
                        } at seal because completion fees are added at seal.`}
                </p>
                <p className="collection-live-page__mint-guide-note">
                  Unfinished sessions can be resumed for about {uploadExpiryDays} days (
                  {COLLECTION_UPLOAD_EXPIRY_BLOCKS.toLocaleString()} blocks). After that, stale
                  uploads expire on-chain.
                </p>
              </div>
            )}
            {heroMintStatusMessage && (
              <div className="alert collection-live-page__hero-alert">{heroMintStatusMessage}</div>
            )}
          </div>
        </section>
      </header>

      <main className="app__main collection-live-page__main">
        {showMintStatusPanel && (
        <section className="panel app-section" aria-labelledby="collection-mint-progress">
          <div className="panel__header"><div><h2 id="collection-mint-progress">Mint progress</h2>
            <p>{mintRoute === 'single' ? 'One wallet transaction — your file is uploaded and minted together.' : mintRoute === 'staged' ? 'Continuing the upload and mint process. Confirm each wallet request when prompted.' : supportsSingleTxRoute ? `Fresh files of ${collectionSingleTxChunkLimit(templateVersion)} chunks or fewer mint in one wallet transaction. Larger files and unfinished uploads use the resumable path.` : 'Follow the wallet prompts to complete your mint.'}</p>
          </div></div>
          <div className="panel__body" role="status" aria-live="polite">
            <strong>{[beginState, uploadState, sealState].includes('error') ? 'Mint needs attention' : sealState === 'done' ? 'Mint confirmed' : mintPending ? 'Mint in progress' : 'Ready when you are'}</strong>
            {mintMessage && <p>{mintMessage}</p>}
            {mintRoute === 'staged' && batchProgress && <p>Uploading batch {batchProgress.current} of {batchProgress.total}</p>}
            {txDelayLabel && formattedTxDelay && <p>{txDelayLabel} {formattedTxDelay}s</p>}
            {resumeTargetAsset && !mintPending && <p>Your unfinished mint will continue from its last confirmed step.</p>}
          </div>
        </section>
        )}

        {(!walletSession.address || myGalleryTiles.length > 0 || myHoldingsQuery.isLoading) && (
          <section className="panel app-section collection-live-page__holdings" aria-labelledby="collection-my-audionauts">
            <div className="panel__header">
              <div>
                <h2 id="collection-my-audionauts">Your {collectionTitle} pieces</h2>
                <p>
                  {!walletSession.address
                    ? 'Connect your wallet to see the pieces you own from this collection.'
                    : myHoldingsQuery.isLoading
                      ? 'Checking your wallet…'
                      : `You own ${myHoldingsCount} from this collection.`}
                </p>
              </div>
              {walletSession.address && (
                <a className="button button--ghost button--mini" href="/my-wallet">
                  View in Your wallet
                </a>
              )}
            </div>
            {myGalleryTiles.length > 0 && (
              <div className="panel__body">
                <div className="collection-live-page__gallery-grid">
                  {myGalleryTiles.map((asset) => renderGalleryTile(asset))}
                </div>
              </div>
            )}
          </section>
        )}

        <section className="panel app-section collection-live-page__gallery">
          <div className="panel__header">
            <div>
              <h2>Minted so far</h2>
              <p>
                {mintedCountLabel} of {maxSupplyLabel} minted — every inscribed piece, playing live.
              </p>
            </div>
          </div>
          <div className="panel__body">
            {mintedGallery.length === 0 ? (
              <p className="meta-value">{mintedGalleryEmptyMessage}</p>
            ) : (
              <div className="collection-live-page__gallery-stack">
                <div className="collection-live-page__gallery-grid">
                  {mintedGallery.map((asset) => renderGalleryTile(asset))}
                </div>
                {SHOW_GALLERY_DETAIL && selectedGalleryAsset && selectedGalleryPreviewUrl && (
                  <div ref={galleryDetailRef} className="collection-live-page__gallery-detail">
                    <div className="collection-live-page__gallery-detail-header">
                      <div>
                        <h3>Selected inscription</h3>
                        <p>
                          Larger preview and minted inscription metadata for the currently selected
                          collection item.
                        </p>
                      </div>
                      <div className="collection-live-page__gallery-detail-actions">
                        <a
                          className="button button--ghost button--mini"
                          href={selectedGalleryMainViewerHref}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open in main viewer
                        </a>
                      </div>
                    </div>
                    <div className="collection-live-page__gallery-detail-body">
                      <div className="collection-live-page__gallery-preview-frame">
                        <CollectionLiveCachedDetailMedia
                          asset={selectedGalleryAsset}
                          tokenId={selectedGalleryTokenId}
                          previewUrl={selectedGalleryPreviewUrl}
                          collectionTitle={collectionTitle}
                          contractId={coreContractId}
                        />
                      </div>
                      <div className="collection-live-page__gallery-detail-meta">
                        <div className="meta-grid meta-grid--dense">
                          <div>
                            <span className="meta-label">Owner</span>
                            <AddressLabel
                              address={selectedGalleryOwnerAddress}
                              network={coreContract.network}
                              className="meta-value collection-live-page__gallery-owner"
                              fallback={
                                selectedGalleryDetailsQuery.isLoading
                                  ? 'Loading owner...'
                                  : 'Unknown'
                              }
                            />
                          </div>
                          <div>
                            <span className="meta-label">Creator</span>
                            {selectedGalleryCreatorViewerHref ? (
                              <a
                                href={selectedGalleryCreatorViewerHref}
                                className="address-label__link"
                                title="Open creator holdings in the public wallet viewer"
                              >
                                <AddressLabel
                                  address={selectedGalleryCreatorAddress}
                                  network={coreContract.network}
                                  className="meta-value"
                                  fallback="Unknown"
                                  linkToExplorer={false}
                                />
                              </a>
                            ) : (
                              <AddressLabel
                                address={selectedGalleryCreatorAddress}
                                network={coreContract.network}
                                className="meta-value"
                                fallback="Unknown"
                              />
                            )}
                          </div>
                          <div>
                            <span className="meta-label">Collection token</span>
                            <span className="meta-value">
                              {selectedGalleryLocalTokenNumber !== null
                                ? `#${selectedGalleryLocalTokenNumber}`
                                : 'Pending sync'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Global token</span>
                            <span className="meta-value">
                              {selectedGalleryTokenIdLabel
                                ? `#${selectedGalleryTokenIdLabel}`
                                : 'Unknown'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Token URI</span>
                            <span
                              className="meta-value meta-value--truncate"
                              title={selectedGalleryTokenUri ?? ''}
                            >
                              {selectedGalleryTokenUri ?? 'Unavailable'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Mime type</span>
                            <span className="meta-value">{selectedGalleryMimeType}</span>
                          </div>
                          <div>
                            <span className="meta-label">Total size</span>
                            <span className="meta-value">
                              {selectedGalleryTotalSize !== null
                                ? formatBytes(selectedGalleryTotalSize)
                                : 'Unknown'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Chunks</span>
                            <span className="meta-value">
                              {selectedGalleryTotalChunks !== null
                                ? selectedGalleryTotalChunks.toString()
                                : 'Unknown'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Sealed</span>
                            <span className="meta-value">
                              {selectedGallerySealed === null
                                ? 'Unknown'
                                : selectedGallerySealed
                                  ? 'Yes'
                                  : 'No'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Final hash</span>
                            <span
                              className="meta-value meta-value--truncate"
                              title={selectedGalleryFinalHash ?? ''}
                            >
                              {selectedGalleryFinalHash ?? 'Pending'}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Asset file</span>
                            <span
                              className="meta-value meta-value--truncate"
                              title={selectedGalleryAsset.filename ?? selectedGalleryAsset.path}
                            >
                              {selectedGalleryAsset.filename ?? selectedGalleryAsset.path}
                            </span>
                          </div>
                          <div>
                            <span className="meta-label">Asset ID</span>
                            <span
                              className="meta-value meta-value--truncate"
                              title={selectedGalleryAsset.asset_id}
                            >
                              {selectedGalleryAsset.asset_id}
                            </span>
                          </div>
                        </div>
                        {selectedGalleryDetailsQuery.isLoading && (
                          <p className="collection-live-page__gallery-detail-note">
                            Loading on-chain metadata...
                          </p>
                        )}
                        {selectedGalleryDetailsQuery.isError && (
                          <p className="collection-live-page__gallery-detail-note">
                            On-chain metadata is temporarily unavailable. The asset preview is still
                            available above.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="panel app-section collection-live-page__details">
          <div className="panel__header">
            <div>
              <h2>Collection details</h2>
              <p>{statusRefreshNote}</p>
            </div>
            <div className="panel__actions">
              <button
                type="button"
                className="button button--ghost button--mini"
                aria-expanded={detailsOpen}
                onClick={() => setDetailsOpen((open) => !open)}
              >
                {detailsOpen ? 'Hide' : 'Show'}
              </button>
              <label className="theme-select" htmlFor="live-theme-select">
                <span className="theme-select__label">Theme</span>
                <select
                  id="live-theme-select"
                  className="theme-select__control"
                  value={themeMode}
                  onChange={(event) => setThemeMode(coerceThemeMode(event.target.value))}
                  onInput={(event) => setThemeMode(coerceThemeMode(event.currentTarget.value))}
                >
                  {THEME_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          {detailsOpen && (
          <div className="panel__body">
            <div className="meta-grid">
              <div>
                <span className="meta-label">Collection ID</span>
                <span className="meta-value">
                  <code>{resolvedCollectionId || 'Unknown'}</code>
                </span>
              </div>
              <div>
                <span className="meta-label">Collection slug</span>
                <span className="meta-value">
                  <code>{resolvedCollectionSlug || normalizedCollectionKey || 'Unknown'}</code>
                </span>
              </div>
              <div>
                <span className="meta-label">Paused</span>
                <span className="meta-value">{pausedLabel}</span>
              </div>
              <div>
                <span className="meta-label">Finalized</span>
                <span className="meta-value">{finalizedLabel}</span>
              </div>
              <div>
                <span className="meta-label">{usesV15 ? 'Protocol begin fee' : 'Protocol fee unit'}</span>
                <span className="meta-value">{protocolFeeUnitLabel}</span>
              </div>
              <div>
                <span className="meta-label">Protocol fee range</span>
                <span className="meta-value">{protocolFeeRangeLabel}</span>
              </div>
              <div>
                <span className="meta-label">Wallet safety</span>
                <span className="meta-value">
                  {mintBeginSpendCap === null
                    ? 'Loading protected spend cap...'
                    : usesV15 ? `Deny mode caps use fresh core fees: begin ${protocolFeeUnitLabel}; upload 0 STX; seal includes the reserved mint price plus the granular protocol seal fee. The helper atomic route includes begin and seal.`
                    : collectionMintPaymentModel === 'begin'
                      ? `Deny mode caps: begin anti-spam <= ${toMicroStxLabel(
                          mintBeginSpendCap
                        )}. Upload enforces zero STX transfer. Seal <= fee-unit x (1 + ceil(chunks/50)) (mint price already charged at begin).`
                      : collectionMintPaymentModel === 'seal'
                        ? useMintPriceTotalCap
                          ? `Deny mode caps: begin anti-spam <= ${toMicroStxLabel(
                              mintBeginSpendCap
                            )}. Upload enforces zero STX transfer. Single-tx cap <= displayed mint price (begin + seal protocol fees absorbed into display pricing).`
                          : useMintPriceSealCap
                            ? `Deny mode caps: begin anti-spam <= ${toMicroStxLabel(
                                mintBeginSpendCap
                              )}. Upload enforces zero STX transfer. Seal <= displayed mint price (worst-case seal fee absorbed into display pricing).`
                            : `Deny mode caps: begin anti-spam <= ${toMicroStxLabel(
                                mintBeginSpendCap
                              )}. Upload enforces zero STX transfer. Seal <= mint price + fee-unit x (1 + ceil(chunks/50)).`
                        : `Compatibility mode caps: begin anti-spam <= ${toMicroStxLabel(
                            mintBeginSpendCap
                          )}. Upload enforces zero STX transfer. Seal <= mint price + fee-unit x (1 + ceil(chunks/50)).`}
                </span>
              </div>
              <div>
                <span className="meta-label">Collection contract</span>
                <span className="meta-value">
                  {collectionContract
                    ? `${collectionContract.address}.${collectionContract.contractName}`
                    : 'Unknown'}
                </span>
              </div>
              <div>
                <span className="meta-label">Core contract</span>
                <span className="meta-value">
                  {`${coreContract.address}.${coreContract.contractName}`}
                </span>
              </div>
            </div>
            {collectionLoading && <p className="meta-value">Loading collection...</p>}
            {statusLoading && <p className="meta-value">Refreshing contract status...</p>}
            {collectionIndexSyncPending && (
              <p className="meta-value">Syncing collection numbering...</p>
            )}
            {mintedScanPending && <p className="meta-value">Refreshing minted gallery...</p>}
            {collectionMessage && <div className="alert">{collectionMessage}</div>}
            {statusMessage && <div className="alert">{statusMessage}</div>}
            {collectionIndexSyncMessage && (
              <div className="alert">{collectionIndexSyncMessage}</div>
            )}
          </div>
          )}
        </section>

        <section className="panel app-section collection-live-page__activity">
          <div className="panel__header">
            <div>
              <h2>Activity logs</h2>
              <p>Begin, upload, and seal events from this page session.</p>
            </div>
            <button
              type="button"
              className="button button--ghost button--mini"
              aria-expanded={activityOpen}
              onClick={() => setActivityOpen((open) => !open)}
            >
              {activityOpen ? 'Hide' : 'Show'}
            </button>
          </div>
          {activityOpen && (
          <div className="panel__body">
            {mintLog.length === 0 ? (
              <p className="meta-value">No mint activity yet.</p>
            ) : (
              <div className="mint-log">
                {mintLog.map((entry, index) => (
                  <div key={`${entry}-${index}`} className="mint-log__item">
                    {entry}
                  </div>
                ))}
              </div>
            )}
          </div>
          )}
        </section>
      </main>
    </div>
  );
}
