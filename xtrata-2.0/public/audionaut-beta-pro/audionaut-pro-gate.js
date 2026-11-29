var Dh = Object.defineProperty;
var Hh = (t, e, n) => e in t ? Dh(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Us = (t, e, n) => Hh(t, typeof e != "symbol" ? e + "" : e, n);
const Uh = ["SP", "SM"], Oh = ["ST", "SN"], zi = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return Uh.includes(n) ? "mainnet" : Oh.includes(n) ? "testnet" : null;
}, Th = () => {
  const t = /* @__PURE__ */ new Map();
  return {
    getItem: (e) => t.get(e) ?? null,
    setItem: (e, n) => {
      t.set(e, n);
    },
    removeItem: (e) => {
      t.delete(e);
    }
  };
}, kh = () => typeof window > "u" || !window.localStorage ? Th() : window.localStorage, Os = "xtrata.v15.1.wallet.session", ha = "mainnet", Nr = { isConnected: !1 }, Ph = (t) => t.address ? zi(t.address) ?? t.network : t.network, E0 = (t) => !t.isConnected || !t.address ? { ...Nr } : Ph(t) !== ha ? { ...Nr } : {
  isConnected: !0,
  address: t.address,
  network: ha,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, jh = (t) => {
  if (!t)
    return { ...Nr };
  try {
    const e = JSON.parse(t);
    return E0(e);
  } catch {
    return { ...Nr };
  }
}, Fh = (t) => {
  const e = E0(t);
  return JSON.stringify(e);
}, zh = (t) => {
  const e = kh();
  return {
    load: () => jh(e.getItem(Os)),
    save: (n) => {
      e.setItem(Os, Fh(n));
    },
    clear: () => {
      e.removeItem(Os);
    }
  };
};
function Rh(t) {
  return (t || "").replace(/0x[0-9a-fA-F]{6,}/g, "0x…").replace(/\bS[PT][0-9A-Z]{20,}\b/g, "<addr>").replace(/\b[0-9a-fA-F]{64}\b/g, "<hash>").replace(/\b\d[\d,]*(\.\d+)?\b/g, "<n>").replace(/\s+/g, " ").trim().slice(0, 200);
}
function Gh(t, e, n, r) {
  const s = `${t}|${e ?? ""}|${n ?? ""}|${Rh(r)}`;
  let i = 2166136261, o = 522970236;
  for (let c = 0; c < s.length; c += 1) {
    const f = s.charCodeAt(c);
    i = Math.imul(i ^ f, 16777619), o = Math.imul(o ^ (f << 5 | f >>> 3), 16777619);
  }
  const a = (c) => (c >>> 0).toString(16).padStart(8, "0");
  return (a(i) + a(o)).slice(0, 16);
}
function I0(t) {
  if (t == null) return "";
  if (typeof t == "string") return t;
  if (t instanceof Error) return t.message;
  const e = t;
  if (typeof e.message == "string") return e.message;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function Kh(t) {
  return t instanceof Error ? t.stack ?? void 0 : void 0;
}
const Ts = (t) => {
  if (typeof t == "number" || typeof t == "boolean") return t;
  if (typeof t == "string" && t.length > 0) return t.slice(0, 300);
};
function Vh(t) {
  if (!t || typeof t != "object") return;
  const e = t, n = {};
  for (const s of ["code", "stage", "method", "providerId", "name"]) {
    const i = Ts(e[s]);
    i !== void 0 && (n[s] = i);
  }
  const r = e.data;
  if (r && typeof r == "object") {
    const s = {};
    for (const i of ["code", "message", "reason"]) {
      const o = Ts(r[i]);
      o !== void 0 && (s[i] = o);
    }
    Object.keys(s).length > 0 && (n.data = s);
  } else {
    const s = Ts(r);
    s !== void 0 && (n.data = s);
  }
  return Object.keys(n).length > 0 ? n : void 0;
}
function qh(t, e) {
  const n = (t == null ? void 0 : t.name) ?? "", r = t == null ? void 0 : t.code, s = I0(t).toLowerCase();
  return r === -32603 || s.trim() === "internal error." ? "WALLET_RPC_INTERNAL" : n === "ReadOnlyBackoffError" || s.includes("read-only") && s.includes("backoff") ? "READ_ONLY_BACKOFF" : typeof navigator < "u" && navigator.onLine === !1 ? "NETWORK_OFFLINE" : s.includes("user rejected") || s.includes("user denied") || s.includes("user canceled") || s.includes("user cancelled") || s.includes("rejected the request") || s.includes("request rejected") ? "WALLET_REJECTED" : s.includes("no wallet") || s.includes("provider not found") || s.includes("not installed") ? "WALLET_NOT_FOUND" : s.includes("locked") ? "WALLET_LOCKED" : s.includes("session") && s.includes("expire") ? "SESSION_EXPIRED" : s.includes("insufficient") && s.includes("fee") ? "INSUFFICIENT_FEE" : s.includes("insufficient") || s.includes("not enough") ? "INSUFFICIENT_FUNDS" : s.includes("nonce") ? "NONCE_MISMATCH" : s.includes("postcondition") || s.includes("post-condition") || s.includes("post condition") ? "POST_CONDITION_FAILED" : s.includes("abort") || s.includes("runtime error") ? "CONTRACT_ABORT" : s.includes("429") || s.includes("rate limit") || s.includes("too many requests") ? "HIRO_RATE_LIMIT" : s.includes("broadcast") ? "BROADCAST_FAILED" : s.includes("timeout") || s.includes("timed out") ? "CONFIRM_TIMEOUT" : s.includes("upload") ? "UPLOAD_FAILED" : "UNCAUGHT";
}
const Wh = typeof __XTRATA_APP_VERSION__ < "u" ? __XTRATA_APP_VERSION__ : "dev", Yh = 20, da = "xt_tel_sid";
function Cr() {
  try {
    if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
      return crypto.randomUUID();
  } catch {
  }
  return `xt-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}
let ks = null;
function Zh() {
  try {
    if (typeof sessionStorage < "u") {
      let t = sessionStorage.getItem(da);
      return t || (t = Cr(), sessionStorage.setItem(da, t)), t;
    }
  } catch {
  }
  return ks || (ks = Cr()), ks;
}
let en = {
  address: null,
  kind: null
}, v0 = null;
function Ri(t, e) {
  if (!t) {
    en = { address: null, kind: e ?? en.kind };
    return;
  }
  en = { address: t.trim(), kind: e ?? en.kind };
}
function Gi(t) {
  v0 = typeof t == "string" && t.length > 0 ? t : null;
}
const ga = [];
class Xh {
  constructor(e, n) {
    Us(this, "id", Cr());
    Us(this, "n", 0);
    this.flow = e, this.target = n;
  }
  attempt() {
    return this.n += 1, this.n;
  }
}
function Qh(t, e) {
  return new Xh(t, e);
}
function _n(t) {
  try {
    const e = t.journey, n = t.flow ?? (e == null ? void 0 : e.flow) ?? "app", r = t.outcome === "error", s = t.error != null ? I0(t.error) : void 0, i = t.error != null ? Kh(t.error) : void 0, o = r ? Gh(n, t.step, t.errorCode, s ?? "") : void 0, a = r ? Vh(t.error) : void 0, c = {
      ...a ? { error: a } : {},
      ...t.context ?? {}
    };
    r && ga.length && (c.breadcrumbs = ga.slice(-Yh));
    const f = {
      eventId: Cr(),
      ts: Date.now(),
      sessionId: Zh(),
      journeyId: t.journeyId ?? (e == null ? void 0 : e.id) ?? null,
      attempt: t.attempt ?? 1,
      flow: n,
      step: t.step ?? null,
      outcome: t.outcome,
      severity: t.severity ?? (r ? "error" : "info"),
      target: t.target ?? (e == null ? void 0 : e.target) ?? null,
      durationMs: t.durationMs ?? null,
      errorCode: t.errorCode ?? null,
      errorFingerprint: o ?? null,
      errorMessage: s ?? null,
      errorStack: i ?? null,
      appVersion: Wh,
      route: t.route ?? (typeof location < "u" ? location.pathname : ""),
      walletAddress: en.address,
      walletKind: en.kind,
      network: v0,
      context: Object.keys(c).length ? c : void 0
    };
  } catch {
  }
}
const Jh = "https://browser.blockstack.org/auth", td = {
  "@type": "Person",
  "@context": "http://schema.org"
}, L0 = ["store_write"], ed = "blockstack-session", nd = {
  logLevel: "debug"
}, ze = {
  MISSING_PARAMETER: "missing_parameter",
  REMOTE_SERVICE_ERROR: "remote_service_error",
  INVALID_STATE: "invalid_state",
  NO_SESSION_DATA: "no_session_data",
  DOES_NOT_EXIST: "does_not_exist",
  FAILED_DECRYPTION_ERROR: "failed_decryption_error",
  INVALID_DID_ERROR: "invalid_did_error",
  NOT_ENOUGH_FUNDS_ERROR: "not_enough_error",
  INVALID_AMOUNT_ERROR: "invalid_amount_error",
  LOGIN_FAILED_ERROR: "login_failed",
  SIGNATURE_VERIFICATION_ERROR: "signature_verification_failure",
  CONFLICT_ERROR: "conflict_error",
  NOT_ENOUGH_PROOF_ERROR: "not_enough_proof_error",
  BAD_PATH_ERROR: "bad_path_error",
  VALIDATION_ERROR: "validation_error",
  PAYLOAD_TOO_LARGE_ERROR: "payload_too_large_error",
  PRECONDITION_FAILED_ERROR: "precondition_failed_error",
  UNKNOWN: "unknown"
};
Object.freeze(ze);
class xn extends Error {
  constructor(e) {
    super();
    let n = e.message, r = `Error Code: ${e.code}`, s = this.stack;
    if (s)
      r += `Stack Trace:
${s}`;
    else
      try {
        throw new Error();
      } catch (i) {
        s = i.stack;
      }
    n += `
If you believe this exception is caused by a bug in stacks.js,
      please file a bug report: https://github.com/blockstack/stacks.js/issues

${r}`, this.message = n, this.code = e.code, this.parameter = e.parameter ? e.parameter : void 0;
  }
  toString() {
    return `${super.toString()}
    code: ${this.code} param: ${this.parameter ? this.parameter : "n/a"}`;
  }
}
class rd extends xn {
  constructor(e, n = "") {
    super({ code: ze.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class ba extends xn {
  constructor(e = "") {
    super({ code: ze.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class nr extends xn {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: ze.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class pa extends xn {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: ze.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class ri extends xn {
  constructor(e) {
    super({ code: ze.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class $0 extends xn {
  constructor(e) {
    super({ code: ze.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const xa = ["debug", "info", "warn", "error", "none"], si = {};
for (let t = 0; t < xa.length; t++) {
  const e = xa[t];
  si[e] = t;
}
class nn {
  static error(e) {
    this.shouldLog("error") && console.error(this.logMessage("error", e));
  }
  static warn(e) {
    this.shouldLog("warn") && console.warn(this.logMessage("warn", e));
  }
  static info(e) {
    this.shouldLog("info") && console.log(this.logMessage("info", e));
  }
  static debug(e) {
    this.shouldLog("debug") && console.log(this.logMessage("debug", e));
  }
  static logMessage(e, n) {
    return `[${e.toUpperCase()}] ${n}`;
  }
  static shouldLog(e) {
    return si[nd.logLevel] <= si[e];
  }
}
function sd() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function id() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Ps(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function od() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function ad() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function cd(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function Ki(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = ad(), s) {
      const i = s[t];
      if (i)
        return i;
    }
  } catch (i) {
    nn.error(`Error getting object '${t}' from global scope '${s}': ${i}`);
  }
  if (e) {
    const i = cd(s, t.toString(), n);
    throw nn.error(i), new Error(i);
  }
  if (r)
    return {};
}
function ld(t) {
  if (typeof t == "bigint")
    return t;
  if (typeof t == "string")
    return BigInt(t);
  if (typeof t == "number") {
    if (!Number.isInteger(t))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (t > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(t);
  }
  if (bd(t, Uint8Array))
    return BigInt(`0x${mt(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function fd(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function Vi(t, e = 8) {
  return (typeof t == "bigint" ? t : ld(t)).toString(16).padStart(e * 2, "0");
}
function M0(t, e = 16) {
  const n = Vi(t, e);
  return pt(n);
}
function ud(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const hd = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function mt(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += hd[n];
  return e;
}
function pt(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = fd(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), i = Number.parseInt(s, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    e[n] = i;
  }
  return e;
}
function zn(t) {
  return new TextEncoder().encode(t);
}
function B0(t) {
  return new TextDecoder().decode(t);
}
function dd(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function gd(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function wa(t) {
  if (t.some(gd))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Zt(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const i = t[r];
    n.set(i, s), s += i.length;
  }
  return n;
}
function wn(t) {
  return Zt(...t.map((e) => typeof e == "number" ? wa([e]) : e instanceof Array ? wa(e) : e));
}
function bd(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const pd = "https://api.mainnet.hiro.so", xd = "https://api.testnet.hiro.so", wd = "http://localhost:3999", yd = "https://hub.blockstack.org";
function md(t) {
  const e = typeof t == "string" ? pt(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function Jr(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const Sd = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Ad(t, e) {
  const n = {};
  return Object.assign(n, Sd, e), await fetch(t, n);
}
function Ed(t) {
  let e = Ad, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function Id(...t) {
  const { fetchLib: e, middlewares: n } = Ed(t);
  return async (s, i) => {
    let o = { url: s, init: i ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (o = await Promise.resolve(c.pre({
        fetch: e,
        ...o
      })) ?? o);
    let a = await e(o.url, o.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: e,
        url: o.url,
        init: o.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class ts {
  constructor(e = L0.slice(), n = ((a) => (a = Ki("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", i = void 0, o = Jh) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = i, this.authenticatorURL = o;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function ii(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function vd(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function _0(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Ld(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  ii(t.outputLen), ii(t.blockLen);
}
function $d(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Md(t, e) {
  _0(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const De = {
  number: ii,
  bool: vd,
  bytes: _0,
  hash: Ld,
  exists: $d,
  output: Md
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const js = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), _t = (t, e) => t << 32 - e | t >>> e, Bd = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Bd)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function _d(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function qi(t) {
  if (typeof t == "string" && (t = _d(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let N0 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Re(t) {
  const e = (r) => t().update(qi(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let C0 = class extends N0 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, De.hash(e);
    const r = qi(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, i = new Uint8Array(s);
    i.set(r.length > s ? e.create().update(r).digest() : r);
    for (let o = 0; o < i.length; o++)
      i[o] ^= 54;
    this.iHash.update(i), this.oHash = e.create();
    for (let o = 0; o < i.length; o++)
      i[o] ^= 106;
    this.oHash.update(i), i.fill(0);
  }
  update(e) {
    return De.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    De.exists(this), De.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: i, blockLen: o, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = i, e.blockLen = o, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const es = (t, e, n) => new C0(t, e).update(n).digest();
es.create = (t, e) => new C0(t, e);
function Nd(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
let Wi = class extends N0 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = js(this.buffer);
  }
  update(e) {
    De.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = qi(e);
    const i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = js(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    De.exists(this), De.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, this.buffer.subarray(o).fill(0), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    Nd(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = js(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = i, e.destroyed = o, s % n && e.buffer.set(r), e;
  }
};
const Cd = (t, e, n) => t & e ^ ~t & n, Dd = (t, e, n) => t & e ^ t & n ^ e & n, Hd = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ee = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), ne = new Uint32Array(64);
let D0 = class extends Wi {
  constructor() {
    super(64, 32, 8, !1), this.A = ee[0] | 0, this.B = ee[1] | 0, this.C = ee[2] | 0, this.D = ee[3] | 0, this.E = ee[4] | 0, this.F = ee[5] | 0, this.G = ee[6] | 0, this.H = ee[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      ne[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = ne[l - 15], h = ne[l - 2], x = _t(b, 7) ^ _t(b, 18) ^ b >>> 3, w = _t(h, 17) ^ _t(h, 19) ^ h >>> 10;
      ne[l] = w + ne[l - 7] + x + ne[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = _t(a, 6) ^ _t(a, 11) ^ _t(a, 25), h = u + b + Cd(a, c, f) + Hd[l] + ne[l] | 0, w = (_t(r, 2) ^ _t(r, 13) ^ _t(r, 22)) + Dd(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    ne.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Ud = class extends D0 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const an = Re(() => new D0());
Re(() => new Ud());
const Od = {}, H0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Od
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const V = BigInt(0), Q = BigInt(1), Le = BigInt(2), Cn = BigInt(3), ya = BigInt(8), X = Object.freeze({
  a: V,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: Q,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), ma = (t, e) => (t + e / Le) / e, rr = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = X, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -Q * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), i = n, o = BigInt("0x100000000000000000000000000000000"), a = ma(i * t, e), c = ma(-r * t, e);
    let f = U(t - a * n - c * s, e), u = U(-a * r - c * i, e);
    const l = f > o, b = u > o;
    if (l && (f = e - f), b && (u = e - u), f > o || u > o)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: l, k1: f, k2neg: b, k2: u };
  }
}, Mt = 32, Ue = 32, U0 = 32, Dr = Mt + 1, Hr = 2 * Mt + 1;
function Sa(t) {
  const { a: e, b: n } = X, r = U(t * t), s = U(r * t);
  return U(s + e * t + n);
}
const sr = X.a === V;
class Yi extends Error {
  constructor(e) {
    super(e);
  }
}
function Aa(t) {
  if (!(t instanceof W))
    throw new TypeError("JacobianPoint expected");
}
class W {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof q))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(q.ZERO) ? W.ZERO : new W(e.x, e.y, Q);
  }
  static toAffineBatch(e) {
    const n = Fd(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return W.toAffineBatch(e).map(W.fromAffine);
  }
  equals(e) {
    Aa(e);
    const { x: n, y: r, z: s } = this, { x: i, y: o, z: a } = e, c = U(s * s), f = U(a * a), u = U(n * f), l = U(i * c), b = U(U(r * a) * f), h = U(U(o * s) * c);
    return u === l && b === h;
  }
  negate() {
    return new W(this.x, U(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = U(e * e), i = U(n * n), o = U(i * i), a = e + i, c = U(Le * (U(a * a) - s - o)), f = U(Cn * s), u = U(f * f), l = U(u - Le * c), b = U(f * (c - l) - ya * o), h = U(Le * n * r);
    return new W(l, b, h);
  }
  add(e) {
    Aa(e);
    const { x: n, y: r, z: s } = this, { x: i, y: o, z: a } = e;
    if (i === V || o === V)
      return this;
    if (n === V || r === V)
      return e;
    const c = U(s * s), f = U(a * a), u = U(n * f), l = U(i * c), b = U(U(r * a) * f), h = U(U(o * s) * c), x = U(l - u), w = U(h - b);
    if (x === V)
      return w === V ? this.double() : W.ZERO;
    const I = U(x * x), C = U(x * I), H = U(u * I), g = U(w * w - C - Le * H), A = U(w * (H - g) - b * C), y = U(s * a * x);
    return new W(g, A, y);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = W.ZERO;
    if (typeof e == "bigint" && e === V)
      return n;
    let r = va(e);
    if (r === Q)
      return this;
    if (!sr) {
      let l = n, b = this;
      for (; r > V; )
        r & Q && (l = l.add(b)), b = b.double(), r >>= Q;
      return l;
    }
    let { k1neg: s, k1: i, k2neg: o, k2: a } = rr.splitScalar(r), c = n, f = n, u = this;
    for (; i > V || a > V; )
      i & Q && (c = c.add(u)), a & Q && (f = f.add(u)), u = u.double(), i >>= Q, a >>= Q;
    return s && (c = c.negate()), o && (f = f.negate()), f = new W(U(f.x * rr.beta), f.y, f.z), c.add(f);
  }
  precomputeWindow(e) {
    const n = sr ? 128 / e + 1 : 256 / e + 1, r = [];
    let s = this, i = s;
    for (let o = 0; o < n; o++) {
      i = s, r.push(i);
      for (let a = 1; a < 2 ** (e - 1); a++)
        i = i.add(s), r.push(i);
      s = i.double();
    }
    return r;
  }
  wNAF(e, n) {
    !n && this.equals(W.BASE) && (n = q.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && oi.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = W.normalizeZ(s), oi.set(n, s)));
    let i = W.ZERO, o = W.BASE;
    const a = 1 + (sr ? 128 / r : 256 / r), c = 2 ** (r - 1), f = BigInt(2 ** r - 1), u = 2 ** r, l = BigInt(r);
    for (let b = 0; b < a; b++) {
      const h = b * c;
      let x = Number(e & f);
      e >>= l, x > c && (x -= u, e += Q);
      const w = h, I = h + Math.abs(x) - 1, C = b % 2 !== 0, H = x < 0;
      x === 0 ? o = o.add(ir(C, s[w])) : i = i.add(ir(H, s[I]));
    }
    return { p: i, f: o };
  }
  multiply(e, n) {
    let r = va(e), s, i;
    if (sr) {
      const { k1neg: o, k1: a, k2neg: c, k2: f } = rr.splitScalar(r);
      let { p: u, f: l } = this.wNAF(a, n), { p: b, f: h } = this.wNAF(f, n);
      u = ir(o, u), b = ir(c, b), b = new W(U(b.x * rr.beta), b.y, b.z), s = u.add(b), i = l.add(h);
    } else {
      const { p: o, f: a } = this.wNAF(r, n);
      s = o, i = a;
    }
    return W.normalizeZ([s, i])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, i = this.equals(W.ZERO);
    e == null && (e = i ? ya : yn(s));
    const o = e, a = U(o * o), c = U(a * o), f = U(n * a), u = U(r * c), l = U(s * o);
    if (i)
      return q.ZERO;
    if (l !== Q)
      throw new Error("invZ was invalid");
    return new q(f, u);
  }
}
W.BASE = new W(X.Gx, X.Gy, Q);
W.ZERO = new W(V, Q, V);
function ir(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const oi = /* @__PURE__ */ new WeakMap();
class q {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, oi.delete(this);
  }
  hasEvenY() {
    return this.y % Le === V;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = xt(n ? e : e.subarray(1));
    if (!Lr(r))
      throw new Error("Point is not on curve");
    const s = Sa(r);
    let i = jd(s);
    const o = (i & Q) === Q;
    n ? o && (i = U(-i)) : (e[0] & 1) === 1 !== o && (i = U(-i));
    const a = new q(r, i);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(e) {
    const n = xt(e.subarray(1, Mt + 1)), r = xt(e.subarray(Mt + 1, Mt * 2 + 1)), s = new q(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = kt(e), r = n.length, s = n[0];
    if (r === Mt)
      return this.fromCompressedHex(n);
    if (r === Dr && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Hr && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Dr} compressed bytes or ${Hr} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return q.BASE.multiply(Oe(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: i } = k0(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const o = Zi(kt(e)), { n: a } = X, c = r === 2 || r === 3 ? s + a : s, f = yn(c, a), u = U(-o * f, a), l = U(i * f, a), b = r & 1 ? "03" : "02", h = q.fromHex(b + $e(c)), x = q.BASE.multiplyAndAddUnsafe(h, u, l);
    if (!x)
      throw new Error("Cannot recover signature: point at infinify");
    return x.assertValidity(), x;
  }
  toRawBytes(e = !1) {
    return Me(this.toHex(e));
  }
  toHex(e = !1) {
    const n = $e(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${$e(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!Lr(n) || !Lr(r))
      throw new Error(e);
    const s = U(r * r), i = Sa(n);
    if (U(s - i) !== V)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new q(this.x, U(-this.y));
  }
  double() {
    return W.fromAffine(this).double().toAffine();
  }
  add(e) {
    return W.fromAffine(this).add(W.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return W.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = W.fromAffine(this), i = n === V || n === Q || this !== q.BASE ? s.multiplyUnsafe(n) : s.multiply(n), o = W.fromAffine(e).multiplyUnsafe(r), a = i.add(o);
    return a.equals(W.ZERO) ? void 0 : a.toAffine();
  }
}
q.BASE = new q(X.Gx, X.Gy);
q.ZERO = new q(V, V);
function Ea(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function Ia(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${cn(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: xt(n), left: t.subarray(e + 2) };
}
function Td(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${cn(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = Ia(t.subarray(2)), { data: r, left: s } = Ia(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${cn(s)}`);
  return { r: e, s: r };
}
class Yt {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? cn(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Yt(Ur(s.slice(0, 64)), Ur(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Td(n ? e : Me(e));
    return new Yt(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!fn(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!fn(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = X.n >> Q;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Yt(this.r, U(-this.s, X.n)) : this;
  }
  toDERRawBytes() {
    return Me(this.toDERHex());
  }
  toDERHex() {
    const e = Ea(Mn(this.s)), n = Ea(Mn(this.r)), r = e.length / 2, s = n.length / 2, i = Mn(r), o = Mn(s);
    return `30${Mn(s + r + 4)}02${o}${n}02${i}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Me(this.toCompactHex());
  }
  toCompactHex() {
    return $e(this.r) + $e(this.s);
  }
}
function ve(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const i = t[r];
    n.set(i, s), s += i.length;
  }
  return n;
}
const kd = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function cn(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += kd[t[n]];
  return e;
}
const Pd = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function $e(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(V <= t && t < Pd))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function ln(t) {
  const e = Me($e(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function Mn(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Ur(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Me(t) {
  if (typeof t != "string")
    throw new TypeError("hexToBytes: expected string, got " + typeof t);
  if (t.length % 2)
    throw new Error("hexToBytes: received invalid unpadded hex" + t.length);
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), i = Number.parseInt(s, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    e[n] = i;
  }
  return e;
}
function xt(t) {
  return Ur(cn(t));
}
function kt(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Me(t);
}
function va(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && fn(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function U(t, e = X.P) {
  const n = t % e;
  return n >= V ? n : e + n;
}
function wt(t, e) {
  const { P: n } = X;
  let r = t;
  for (; e-- > V; )
    r *= r, r %= n;
  return r;
}
function jd(t) {
  const { P: e } = X, n = BigInt(6), r = BigInt(11), s = BigInt(22), i = BigInt(23), o = BigInt(44), a = BigInt(88), c = t * t * t % e, f = c * c * t % e, u = wt(f, Cn) * f % e, l = wt(u, Cn) * f % e, b = wt(l, Le) * c % e, h = wt(b, r) * b % e, x = wt(h, s) * h % e, w = wt(x, o) * x % e, I = wt(w, a) * w % e, C = wt(I, o) * x % e, H = wt(C, Cn) * f % e, g = wt(H, i) * h % e, A = wt(g, n) * c % e, y = wt(A, Le);
  if (y * y % e !== t)
    throw new Error("Cannot find square root");
  return y;
}
function yn(t, e = X.P) {
  if (t === V || e <= V)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = U(t, e), r = e, s = V, i = Q;
  for (; n !== V; ) {
    const a = r / n, c = r % n, f = s - i * a;
    r = n, n = c, s = i, i = f;
  }
  if (r !== Q)
    throw new Error("invert: does not exist");
  return U(s, e);
}
function Fd(t, e = X.P) {
  const n = new Array(t.length), r = t.reduce((i, o, a) => o === V ? i : (n[a] = i, U(i * o, e)), Q), s = yn(r, e);
  return t.reduceRight((i, o, a) => o === V ? i : (n[a] = U(i * n[a], e), U(i * o, e)), s), n;
}
function zd(t) {
  const e = t.length * 8 - Ue * 8, n = xt(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function Zi(t, e = !1) {
  const n = zd(t);
  if (e)
    return n;
  const { n: r } = X;
  return n >= r ? n - r : n;
}
let sn, Dn;
class O0 {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return et.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return Dn(this.k, ...e);
  }
  checkSync() {
    if (typeof Dn != "function")
      throw new Yi("hmacSha256Sync needs to be set");
  }
  incr() {
    if (this.counter >= 1e3)
      throw new Error("Tried 1,000 k values for sign(), all were invalid");
    this.counter += 1;
  }
  async reseed(e = new Uint8Array()) {
    this.k = await this.hmac(this.v, Uint8Array.from([0]), e), this.v = await this.hmac(this.v), e.length !== 0 && (this.k = await this.hmac(this.v, Uint8Array.from([1]), e), this.v = await this.hmac(this.v));
  }
  reseedSync(e = new Uint8Array()) {
    this.checkSync(), this.k = this.hmacSync(this.v, Uint8Array.from([0]), e), this.v = this.hmacSync(this.v), e.length !== 0 && (this.k = this.hmacSync(this.v, Uint8Array.from([1]), e), this.v = this.hmacSync(this.v));
  }
  async generate() {
    this.incr();
    let e = 0;
    const n = [];
    for (; e < this.qByteLen; ) {
      this.v = await this.hmac(this.v);
      const r = this.v.slice();
      n.push(r), e += this.v.length;
    }
    return ve(...n);
  }
  generateSync() {
    this.checkSync(), this.incr();
    let e = 0;
    const n = [];
    for (; e < this.qByteLen; ) {
      this.v = this.hmacSync(this.v);
      const r = this.v.slice();
      n.push(r), e += this.v.length;
    }
    return ve(...n);
  }
}
function fn(t) {
  return V < t && t < X.n;
}
function Lr(t) {
  return V < t && t < X.P;
}
function T0(t, e, n, r = !0) {
  const { n: s } = X, i = Zi(t, !0);
  if (!fn(i))
    return;
  const o = yn(i, s), a = q.BASE.multiply(i), c = U(a.x, s);
  if (c === V)
    return;
  const f = U(o * U(e + n * c, s), s);
  if (f === V)
    return;
  let u = new Yt(c, f), l = (a.x === u.r ? 0 : 2) | Number(a.y & Q);
  return r && u.hasHighS() && (u = u.normalizeS(), l ^= 1), { sig: u, recovery: l };
}
function Oe(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Ue)
      throw new Error("Expected 32 bytes of private key");
    e = Ur(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Ue)
      throw new Error("Expected 32 bytes of private key");
    e = xt(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!fn(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function Xi(t) {
  return t instanceof q ? (t.assertValidity(), t) : q.fromHex(t);
}
function k0(t) {
  if (t instanceof Yt)
    return t.assertValidity(), t;
  try {
    return Yt.fromDER(t);
  } catch {
    return Yt.fromCompact(t);
  }
}
function Qi(t, e = !1) {
  return q.fromPrivateKey(t).toRawBytes(e);
}
function Rd(t, e, n, r = !1) {
  return q.fromSignature(t, e, n).toRawBytes(r);
}
function La(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Dr || r === Hr : n ? r === Dr * 2 || r === Hr * 2 : t instanceof q;
}
function Ji(t, e, n = !1) {
  if (La(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!La(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Xi(e);
  return r.assertValidity(), r.multiply(Oe(t)).toRawBytes(n);
}
function P0(t) {
  const e = t.length > Mt ? t.slice(0, Mt) : t;
  return xt(e);
}
function Gd(t) {
  const e = P0(t), n = U(e, X.n);
  return j0(n < V ? e : n);
}
function j0(t) {
  return ln(t);
}
function F0(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = kt(t), s = Oe(e), i = [j0(s), Gd(r)];
  if (n != null) {
    n === !0 && (n = et.randomBytes(Mt));
    const c = kt(n);
    if (c.length !== Mt)
      throw new Error(`sign: Expected ${Mt} bytes of extra data`);
    i.push(c);
  }
  const o = ve(...i), a = P0(r);
  return { seed: o, m: a, d: s };
}
function z0(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: i } = Object.assign({ canonical: !0, der: !0 }, e), o = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return i ? [o, r] : o;
}
async function Kd(t, e, n = {}) {
  const { seed: r, m: s, d: i } = F0(t, e, n.extraEntropy), o = new O0(U0, Ue);
  await o.reseed(r);
  let a;
  for (; !(a = T0(await o.generate(), s, i, n.canonical)); )
    await o.reseed();
  return z0(a, n);
}
function R0(t, e, n = {}) {
  const { seed: r, m: s, d: i } = F0(t, e, n.extraEntropy), o = new O0(U0, Ue);
  o.reseedSync(r);
  let a;
  for (; !(a = T0(o.generateSync(), s, i, n.canonical)); )
    o.reseedSync();
  return z0(a, n);
}
const Vd = { strict: !0 };
function qd(t, e, n, r = Vd) {
  let s;
  try {
    s = k0(t), e = kt(e);
  } catch {
    return !1;
  }
  const { r: i, s: o } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = Zi(e);
  let c;
  try {
    c = Xi(n);
  } catch {
    return !1;
  }
  const { n: f } = X, u = yn(o, f), l = U(a * u, f), b = U(i * u, f), h = q.BASE.multiplyAndAddUnsafe(c, l, b);
  return h ? U(h.x, f) === i : !1;
}
function Or(t) {
  return U(xt(t), X.n);
}
class un {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = kt(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = xt(n.subarray(0, 32)), s = xt(n.subarray(32, 64));
    return new un(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Lr(e) || !fn(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return $e(this.r) + $e(this.s);
  }
  toRawBytes() {
    return Me(this.toHex());
  }
}
function Wd(t) {
  return q.fromPrivateKey(t).toRawX();
}
class G0 {
  constructor(e, n, r = et.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = kt(e);
    const { x: s, scalar: i } = this.getScalar(Oe(n));
    if (this.px = s, this.d = i, this.rand = kt(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = q.fromPrivateKey(e), r = n.hasEvenY() ? e : X.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return ln(e ^ xt(n));
  }
  finalizeNonce(e) {
    const n = U(xt(e), X.n);
    if (n === V)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: i } = this.getScalar(n);
    return { R: r, rx: s, k: i };
  }
  finalizeSig(e, n, r, s) {
    return new un(e.x, U(n + r * s, X.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, i = et.taggedHash, o = this.initNonce(n, await i(Ie.aux, s)), { R: a, rx: c, k: f } = this.finalizeNonce(await i(Ie.nonce, o, r, e)), u = Or(await i(Ie.challenge, c, r, e)), l = this.finalizeSig(a, f, u, n);
    return await q0(l, e, r) || this.error(), l;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, i = et.taggedHashSync, o = this.initNonce(n, i(Ie.aux, s)), { R: a, rx: c, k: f } = this.finalizeNonce(i(Ie.nonce, o, r, e)), u = Or(i(Ie.challenge, c, r, e)), l = this.finalizeSig(a, f, u, n);
    return W0(l, e, r) || this.error(), l;
  }
}
async function Yd(t, e, n) {
  return new G0(t, e, n).calc();
}
function Zd(t, e, n) {
  return new G0(t, e, n).calcSync();
}
function K0(t, e, n) {
  const r = t instanceof un, s = r ? t : un.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: kt(e),
    P: Xi(n)
  };
}
function V0(t, e, n, r) {
  const s = q.BASE.multiplyAndAddUnsafe(e, Oe(n), U(-r, X.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function q0(t, e, n) {
  try {
    const { r, s, m: i, P: o } = K0(t, e, n), a = Or(await et.taggedHash(Ie.challenge, ln(r), o.toRawX(), i));
    return V0(r, o, s, a);
  } catch {
    return !1;
  }
}
function W0(t, e, n) {
  try {
    const { r, s, m: i, P: o } = K0(t, e, n), a = Or(et.taggedHashSync(Ie.challenge, ln(r), o.toRawX(), i));
    return V0(r, o, s, a);
  } catch (r) {
    if (r instanceof Yi)
      throw r;
    return !1;
  }
}
const Xd = {
  Signature: un,
  getPublicKey: Wd,
  sign: Yd,
  verify: q0,
  signSync: Zd,
  verifySync: W0
};
q.BASE._setWindowSize(8);
const gt = {
  node: H0,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Ie = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, or = {}, et = {
  bytesToHex: cn,
  hexToBytes: Me,
  concatBytes: ve,
  mod: U,
  invert: yn,
  isValidPrivateKey(t) {
    try {
      return Oe(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: ln,
  _normalizePrivateKey: Oe,
  hashToPrivateKey: (t) => {
    t = kt(t);
    const e = Ue + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = U(xt(t), X.n - Q) + Q;
    return ln(n);
  },
  randomBytes: (t = 32) => {
    if (gt.web)
      return gt.web.getRandomValues(new Uint8Array(t));
    if (gt.node) {
      const { randomBytes: e } = gt.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => et.hashToPrivateKey(et.randomBytes(Ue + 8)),
  precompute(t = 8, e = q.BASE) {
    const n = e === q.BASE ? e : new q(e.x, e.y);
    return n._setWindowSize(t), n.multiply(Cn), n;
  },
  sha256: async (...t) => {
    if (gt.web) {
      const e = await gt.web.subtle.digest("SHA-256", ve(...t));
      return new Uint8Array(e);
    } else if (gt.node) {
      const { createHash: e } = gt.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (gt.web) {
      const n = await gt.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = ve(...e), s = await gt.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (gt.node) {
      const { createHmac: n } = gt.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = or[t];
    if (n === void 0) {
      const r = await et.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = ve(r, r), or[t] = n;
    }
    return et.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof sn != "function")
      throw new Yi("sha256Sync is undefined, you need to set it");
    let n = or[t];
    if (n === void 0) {
      const r = sn(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = ve(r, r), or[t] = n;
    }
    return sn(n, ...e);
  },
  _JacobianPoint: W
};
Object.defineProperties(et, {
  sha256Sync: {
    configurable: !1,
    get() {
      return sn;
    },
    set(t) {
      sn || (sn = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Dn;
    },
    set(t) {
      Dn || (Dn = t);
    }
  }
});
const Qd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: X,
  Point: q,
  Signature: Yt,
  getPublicKey: Qi,
  getSharedSecret: Ji,
  recoverPublicKey: Rd,
  schnorr: Xd,
  sign: Kd,
  signSync: R0,
  utils: et,
  verify: qd
}, Symbol.toStringTag, { value: "Module" }));
var ft = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Jd(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function ns(t) {
  if (t.__esModule) return t;
  var e = t.default;
  if (typeof e == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    n.prototype = e.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(t).forEach(function(r) {
    var s = Object.getOwnPropertyDescriptor(t, r);
    Object.defineProperty(n, r, s.get ? s : {
      enumerable: !0,
      get: function() {
        return t[r];
      }
    });
  }), n;
}
var Rn = {};
Rn.byteLength = s1;
var t1 = Rn.toByteArray = o1, e1 = Rn.fromByteArray = l1, Ut = [], yt = [], n1 = typeof Uint8Array < "u" ? Uint8Array : Array, Fs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Je = 0, r1 = Fs.length; Je < r1; ++Je)
  Ut[Je] = Fs[Je], yt[Fs.charCodeAt(Je)] = Je;
yt[45] = 62;
yt[95] = 63;
function Y0(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function s1(t) {
  var e = Y0(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function i1(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function o1(t) {
  var e, n = Y0(t), r = n[0], s = n[1], i = new n1(i1(t, r, s)), o = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    e = yt[t.charCodeAt(c)] << 18 | yt[t.charCodeAt(c + 1)] << 12 | yt[t.charCodeAt(c + 2)] << 6 | yt[t.charCodeAt(c + 3)], i[o++] = e >> 16 & 255, i[o++] = e >> 8 & 255, i[o++] = e & 255;
  return s === 2 && (e = yt[t.charCodeAt(c)] << 2 | yt[t.charCodeAt(c + 1)] >> 4, i[o++] = e & 255), s === 1 && (e = yt[t.charCodeAt(c)] << 10 | yt[t.charCodeAt(c + 1)] << 4 | yt[t.charCodeAt(c + 2)] >> 2, i[o++] = e >> 8 & 255, i[o++] = e & 255), i;
}
function a1(t) {
  return Ut[t >> 18 & 63] + Ut[t >> 12 & 63] + Ut[t >> 6 & 63] + Ut[t & 63];
}
function c1(t, e, n) {
  for (var r, s = [], i = e; i < n; i += 3)
    r = (t[i] << 16 & 16711680) + (t[i + 1] << 8 & 65280) + (t[i + 2] & 255), s.push(a1(r));
  return s.join("");
}
function l1(t) {
  for (var e, n = t.length, r = n % 3, s = [], i = 16383, o = 0, a = n - r; o < a; o += i)
    s.push(c1(t, o, o + i > a ? a : o + i));
  return r === 1 ? (e = t[n - 1], s.push(
    Ut[e >> 2] + Ut[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    Ut[e >> 10] + Ut[e >> 4 & 63] + Ut[e << 2 & 63] + "="
  )), s.join("");
}
function f1() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const u1 = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function h1() {
  if (f1())
    return {
      lib: crypto.subtle,
      name: "subtleCrypto"
    };
  try {
    return {
      lib: require("crypto"),
      name: "nodeCrypto"
    };
  } catch {
    throw new Error(u1);
  }
}
class d1 {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const i = this.createCipher(e, n, r), o = new Uint8Array(Zt(i.update(s), i.final()));
    return Promise.resolve(o);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const i = this.createDecipher(e, n, r), o = new Uint8Array(Zt(i.update(s), i.final()));
    return Promise.resolve(o);
  }
}
class g1 {
  constructor(e) {
    this.subtleCrypto = e;
  }
  async encrypt(e, n, r, s) {
    let i, o;
    if (e === "aes-128-cbc")
      i = "AES-CBC", o = 128;
    else if (e === "aes-256-cbc")
      i = "AES-CBC", o = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: i, length: o }, !1, ["encrypt"]), c = await this.subtleCrypto.encrypt({ name: i, iv: r }, a, s);
    return new Uint8Array(c);
  }
  async decrypt(e, n, r, s) {
    let i, o;
    if (e === "aes-128-cbc")
      i = "AES-CBC", o = 128;
    else if (e === "aes-256-cbc")
      i = "AES-CBC", o = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: i, length: o }, !1, ["decrypt"]), c = await this.subtleCrypto.decrypt({ name: i, iv: r }, a, s);
    return new Uint8Array(c);
  }
}
async function Z0() {
  const t = await h1();
  return t.name === "subtleCrypto" ? new g1(t.lib) : new d1(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function b1(t) {
  if (t.length >= 255)
    throw new TypeError("Alphabet too long");
  for (var e = new Uint8Array(256), n = 0; n < e.length; n++)
    e[n] = 255;
  for (var r = 0; r < t.length; r++) {
    var s = t.charAt(r), i = s.charCodeAt(0);
    if (e[i] !== 255)
      throw new TypeError(s + " is ambiguous");
    e[i] = r;
  }
  var o = t.length, a = t.charAt(0), c = Math.log(o) / Math.log(256), f = Math.log(256) / Math.log(o);
  function u(h) {
    if (h instanceof Uint8Array || (ArrayBuffer.isView(h) ? h = new Uint8Array(h.buffer, h.byteOffset, h.byteLength) : Array.isArray(h) && (h = Uint8Array.from(h))), !(h instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (h.length === 0)
      return "";
    for (var x = 0, w = 0, I = 0, C = h.length; I !== C && h[I] === 0; )
      I++, x++;
    for (var H = (C - I) * f + 1 >>> 0, g = new Uint8Array(H); I !== C; ) {
      for (var A = h[I], y = 0, B = H - 1; (A !== 0 || y < w) && B !== -1; B--, y++)
        A += 256 * g[B] >>> 0, g[B] = A % o >>> 0, A = A / o >>> 0;
      if (A !== 0)
        throw new Error("Non-zero carry");
      w = y, I++;
    }
    for (var L = H - w; L !== H && g[L] === 0; )
      L++;
    for (var $ = a.repeat(x); L < H; ++L)
      $ += t.charAt(g[L]);
    return $;
  }
  function l(h) {
    if (typeof h != "string")
      throw new TypeError("Expected String");
    if (h.length === 0)
      return new Uint8Array();
    for (var x = 0, w = 0, I = 0; h[x] === a; )
      w++, x++;
    for (var C = (h.length - x) * c + 1 >>> 0, H = new Uint8Array(C); h[x]; ) {
      var g = h.charCodeAt(x);
      if (g > 255)
        return;
      var A = e[g];
      if (A === 255)
        return;
      for (var y = 0, B = C - 1; (A !== 0 || y < I) && B !== -1; B--, y++)
        A += o * H[B] >>> 0, H[B] = A % 256 >>> 0, A = A / 256 >>> 0;
      if (A !== 0)
        throw new Error("Non-zero carry");
      I = y, x++;
    }
    for (var L = C - I; L !== C && H[L] === 0; )
      L++;
    for (var $ = new Uint8Array(w + (C - L)), _ = w; L !== C; )
      $[_++] = H[L++];
    return $;
  }
  function b(h) {
    var x = l(h);
    if (x)
      return x;
    throw new Error("Non-base" + o + " character");
  }
  return {
    encode: u,
    decodeUnsafe: l,
    decode: b
  };
}
var X0 = b1;
const p1 = X0, x1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var w1 = p1(x1);
const y1 = /* @__PURE__ */ Jd(w1), m1 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Q0 = Uint8Array.from({ length: 16 }, (t, e) => e), S1 = Q0.map((t) => (9 * t + 5) % 16);
let to = [Q0], eo = [S1];
for (let t = 0; t < 4; t++)
  for (let e of [to, eo])
    e.push(e[t].map((n) => m1[n]));
const J0 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), A1 = to.map((t, e) => t.map((n) => J0[e][n])), E1 = eo.map((t, e) => t.map((n) => J0[e][n])), I1 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), v1 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ar = (t, e) => t << e | t >>> 32 - e;
function $a(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const cr = new Uint32Array(16);
let L1 = class extends Wi {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: i } = this;
    return [e, n, r, s, i];
  }
  set(e, n, r, s, i) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = i | 0;
  }
  process(e, n) {
    for (let h = 0; h < 16; h++, n += 4)
      cr[h] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, i = this.h1 | 0, o = i, a = this.h2 | 0, c = a, f = this.h3 | 0, u = f, l = this.h4 | 0, b = l;
    for (let h = 0; h < 5; h++) {
      const x = 4 - h, w = I1[h], I = v1[h], C = to[h], H = eo[h], g = A1[h], A = E1[h];
      for (let y = 0; y < 16; y++) {
        const B = ar(r + $a(h, i, a, f) + cr[C[y]] + w, g[y]) + l | 0;
        r = l, l = f, f = ar(a, 10) | 0, a = i, i = B;
      }
      for (let y = 0; y < 16; y++) {
        const B = ar(s + $a(x, o, c, u) + cr[H[y]] + I, A[y]) + b | 0;
        s = b, b = u, u = ar(c, 10) | 0, c = o, o = B;
      }
    }
    this.set(this.h1 + a + u | 0, this.h2 + f + b | 0, this.h3 + l + s | 0, this.h4 + r + o | 0, this.h0 + i + c | 0);
  }
  roundClean() {
    cr.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const $1 = Re(() => new L1());
function M1(t) {
  return $1(t);
}
const lr = BigInt(2 ** 32 - 1), ai = BigInt(32);
function tl(t, e = !1) {
  return e ? { h: Number(t & lr), l: Number(t >> ai & lr) } : { h: Number(t >> ai & lr) | 0, l: Number(t & lr) | 0 };
}
function B1(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: i, l: o } = tl(t[s], e);
    [n[s], r[s]] = [i, o];
  }
  return [n, r];
}
const _1 = (t, e) => BigInt(t >>> 0) << ai | BigInt(e >>> 0), N1 = (t, e, n) => t >>> n, C1 = (t, e, n) => t << 32 - n | e >>> n, D1 = (t, e, n) => t >>> n | e << 32 - n, H1 = (t, e, n) => t << 32 - n | e >>> n, U1 = (t, e, n) => t << 64 - n | e >>> n - 32, O1 = (t, e, n) => t >>> n - 32 | e << 64 - n, T1 = (t, e) => e, k1 = (t, e) => t, P1 = (t, e, n) => t << n | e >>> 32 - n, j1 = (t, e, n) => e << n | t >>> 32 - n, F1 = (t, e, n) => e << n - 32 | t >>> 64 - n, z1 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function R1(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const G1 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), K1 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, V1 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), q1 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, W1 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Y1 = (t, e, n, r, s, i) => e + n + r + s + i + (t / 2 ** 32 | 0) | 0, j = {
  fromBig: tl,
  split: B1,
  toBig: _1,
  shrSH: N1,
  shrSL: C1,
  rotrSH: D1,
  rotrSL: H1,
  rotrBH: U1,
  rotrBL: O1,
  rotr32H: T1,
  rotr32L: k1,
  rotlSH: P1,
  rotlSL: j1,
  rotlBH: F1,
  rotlBL: z1,
  add: R1,
  add3L: G1,
  add3H: K1,
  add4L: V1,
  add4H: q1,
  add5H: Y1,
  add5L: W1
}, [Z1, X1] = j.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((t) => BigInt(t))), re = new Uint32Array(80), se = new Uint32Array(80);
let rs = class extends Wi {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: i, Cl: o, Dh: a, Dl: c, Eh: f, El: u, Fh: l, Fl: b, Gh: h, Gl: x, Hh: w, Hl: I } = this;
    return [e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = i | 0, this.Cl = o | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = u | 0, this.Fh = l | 0, this.Fl = b | 0, this.Gh = h | 0, this.Gl = x | 0, this.Hh = w | 0, this.Hl = I | 0;
  }
  process(e, n) {
    for (let g = 0; g < 16; g++, n += 4)
      re[g] = e.getUint32(n), se[g] = e.getUint32(n += 4);
    for (let g = 16; g < 80; g++) {
      const A = re[g - 15] | 0, y = se[g - 15] | 0, B = j.rotrSH(A, y, 1) ^ j.rotrSH(A, y, 8) ^ j.shrSH(A, y, 7), L = j.rotrSL(A, y, 1) ^ j.rotrSL(A, y, 8) ^ j.shrSL(A, y, 7), $ = re[g - 2] | 0, _ = se[g - 2] | 0, p = j.rotrSH($, _, 19) ^ j.rotrBH($, _, 61) ^ j.shrSH($, _, 6), E = j.rotrSL($, _, 19) ^ j.rotrBL($, _, 61) ^ j.shrSL($, _, 6), N = j.add4L(L, E, se[g - 7], se[g - 16]), D = j.add4H(N, B, p, re[g - 7], re[g - 16]);
      re[g] = D | 0, se[g] = N | 0;
    }
    let { Ah: r, Al: s, Bh: i, Bl: o, Ch: a, Cl: c, Dh: f, Dl: u, Eh: l, El: b, Fh: h, Fl: x, Gh: w, Gl: I, Hh: C, Hl: H } = this;
    for (let g = 0; g < 80; g++) {
      const A = j.rotrSH(l, b, 14) ^ j.rotrSH(l, b, 18) ^ j.rotrBH(l, b, 41), y = j.rotrSL(l, b, 14) ^ j.rotrSL(l, b, 18) ^ j.rotrBL(l, b, 41), B = l & h ^ ~l & w, L = b & x ^ ~b & I, $ = j.add5L(H, y, L, X1[g], se[g]), _ = j.add5H($, C, A, B, Z1[g], re[g]), p = $ | 0, E = j.rotrSH(r, s, 28) ^ j.rotrBH(r, s, 34) ^ j.rotrBH(r, s, 39), N = j.rotrSL(r, s, 28) ^ j.rotrBL(r, s, 34) ^ j.rotrBL(r, s, 39), D = r & i ^ r & a ^ i & a, k = s & o ^ s & c ^ o & c;
      C = w | 0, H = I | 0, w = h | 0, I = x | 0, h = l | 0, x = b | 0, { h: l, l: b } = j.add(f | 0, u | 0, _ | 0, p | 0), f = a | 0, u = c | 0, a = i | 0, c = o | 0, i = r | 0, o = s | 0;
      const O = j.add3L(p, N, k);
      r = j.add3H(O, _, E, D), s = O | 0;
    }
    ({ h: r, l: s } = j.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: i, l: o } = j.add(this.Bh | 0, this.Bl | 0, i | 0, o | 0), { h: a, l: c } = j.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l: u } = j.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0), { h: l, l: b } = j.add(this.Eh | 0, this.El | 0, l | 0, b | 0), { h, l: x } = j.add(this.Fh | 0, this.Fl | 0, h | 0, x | 0), { h: w, l: I } = j.add(this.Gh | 0, this.Gl | 0, w | 0, I | 0), { h: C, l: H } = j.add(this.Hh | 0, this.Hl | 0, C | 0, H | 0), this.set(r, s, i, o, a, c, f, u, l, b, h, x, w, I, C, H);
  }
  roundClean() {
    re.fill(0), se.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Q1 = class extends rs {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, J1 = class extends rs {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, t2 = class extends rs {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const e2 = Re(() => new rs());
Re(() => new Q1());
Re(() => new J1());
Re(() => new t2());
function el(t) {
  return an(t);
}
function n2(t) {
  return e2(t);
}
const r2 = 0;
et.hmacSha256Sync = (t, ...e) => {
  const n = es.create(an, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function s2() {
  return mt(et.randomPrivateKey());
}
function i2(t) {
  const e = an(an(t));
  return y1.encode(Zt(t, e).slice(0, t.length + 4));
}
function o2(t, e) {
  return i2(Zt(new Uint8Array([t]), e.slice(0, 20)));
}
function nl(t, e = r2) {
  const n = typeof t == "string" ? pt(t) : t, r = M1(el(n));
  return o2(e, r);
}
function rl(t) {
  const e = md(t);
  return mt(Qi(e.slice(0, 32), !0));
}
et.hmacSha256Sync = (t, ...e) => {
  const n = es.create(an, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var Tr;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(Tr || (Tr = {}));
async function a2(t, e, n) {
  return await (await Z0()).encrypt("aes-256-cbc", e, t, n);
}
async function c2(t, e, n) {
  return await (await Z0()).decrypt("aes-256-cbc", e, t, n);
}
function sl(t, e) {
  return es(an, t, e);
}
function l2(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function il(t) {
  const e = n2(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function f2(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function u2(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Tr.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Tr.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !f2(t))
    return e;
  try {
    return q.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function h2(t, e, n, r) {
  const s = u2(t);
  if (!s.result)
    throw s;
  const i = et.randomPrivateKey(), o = Qi(i, !0);
  let a = Ji(i, t, !0);
  a = a.slice(1);
  const c = il(a), f = et.randomBytes(16), u = await a2(f, c.encryptionKey, e), l = Zt(f, o, u), b = sl(c.hmacKey, l);
  let h;
  if (!r || r === "hex")
    h = mt(u);
  else if (r === "base64")
    h = e1(u);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const x = {
    iv: mt(f),
    ephemeralPK: mt(o),
    cipherText: h,
    mac: mt(b),
    wasString: n
  };
  return r && r !== "hex" && (x.cipherTextEncoding = r), x;
}
async function ol(t, e) {
  if (!e.ephemeralPK)
    throw new pa("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = Ji(t, n, !0);
  r = r.slice(1);
  const s = il(r), i = pt(e.iv);
  let o;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    o = pt(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    o = t1(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const a = Zt(i, pt(n), o), c = sl(s.hmacKey, a), f = pt(e.mac);
  if (!l2(f, c))
    throw new pa("Decryption failed: failure in MAC check");
  const u = await c2(i, s.encryptionKey, o);
  return e.wasString ? B0(u) : u;
}
function d2(t, e) {
  const n = typeof e == "string" ? zn(e) : e, r = rl(t), s = el(n), i = R0(s, t);
  return {
    signature: mt(i),
    publicKey: r
  };
}
async function g2(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = rl(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", i = typeof t == "string" ? zn(t) : t, o = await h2(n.publicKey, i, s, n.cipherTextEncoding);
  let a = JSON.stringify(o);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = d2(r, a), f = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(f);
  }
  return a;
}
function b2(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return ol(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var ct = {}, hn = {}, lt = {};
Object.defineProperty(lt, "__esModule", { value: !0 });
lt.decode = lt.encode = lt.unescape = lt.escape = lt.pad = void 0;
const al = Rn;
function no(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
lt.pad = no;
function cl(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
lt.escape = cl;
function ll(t) {
  return no(t).replace(/-/g, "+").replace(/_/g, "/");
}
lt.unescape = ll;
function p2(t) {
  return cl((0, al.fromByteArray)(new TextEncoder().encode(t)));
}
lt.encode = p2;
function x2(t) {
  return new TextDecoder().decode((0, al.toByteArray)(no(ll(t))));
}
lt.decode = x2;
var ss = {}, is = {}, fl = {}, ul = {}, os = {};
Object.defineProperty(os, "__esModule", { value: !0 });
os.crypto = void 0;
os.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = i, t.aexists = o, t.aoutput = a, t.u8 = c, t.u32 = f, t.clean = u, t.createView = l, t.rotr = b, t.rotl = h, t.byteSwap = x, t.byteSwap32 = w, t.bytesToHex = H, t.hexToBytes = y, t.asyncLoop = L, t.utf8ToBytes = $, t.bytesToUtf8 = _, t.toBytes = p, t.kdfInputToBytes = E, t.concatBytes = N, t.checkOpts = D, t.createHasher = O, t.createOptHasher = rt, t.createXOFer = Bt, t.randomBytes = Rt;
  const e = os;
  function n(m) {
    return m instanceof Uint8Array || ArrayBuffer.isView(m) && m.constructor.name === "Uint8Array";
  }
  function r(m) {
    if (!Number.isSafeInteger(m) || m < 0)
      throw new Error("positive integer expected, got " + m);
  }
  function s(m, ...M) {
    if (!n(m))
      throw new Error("Uint8Array expected");
    if (M.length > 0 && !M.includes(m.length))
      throw new Error("Uint8Array expected of length " + M + ", got length=" + m.length);
  }
  function i(m) {
    if (typeof m != "function" || typeof m.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(m.outputLen), r(m.blockLen);
  }
  function o(m, M = !0) {
    if (m.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (M && m.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(m, M) {
    s(m);
    const Y = M.outputLen;
    if (m.length < Y)
      throw new Error("digestInto() expects output buffer of length at least " + Y);
  }
  function c(m) {
    return new Uint8Array(m.buffer, m.byteOffset, m.byteLength);
  }
  function f(m) {
    return new Uint32Array(m.buffer, m.byteOffset, Math.floor(m.byteLength / 4));
  }
  function u(...m) {
    for (let M = 0; M < m.length; M++)
      m[M].fill(0);
  }
  function l(m) {
    return new DataView(m.buffer, m.byteOffset, m.byteLength);
  }
  function b(m, M) {
    return m << 32 - M | m >>> M;
  }
  function h(m, M) {
    return m << M | m >>> 32 - M >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function x(m) {
    return m << 24 & 4278190080 | m << 8 & 16711680 | m >>> 8 & 65280 | m >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (m) => m : (m) => x(m), t.byteSwapIfBE = t.swap8IfBE;
  function w(m) {
    for (let M = 0; M < m.length; M++)
      m[M] = x(m[M]);
    return m;
  }
  t.swap32IfBE = t.isLE ? (m) => m : w;
  const I = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", C = /* @__PURE__ */ Array.from({ length: 256 }, (m, M) => M.toString(16).padStart(2, "0"));
  function H(m) {
    if (s(m), I)
      return m.toHex();
    let M = "";
    for (let Y = 0; Y < m.length; Y++)
      M += C[m[Y]];
    return M;
  }
  const g = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function A(m) {
    if (m >= g._0 && m <= g._9)
      return m - g._0;
    if (m >= g.A && m <= g.F)
      return m - (g.A - 10);
    if (m >= g.a && m <= g.f)
      return m - (g.a - 10);
  }
  function y(m) {
    if (typeof m != "string")
      throw new Error("hex string expected, got " + typeof m);
    if (I)
      return Uint8Array.fromHex(m);
    const M = m.length, Y = M / 2;
    if (M % 2)
      throw new Error("hex string expected, got unpadded hex of length " + M);
    const Z = new Uint8Array(Y);
    for (let K = 0, tt = 0; K < Y; K++, tt += 2) {
      const vn = A(m.charCodeAt(tt)), Yn = A(m.charCodeAt(tt + 1));
      if (vn === void 0 || Yn === void 0) {
        const Es = m[tt] + m[tt + 1];
        throw new Error('hex string expected, got non-hex character "' + Es + '" at index ' + tt);
      }
      Z[K] = vn * 16 + Yn;
    }
    return Z;
  }
  const B = async () => {
  };
  t.nextTick = B;
  async function L(m, M, Y) {
    let Z = Date.now();
    for (let K = 0; K < m; K++) {
      Y(K);
      const tt = Date.now() - Z;
      tt >= 0 && tt < M || (await (0, t.nextTick)(), Z += tt);
    }
  }
  function $(m) {
    if (typeof m != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(m));
  }
  function _(m) {
    return new TextDecoder().decode(m);
  }
  function p(m) {
    return typeof m == "string" && (m = $(m)), s(m), m;
  }
  function E(m) {
    return typeof m == "string" && (m = $(m)), s(m), m;
  }
  function N(...m) {
    let M = 0;
    for (let Z = 0; Z < m.length; Z++) {
      const K = m[Z];
      s(K), M += K.length;
    }
    const Y = new Uint8Array(M);
    for (let Z = 0, K = 0; Z < m.length; Z++) {
      const tt = m[Z];
      Y.set(tt, K), K += tt.length;
    }
    return Y;
  }
  function D(m, M) {
    if (M !== void 0 && {}.toString.call(M) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(m, M);
  }
  class k {
  }
  t.Hash = k;
  function O(m) {
    const M = (Z) => m().update(p(Z)).digest(), Y = m();
    return M.outputLen = Y.outputLen, M.blockLen = Y.blockLen, M.create = () => m(), M;
  }
  function rt(m) {
    const M = (Z, K) => m(K).update(p(Z)).digest(), Y = m({});
    return M.outputLen = Y.outputLen, M.blockLen = Y.blockLen, M.create = (Z) => m(Z), M;
  }
  function Bt(m) {
    const M = (Z, K) => m(K).update(p(Z)).digest(), Y = m({});
    return M.outputLen = Y.outputLen, M.blockLen = Y.blockLen, M.create = (Z) => m(Z), M;
  }
  t.wrapConstructor = O, t.wrapConstructorWithOpts = rt, t.wrapXOFConstructorWithOpts = Bt;
  function Rt(m = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(m));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(m));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ul);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = ul;
  class n extends e.Hash {
    constructor(i, o) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(i);
      const a = (0, e.toBytes)(o);
      if (this.iHash = i.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const c = this.blockLen, f = new Uint8Array(c);
      f.set(a.length > c ? i.create().update(a).digest() : a);
      for (let u = 0; u < f.length; u++)
        f[u] ^= 54;
      this.iHash.update(f), this.oHash = i.create();
      for (let u = 0; u < f.length; u++)
        f[u] ^= 106;
      this.oHash.update(f), (0, e.clean)(f);
    }
    update(i) {
      return (0, e.aexists)(this), this.iHash.update(i), this;
    }
    digestInto(i) {
      (0, e.aexists)(this), (0, e.abytes)(i, this.outputLen), this.finished = !0, this.iHash.digestInto(i), this.oHash.update(i), this.oHash.digestInto(i), this.destroy();
    }
    digest() {
      const i = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(i), i;
    }
    _cloneInto(i) {
      i || (i = Object.create(Object.getPrototypeOf(this), {}));
      const { oHash: o, iHash: a, finished: c, destroyed: f, blockLen: u, outputLen: l } = this;
      return i = i, i.finished = c, i.destroyed = f, i.blockLen = u, i.outputLen = l, i.oHash = o._cloneInto(i.oHash), i.iHash = a._cloneInto(i.iHash), i;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  t.HMAC = n;
  const r = (s, i, o) => new n(s, i).update(o).digest();
  t.hmac = r, t.hmac.create = (s, i) => new n(s, i);
})(fl);
const tn = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function hl(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function ci(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error("positive integer expected, got " + t);
}
function Ge(t, ...e) {
  if (!hl(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function w2(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  ci(t.outputLen), ci(t.blockLen);
}
function li(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function dl(t, e) {
  Ge(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function y2(t) {
  return new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
}
function m2(t) {
  return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
}
function kr(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function $r(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function At(t, e) {
  return t << 32 - e | t >>> e;
}
function S2(t, e) {
  return t << e | t >>> 32 - e >>> 0;
}
const ro = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function so(t) {
  return t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255;
}
const gl = ro ? (t) => t : (t) => so(t), A2 = gl;
function bl(t) {
  for (let e = 0; e < t.length; e++)
    t[e] = so(t[e]);
  return t;
}
const E2 = ro ? (t) => t : bl, pl = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", I2 = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function v2(t) {
  if (Ge(t), pl)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += I2[t[n]];
  return e;
}
const Vt = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Ma(t) {
  if (t >= Vt._0 && t <= Vt._9)
    return t - Vt._0;
  if (t >= Vt.A && t <= Vt.F)
    return t - (Vt.A - 10);
  if (t >= Vt.a && t <= Vt.f)
    return t - (Vt.a - 10);
}
function L2(t) {
  if (typeof t != "string")
    throw new Error("hex string expected, got " + typeof t);
  if (pl)
    return Uint8Array.fromHex(t);
  const e = t.length, n = e / 2;
  if (e % 2)
    throw new Error("hex string expected, got unpadded hex of length " + e);
  const r = new Uint8Array(n);
  for (let s = 0, i = 0; s < n; s++, i += 2) {
    const o = Ma(t.charCodeAt(i)), a = Ma(t.charCodeAt(i + 1));
    if (o === void 0 || a === void 0) {
      const c = t[i] + t[i + 1];
      throw new Error('hex string expected, got non-hex character "' + c + '" at index ' + i);
    }
    r[s] = o * 16 + a;
  }
  return r;
}
const xl = async () => {
};
async function $2(t, e, n) {
  let r = Date.now();
  for (let s = 0; s < t; s++) {
    n(s);
    const i = Date.now() - r;
    i >= 0 && i < e || (await xl(), r += i);
  }
}
function io(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function M2(t) {
  return new TextDecoder().decode(t);
}
function Gn(t) {
  return typeof t == "string" && (t = io(t)), Ge(t), t;
}
function B2(t) {
  return typeof t == "string" && (t = io(t)), Ge(t), t;
}
function _2(...t) {
  let e = 0;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    Ge(s), e += s.length;
  }
  const n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const i = t[r];
    n.set(i, s), s += i.length;
  }
  return n;
}
function N2(t, e) {
  if (e !== void 0 && {}.toString.call(e) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(t, e);
}
let wl = class {
};
function as(t) {
  const e = (r) => t().update(Gn(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function yl(t) {
  const e = (r, s) => t(s).update(Gn(r)).digest(), n = t({});
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = (r) => t(r), e;
}
function ml(t) {
  const e = (r, s) => t(s).update(Gn(r)).digest(), n = t({});
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = (r) => t(r), e;
}
const C2 = as, D2 = yl, H2 = ml;
function U2(t = 32) {
  if (tn && typeof tn.getRandomValues == "function")
    return tn.getRandomValues(new Uint8Array(t));
  if (tn && typeof tn.randomBytes == "function")
    return Uint8Array.from(tn.randomBytes(t));
  throw new Error("crypto.getRandomValues must be defined");
}
const O2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Hash: wl,
  abytes: Ge,
  aexists: li,
  ahash: w2,
  anumber: ci,
  aoutput: dl,
  asyncLoop: $2,
  byteSwap: so,
  byteSwap32: bl,
  byteSwapIfBE: A2,
  bytesToHex: v2,
  bytesToUtf8: M2,
  checkOpts: N2,
  clean: kr,
  concatBytes: _2,
  createHasher: as,
  createOptHasher: yl,
  createView: $r,
  createXOFer: ml,
  hexToBytes: L2,
  isBytes: hl,
  isLE: ro,
  kdfInputToBytes: B2,
  nextTick: xl,
  randomBytes: U2,
  rotl: S2,
  rotr: At,
  swap32IfBE: E2,
  swap8IfBE: gl,
  toBytes: Gn,
  u32: m2,
  u8: y2,
  utf8ToBytes: io,
  wrapConstructor: C2,
  wrapConstructorWithOpts: D2,
  wrapXOFConstructorWithOpts: H2
}, Symbol.toStringTag, { value: "Module" }));
function T2(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
function k2(t, e, n) {
  return t & e ^ ~t & n;
}
function P2(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class j2 extends wl {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = $r(this.buffer);
  }
  update(e) {
    li(this), e = Gn(e), Ge(e);
    const { view: n, buffer: r, blockLen: s } = this, i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = $r(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    li(this), dl(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, kr(this.buffer.subarray(o)), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    T2(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = $r(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.destroyed = o, e.finished = i, e.length = s, e.pos = a, s % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
}
const ie = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), oe = /* @__PURE__ */ Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]), F2 = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ae = /* @__PURE__ */ new Uint32Array(64);
let oo = class extends j2 {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = ie[0] | 0, this.B = ie[1] | 0, this.C = ie[2] | 0, this.D = ie[3] | 0, this.E = ie[4] | 0, this.F = ie[5] | 0, this.G = ie[6] | 0, this.H = ie[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      ae[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = ae[l - 15], h = ae[l - 2], x = At(b, 7) ^ At(b, 18) ^ b >>> 3, w = At(h, 17) ^ At(h, 19) ^ h >>> 10;
      ae[l] = w + ae[l - 7] + x + ae[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = At(a, 6) ^ At(a, 11) ^ At(a, 25), h = u + b + k2(a, c, f) + F2[l] + ae[l] | 0, w = (At(r, 2) ^ At(r, 13) ^ At(r, 22)) + P2(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    kr(ae);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), kr(this.buffer);
  }
}, Sl = class extends oo {
  constructor() {
    super(28), this.A = oe[0] | 0, this.B = oe[1] | 0, this.C = oe[2] | 0, this.D = oe[3] | 0, this.E = oe[4] | 0, this.F = oe[5] | 0, this.G = oe[6] | 0, this.H = oe[7] | 0;
  }
};
const z2 = /* @__PURE__ */ as(() => new oo()), R2 = /* @__PURE__ */ as(() => new Sl()), G2 = oo, K2 = z2, V2 = Sl, q2 = R2, W2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  SHA224: V2,
  SHA256: G2,
  sha224: q2,
  sha256: K2
}, Symbol.toStringTag, { value: "Module" })), cs = /* @__PURE__ */ ns(W2), Y2 = /* @__PURE__ */ ns(Qd);
var dn = {};
Object.defineProperty(dn, "__esModule", { value: !0 });
dn.joseToDer = dn.derToJose = void 0;
const Al = Rn, El = lt;
function zs(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const Z2 = {
  ES256: zs(256),
  ES384: zs(384),
  ES512: zs(521)
};
function Il(t) {
  const e = Z2[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const Pr = 128, vl = 0, X2 = 32, Q2 = 16, J2 = 2, Ll = Q2 | X2 | vl << 6, jr = J2 | vl << 6;
function $l(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Al.toByteArray)((0, El.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function tg(t, e) {
  const n = $l(t), r = Il(e), s = r + 1, i = n.length;
  let o = 0;
  if (n[o++] !== Ll)
    throw new Error('Could not find expected "seq"');
  let a = n[o++];
  if (a === (Pr | 1) && (a = n[o++]), i - o < a)
    throw new Error(`"seq" specified length of "${a}", only "${i - o}" remaining`);
  if (n[o++] !== jr)
    throw new Error('Could not find expected "int" for "r"');
  const c = n[o++];
  if (i - o - 2 < c)
    throw new Error(`"r" specified length of "${c}", only "${i - o - 2}" available`);
  if (s < c)
    throw new Error(`"r" specified length of "${c}", max of "${s}" is acceptable`);
  const f = o;
  if (o += c, n[o++] !== jr)
    throw new Error('Could not find expected "int" for "s"');
  const u = n[o++];
  if (i - o !== u)
    throw new Error(`"s" specified length of "${u}", expected "${i - o}"`);
  if (s < u)
    throw new Error(`"s" specified length of "${u}", max of "${s}" is acceptable`);
  const l = o;
  if (o += u, o !== i)
    throw new Error(`Expected to consume entire array, but "${i - o}" bytes remain`);
  const b = r - c, h = r - u, x = new Uint8Array(b + c + h + u);
  for (o = 0; o < b; ++o)
    x[o] = 0;
  x.set(n.subarray(f + Math.max(-b, 0), f + c), o), o = r;
  for (const w = o; o < w + h; ++o)
    x[o] = 0;
  return x.set(n.subarray(l + Math.max(-h, 0), l + u), o), (0, El.escape)((0, Al.fromByteArray)(x));
}
dn.derToJose = tg;
function Ba(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= Pr && --r, r;
}
function eg(t, e) {
  t = $l(t);
  const n = Il(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = Ba(t, 0, n), i = Ba(t, n, t.length), o = n - s, a = n - i, c = 2 + o + 1 + 1 + a, f = c < Pr, u = new Uint8Array((f ? 2 : 3) + c);
  let l = 0;
  return u[l++] = Ll, f ? u[l++] = c : (u[l++] = Pr | 1, u[l++] = c & 255), u[l++] = jr, u[l++] = o, s < 0 ? (u[l++] = 0, u.set(t.subarray(0, n), l), l += n) : (u.set(t.subarray(s, n), l), l += n - s), u[l++] = jr, u[l++] = a, i < 0 ? (u[l++] = 0, u.set(t.subarray(n), l)) : u.set(t.subarray(n + i), l), u;
}
dn.joseToDer = eg;
var Xt = {};
Object.defineProperty(Xt, "__esModule", { value: !0 });
Xt.InvalidTokenError = Xt.MissingParametersError = void 0;
class ng extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
Xt.MissingParametersError = ng;
class rg extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
Xt.InvalidTokenError = rg;
const Kn = /* @__PURE__ */ ns(O2);
Object.defineProperty(is, "__esModule", { value: !0 });
is.SECP256K1Client = void 0;
const sg = fl, ig = cs, Mr = Y2, _a = dn, Na = Xt, Ca = Kn;
Mr.utils.hmacSha256Sync = (t, ...e) => {
  const n = sg.hmac.create(ig.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Ml {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, Ca.bytesToHex)(Mr.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new Na.MissingParametersError("a signing input hash and private key are all required");
    const s = Mr.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, Ca.bytesToHex)(s);
    if (r === "jose")
      return (0, _a.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, _a.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new Na.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Mr.verify(n, e, r, { strict: !1 });
  }
}
is.SECP256K1Client = Ml;
Ml.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = is;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(ss);
var Te = {};
const og = /* @__PURE__ */ ns(H0);
var ag = ft && ft.__awaiter || function(t, e, n, r) {
  function s(i) {
    return i instanceof n ? i : new n(function(o) {
      o(i);
    });
  }
  return new (n || (n = Promise))(function(i, o) {
    function a(u) {
      try {
        f(r.next(u));
      } catch (l) {
        o(l);
      }
    }
    function c(u) {
      try {
        f(r.throw(u));
      } catch (l) {
        o(l);
      }
    }
    function f(u) {
      u.done ? i(u.value) : s(u.value).then(a, c);
    }
    f((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Te, "__esModule", { value: !0 });
Te.hashSha256Async = Te.hashSha256 = void 0;
const cg = cs;
function Bl(t) {
  return (0, cg.sha256)(t);
}
Te.hashSha256 = Bl;
function lg(t) {
  return ag(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = og;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Bl(t));
    }
  });
}
Te.hashSha256Async = lg;
var fg = ft && ft.__awaiter || function(t, e, n, r) {
  function s(i) {
    return i instanceof n ? i : new n(function(o) {
      o(i);
    });
  }
  return new (n || (n = Promise))(function(i, o) {
    function a(u) {
      try {
        f(r.next(u));
      } catch (l) {
        o(l);
      }
    }
    function c(u) {
      try {
        f(r.throw(u));
      } catch (l) {
        o(l);
      }
    }
    function f(u) {
      u.done ? i(u.value) : s(u.value).then(a, c);
    }
    f((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(hn, "__esModule", { value: !0 });
hn.TokenSigner = hn.createUnsecuredToken = void 0;
const fi = lt, Da = ss, ug = Xt, Ha = Te;
function ui(t, e) {
  const n = [], r = fi.encode(JSON.stringify(e));
  n.push(r);
  const s = fi.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function hg(t) {
  return ui(t, { typ: "JWT", alg: "none" }) + ".";
}
hn.createUnsecuredToken = hg;
class dg {
  constructor(e, n) {
    if (!(e && n))
      throw new ug.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !Da.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = Da.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const s = this.header(r), i = ui(e, s), o = (0, Ha.hashSha256)(i);
    return this.createWithSignedHash(e, n, s, i, o);
  }
  signAsync(e, n = !1, r = {}) {
    return fg(this, void 0, void 0, function* () {
      const s = this.header(r), i = ui(e, s), o = yield (0, Ha.hashSha256Async)(i);
      return this.createWithSignedHash(e, n, s, i, o);
    });
  }
  createWithSignedHash(e, n, r, s, i) {
    const o = this.cryptoClient.signHash(i, this.rawPrivateKey);
    return n ? {
      header: [fi.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [o]
    } : [s, o].join(".");
  }
}
hn.TokenSigner = dg;
var ls = {};
Object.defineProperty(ls, "__esModule", { value: !0 });
ls.TokenVerifier = void 0;
const gg = lt, Ua = ss, bg = Xt, fr = Te;
class pg {
  constructor(e, n) {
    if (!(e && n))
      throw new bg.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !Ua.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = Ua.cryptoClients[e], this.rawPublicKey = n;
  }
  verify(e) {
    return typeof e == "string" ? this.verifyCompact(e, !1) : typeof e == "object" ? this.verifyExpanded(e, !1) : !1;
  }
  verifyAsync(e) {
    return typeof e == "string" ? this.verifyCompact(e, !0) : typeof e == "object" ? this.verifyExpanded(e, !0) : Promise.resolve(!1);
  }
  verifyCompact(e, n) {
    const r = e.split("."), s = r[0] + "." + r[1], i = (o) => {
      const a = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(o, a, this.rawPublicKey);
    };
    if (n)
      return (0, fr.hashSha256Async)(s).then((o) => i(o));
    {
      const o = (0, fr.hashSha256)(s);
      return i(o);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), gg.encode(e.payload)].join(".");
    let s = !0;
    const i = (o) => (e.signature.map((a) => {
      const c = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(o, c, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, fr.hashSha256Async)(r).then((o) => i(o));
    {
      const o = (0, fr.hashSha256)(r);
      return i(o);
    }
  }
}
ls.TokenVerifier = pg;
var fs = {};
Object.defineProperty(fs, "__esModule", { value: !0 });
fs.decodeToken = void 0;
const ur = lt;
function xg(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(ur.decode(e[0])), r = JSON.parse(ur.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = ur.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(ur.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
fs.decodeToken = xg;
(function(t) {
  var e = ft && ft.__createBinding || (Object.create ? function(r, s, i, o) {
    o === void 0 && (o = i);
    var a = Object.getOwnPropertyDescriptor(s, i);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[i];
    } }), Object.defineProperty(r, o, a);
  } : function(r, s, i, o) {
    o === void 0 && (o = i), r[o] = s[i];
  }), n = ft && ft.__exportStar || function(r, s) {
    for (var i in r) i !== "default" && !Object.prototype.hasOwnProperty.call(s, i) && e(s, r, i);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(hn, t), n(ls, t), n(fs, t), n(Xt, t), n(ss, t);
})(ct);
function wg(t) {
  return `did:btc-addr:${t}`;
}
function yg(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new ba("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new ba('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function _l(t) {
  if (t)
    return yg(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const mg = "1.4.0";
function Sg() {
  return s2();
}
function Ag(t, e, n, r = L0.slice(), s, i = sd().getTime(), o = {}) {
  const a = (h) => {
    const x = Ki("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${h}=undefined])`
    });
    return x == null ? void 0 : x.origin;
  };
  e || (e = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, o, {
    jti: od(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(i / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: mg,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), f = ct.SECP256K1Client.derivePublicKey(t);
  c.public_keys = [f];
  const u = nl(f);
  return c.iss = wg(u), new ct.TokenSigner("ES256k", t).sign(c);
}
async function Oa(t, e) {
  const n = B0(pt(e)), r = JSON.parse(n), s = await ol(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function Eg(t) {
  const e = ct.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new ct.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Ig(t) {
  const e = ct.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = _l(e.iss);
  if (n.length === 1) {
    if (nl(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function vg(t) {
  const e = ct.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  if (e.iat) {
    if (typeof e.iat != "number")
      return !1;
    const n = new Date(e.iat * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() < n.getTime());
  } else
    return !0;
}
function Lg(t) {
  const e = ct.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  if (e.exp) {
    if (typeof e.exp != "number")
      return !1;
    const n = new Date(e.exp * 1e3);
    return !((/* @__PURE__ */ new Date()).getTime() > n.getTime());
  } else
    return !0;
}
function $g(t) {
  const e = [
    Lg(t),
    vg(t),
    Eg(t),
    Ig(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const Ta = "1.0.0";
class Be {
  constructor(e) {
    this.version = Ta, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== Ta)
      throw new ri(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new Be(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Nl {
  constructor(e) {
    if (e) {
      const n = new Be(e);
      this.setSessionData(n);
    }
  }
  getSessionData() {
    throw new Error("Abstract class");
  }
  setSessionData(e) {
    throw new Error("Abstract class");
  }
  deleteSessionData() {
    throw new Error("Abstract class");
  }
}
class ka extends Nl {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new Be({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new $0("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Be({})), !0;
  }
}
class Pa extends Nl {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = ed, !localStorage.getItem(this.key)) {
      const r = new Be({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new $0("No session data was found in localStorage");
    const n = JSON.parse(e);
    return Be.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Be({})), !0;
  }
}
var On;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(On || (On = {}));
var Fr;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Fr || (Fr = {}));
On.Mainnet;
var Wt;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Wt || (Wt = {}));
var Ot;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ot || (Ot = {}));
Wt.Mainnet;
const Cl = {
  chainId: On.Mainnet,
  transactionVersion: Wt.Mainnet,
  peerNetworkId: Fr.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ot.MainnetSingleSig,
    multiSig: Ot.MainnetMultiSig
  },
  client: { baseUrl: pd }
}, hi = {
  chainId: On.Testnet,
  transactionVersion: Wt.Testnet,
  peerNetworkId: Fr.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ot.TestnetSingleSig,
    multiSig: Ot.TestnetMultiSig
  },
  client: { baseUrl: xd }
}, Br = {
  ...hi,
  addressVersion: { ...hi.addressVersion },
  magicBytes: "id",
  client: { baseUrl: wd }
}, Mg = {
  ...Br,
  addressVersion: { ...Br.addressVersion },
  client: { ...Br.client }
};
function Bg(t) {
  switch (t) {
    case "mainnet":
      return Cl;
    case "testnet":
      return hi;
    case "devnet":
      return Br;
    case "mocknet":
      return Mg;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function Dl(t) {
  return typeof t == "string" ? Bg(t) : t;
}
var ja;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(ja || (ja = {}));
var Fa;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Fa || (Fa = {}));
var Et;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Et || (Et = {}));
const Rs = ["onChainOnly", "offChainOnly", "any"];
Rs[0] + "", Et.OnChainOnly, Rs[1] + "", Et.OffChainOnly, Rs[2] + "", Et.Any, Et.OnChainOnly + "", Et.OnChainOnly, Et.OffChainOnly + "", Et.OffChainOnly, Et.Any + "", Et.Any;
var za;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(za || (za = {}));
var Ra;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(Ra || (Ra = {}));
var Ga;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Ga || (Ga = {}));
var qt;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(qt || (qt = {}));
var Ka;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(Ka || (Ka = {}));
var Va;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Va || (Va = {}));
var qa;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(qa || (qa = {}));
var Wa;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(Wa || (Wa = {}));
var Ya;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Ya || (Ya = {}));
var Za;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Za || (Za = {}));
var Xa;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Xa || (Xa = {}));
var Qa;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Qa || (Qa = {}));
var Ja;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(Ja || (Ja = {}));
function di(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function _g(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Hl(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Ng(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  di(t.outputLen), di(t.blockLen);
}
function Cg(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Dg(t, e) {
  Hl(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const He = {
  number: di,
  bool: _g,
  bytes: Hl,
  hash: Ng,
  exists: Cg,
  output: Dg
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Gs = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Nt = (t, e) => t << 32 - e | t >>> e, Hg = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Hg)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ug(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function ao(t) {
  if (typeof t == "string" && (t = Ug(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Ul = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ke(t) {
  const e = (r) => t().update(ao(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
class Ol extends Ul {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, He.hash(e);
    const r = ao(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const s = this.blockLen, i = new Uint8Array(s);
    i.set(r.length > s ? e.create().update(r).digest() : r);
    for (let o = 0; o < i.length; o++)
      i[o] ^= 54;
    this.iHash.update(i), this.oHash = e.create();
    for (let o = 0; o < i.length; o++)
      i[o] ^= 106;
    this.oHash.update(i), i.fill(0);
  }
  update(e) {
    return He.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    He.exists(this), He.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: i, blockLen: o, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = i, e.blockLen = o, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const Tl = (t, e, n) => new Ol(t, e).update(n).digest();
Tl.create = (t, e) => new Ol(t, e);
function Og(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
let co = class extends Ul {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Gs(this.buffer);
  }
  update(e) {
    He.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = ao(e);
    const i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = Gs(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    He.exists(this), He.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, this.buffer.subarray(o).fill(0), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    Og(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = Gs(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = i, e.destroyed = o, s % n && e.buffer.set(r), e;
  }
};
const Tg = (t, e, n) => t & e ^ ~t & n, kg = (t, e, n) => t & e ^ t & n ^ e & n, Pg = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ce = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), le = new Uint32Array(64);
let kl = class extends co {
  constructor() {
    super(64, 32, 8, !1), this.A = ce[0] | 0, this.B = ce[1] | 0, this.C = ce[2] | 0, this.D = ce[3] | 0, this.E = ce[4] | 0, this.F = ce[5] | 0, this.G = ce[6] | 0, this.H = ce[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      le[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = le[l - 15], h = le[l - 2], x = Nt(b, 7) ^ Nt(b, 18) ^ b >>> 3, w = Nt(h, 17) ^ Nt(h, 19) ^ h >>> 10;
      le[l] = w + le[l - 7] + x + le[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = Nt(a, 6) ^ Nt(a, 11) ^ Nt(a, 25), h = u + b + Tg(a, c, f) + Pg[l] + le[l] | 0, w = (Nt(r, 2) ^ Nt(r, 13) ^ Nt(r, 22)) + kg(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    le.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, jg = class extends kl {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Pl = Ke(() => new kl());
Ke(() => new jg());
var us = {}, lo = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = Kn;
  t.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(o, a) {
    if (!o.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    o.length % 2 !== 0 && (o = `0${o}`), o = o.toLowerCase();
    let c = [], f = 0;
    for (let h = o.length - 1; h >= 0; h--)
      if (f < 4) {
        const x = n.indexOf(o[h]) >> f;
        let w = 0;
        h !== 0 && (w = n.indexOf(o[h - 1]));
        const I = 1 + f, C = w % (1 << I) << 5 - I, H = t.c32[x + C];
        f = I, c.unshift(H);
      } else
        f = 0;
    let u = 0;
    for (let h = 0; h < c.length && c[h] === "0"; h++)
      u++;
    c = c.slice(u);
    const l = new TextDecoder().decode((0, e.hexToBytes)(o)).match(/^\u0000*/), b = l ? l[0].length : 0;
    for (let h = 0; h < b; h++)
      c.unshift(t.c32[0]);
    if (a) {
      const h = a - c.length;
      for (let x = 0; x < h; x++)
        c.unshift(t.c32[0]);
    }
    return c.join("");
  }
  t.c32encode = r;
  function s(o) {
    return o.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  t.c32normalize = s;
  function i(o, a) {
    if (o = s(o), !o.match(`^[${t.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const c = o.match(`^${t.c32[0]}*`), f = c ? c[0].length : 0;
    let u = [], l = 0, b = 0;
    for (let w = o.length - 1; w >= 0; w--) {
      b === 4 && (u.unshift(n[l]), b = 0, l = 0);
      const C = (t.c32.indexOf(o[w]) << b) + l, H = n[C % 16];
      if (b += 1, l = C >> 4, l > 1 << b)
        throw new Error("Panic error in decoding.");
      u.unshift(H);
    }
    u.unshift(n[l]), u.length % 2 === 1 && u.unshift("0");
    let h = 0;
    for (let w = 0; w < u.length && u[w] === "0"; w++)
      h++;
    u = u.slice(h - h % 2);
    let x = u.join("");
    for (let w = 0; w < f; w++)
      x = `00${x}`;
    if (a) {
      const w = a * 2 - x.length;
      for (let I = 0; I < w; I += 2)
        x = `00${x}`;
    }
    return x;
  }
  t.c32decode = i;
})(lo);
var ke = {};
Object.defineProperty(ke, "__esModule", { value: !0 });
ke.c32checkDecode = ke.c32checkEncode = void 0;
const tc = cs, ec = Kn, Hn = lo;
function jl(t) {
  const e = (0, tc.sha256)((0, tc.sha256)((0, ec.hexToBytes)(t)));
  return (0, ec.bytesToHex)(e.slice(0, 4));
}
function Fg(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = jl(`${n}${e}`), s = (0, Hn.c32encode)(`${e}${r}`);
  return `${Hn.c32[t]}${s}`;
}
ke.c32checkEncode = Fg;
function zg(t) {
  t = (0, Hn.c32normalize)(t);
  const e = (0, Hn.c32decode)(t.slice(1)), n = t[0], r = Hn.c32.indexOf(n), s = e.slice(-8);
  let i = r.toString(16);
  if (i.length === 1 && (i = `0${i}`), jl(`${i}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
ke.c32checkDecode = zg;
var Fl = {}, gn = {};
Object.defineProperty(gn, "__esModule", { value: !0 });
gn.decode = gn.encode = void 0;
const zr = cs, nc = Kn, zl = X0, Rl = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Rg(t, e = "00") {
  const n = typeof t == "string" ? (0, nc.hexToBytes)(t) : t, r = typeof e == "string" ? (0, nc.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, zr.sha256)((0, zr.sha256)(new Uint8Array([...r, ...n])));
  return zl(Rl).encode([...r, ...n, ...s.slice(0, 4)]);
}
gn.encode = Rg;
function Gg(t) {
  const e = zl(Rl).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, zr.sha256)((0, zr.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((i, o) => {
    if (i !== s[o])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
gn.decode = Gg;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = ke, n = gn, r = Kn;
  t.versions = {
    mainnet: {
      p2pkh: 22,
      p2sh: 20
      // 'M'
    },
    testnet: {
      p2pkh: 26,
      p2sh: 21
      // 'N'
    }
  };
  const s = {};
  s[0] = t.versions.mainnet.p2pkh, s[5] = t.versions.mainnet.p2sh, s[111] = t.versions.testnet.p2pkh, s[196] = t.versions.testnet.p2sh;
  const i = {};
  i[t.versions.mainnet.p2pkh] = 0, i[t.versions.mainnet.p2sh] = 5, i[t.versions.testnet.p2pkh] = 111, i[t.versions.testnet.p2sh] = 196;
  function o(u, l) {
    if (!l.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, e.c32checkEncode)(u, l)}`;
  }
  t.c32address = o;
  function a(u) {
    if (u.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (u[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, e.c32checkDecode)(u.slice(1));
  }
  t.c32addressDecode = a;
  function c(u, l = -1) {
    const b = n.decode(u), h = (0, r.bytesToHex)(b.data), x = parseInt((0, r.bytesToHex)(b.prefix), 16);
    let w;
    return l < 0 ? (w = x, s[x] !== void 0 && (w = s[x])) : w = l, o(w, h);
  }
  t.b58ToC32 = c;
  function f(u, l = -1) {
    const b = a(u), h = b[0], x = b[1];
    let w;
    l < 0 ? (w = h, i[h] !== void 0 && (w = i[h])) : w = l;
    let I = w.toString(16);
    return I.length === 1 && (I = `0${I}`), n.encode(x, I);
  }
  t.c32ToB58 = f;
})(Fl);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = lo;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = ke;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Fl;
  Object.defineProperty(t, "c32address", { enumerable: !0, get: function() {
    return r.c32address;
  } }), Object.defineProperty(t, "c32addressDecode", { enumerable: !0, get: function() {
    return r.c32addressDecode;
  } }), Object.defineProperty(t, "c32ToB58", { enumerable: !0, get: function() {
    return r.c32ToB58;
  } }), Object.defineProperty(t, "b58ToC32", { enumerable: !0, get: function() {
    return r.b58ToC32;
  } }), Object.defineProperty(t, "versions", { enumerable: !0, get: function() {
    return r.versions;
  } });
})(us);
function Kg(t, e) {
  switch (e = Dl(e ?? Cl), t) {
    case qt.P2PKH:
      switch (e.transactionVersion) {
        case Wt.Mainnet:
          return Ot.MainnetSingleSig;
        case Wt.Testnet:
          return Ot.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case qt.P2SH:
    case qt.P2SHNonSequential:
    case qt.P2WPKH:
    case qt.P2WSH:
    case qt.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Wt.Mainnet:
          return Ot.MainnetMultiSig;
        case Wt.Testnet:
          return Ot.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const Vg = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Gl = Uint8Array.from({ length: 16 }, (t, e) => e), qg = Gl.map((t) => (9 * t + 5) % 16);
let fo = [Gl], uo = [qg];
for (let t = 0; t < 4; t++)
  for (let e of [fo, uo])
    e.push(e[t].map((n) => Vg[n]));
const Kl = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Wg = fo.map((t, e) => t.map((n) => Kl[e][n])), Yg = uo.map((t, e) => t.map((n) => Kl[e][n])), Zg = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Xg = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), hr = (t, e) => t << e | t >>> 32 - e;
function rc(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const dr = new Uint32Array(16);
let Qg = class extends co {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: i } = this;
    return [e, n, r, s, i];
  }
  set(e, n, r, s, i) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = i | 0;
  }
  process(e, n) {
    for (let h = 0; h < 16; h++, n += 4)
      dr[h] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, i = this.h1 | 0, o = i, a = this.h2 | 0, c = a, f = this.h3 | 0, u = f, l = this.h4 | 0, b = l;
    for (let h = 0; h < 5; h++) {
      const x = 4 - h, w = Zg[h], I = Xg[h], C = fo[h], H = uo[h], g = Wg[h], A = Yg[h];
      for (let y = 0; y < 16; y++) {
        const B = hr(r + rc(h, i, a, f) + dr[C[y]] + w, g[y]) + l | 0;
        r = l, l = f, f = hr(a, 10) | 0, a = i, i = B;
      }
      for (let y = 0; y < 16; y++) {
        const B = hr(s + rc(x, o, c, u) + dr[H[y]] + I, A[y]) + b | 0;
        s = b, b = u, u = hr(c, 10) | 0, c = o, o = B;
      }
    }
    this.set(this.h1 + a + u | 0, this.h2 + f + b | 0, this.h3 + l + s | 0, this.h4 + r + o | 0, this.h0 + i + c | 0);
  }
  roundClean() {
    dr.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Jg = Ke(() => new Qg()), gr = BigInt(2 ** 32 - 1), gi = BigInt(32);
function Vl(t, e = !1) {
  return e ? { h: Number(t & gr), l: Number(t >> gi & gr) } : { h: Number(t >> gi & gr) | 0, l: Number(t & gr) | 0 };
}
function tb(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: i, l: o } = Vl(t[s], e);
    [n[s], r[s]] = [i, o];
  }
  return [n, r];
}
const eb = (t, e) => BigInt(t >>> 0) << gi | BigInt(e >>> 0), nb = (t, e, n) => t >>> n, rb = (t, e, n) => t << 32 - n | e >>> n, sb = (t, e, n) => t >>> n | e << 32 - n, ib = (t, e, n) => t << 32 - n | e >>> n, ob = (t, e, n) => t << 64 - n | e >>> n - 32, ab = (t, e, n) => t >>> n - 32 | e << 64 - n, cb = (t, e) => e, lb = (t, e) => t, fb = (t, e, n) => t << n | e >>> 32 - n, ub = (t, e, n) => e << n | t >>> 32 - n, hb = (t, e, n) => e << n - 32 | t >>> 64 - n, db = (t, e, n) => t << n - 32 | e >>> 64 - n;
function gb(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const bb = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), pb = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, xb = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), wb = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, yb = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), mb = (t, e, n, r, s, i) => e + n + r + s + i + (t / 2 ** 32 | 0) | 0, F = {
  fromBig: Vl,
  split: tb,
  toBig: eb,
  shrSH: nb,
  shrSL: rb,
  rotrSH: sb,
  rotrSL: ib,
  rotrBH: ob,
  rotrBL: ab,
  rotr32H: cb,
  rotr32L: lb,
  rotlSH: fb,
  rotlSL: ub,
  rotlBH: hb,
  rotlBL: db,
  add: gb,
  add3L: bb,
  add3H: pb,
  add4L: xb,
  add4H: wb,
  add5H: mb,
  add5L: yb
}, [Sb, Ab] = F.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((t) => BigInt(t))), fe = new Uint32Array(80), ue = new Uint32Array(80);
let hs = class extends co {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: i, Cl: o, Dh: a, Dl: c, Eh: f, El: u, Fh: l, Fl: b, Gh: h, Gl: x, Hh: w, Hl: I } = this;
    return [e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = i | 0, this.Cl = o | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = u | 0, this.Fh = l | 0, this.Fl = b | 0, this.Gh = h | 0, this.Gl = x | 0, this.Hh = w | 0, this.Hl = I | 0;
  }
  process(e, n) {
    for (let g = 0; g < 16; g++, n += 4)
      fe[g] = e.getUint32(n), ue[g] = e.getUint32(n += 4);
    for (let g = 16; g < 80; g++) {
      const A = fe[g - 15] | 0, y = ue[g - 15] | 0, B = F.rotrSH(A, y, 1) ^ F.rotrSH(A, y, 8) ^ F.shrSH(A, y, 7), L = F.rotrSL(A, y, 1) ^ F.rotrSL(A, y, 8) ^ F.shrSL(A, y, 7), $ = fe[g - 2] | 0, _ = ue[g - 2] | 0, p = F.rotrSH($, _, 19) ^ F.rotrBH($, _, 61) ^ F.shrSH($, _, 6), E = F.rotrSL($, _, 19) ^ F.rotrBL($, _, 61) ^ F.shrSL($, _, 6), N = F.add4L(L, E, ue[g - 7], ue[g - 16]), D = F.add4H(N, B, p, fe[g - 7], fe[g - 16]);
      fe[g] = D | 0, ue[g] = N | 0;
    }
    let { Ah: r, Al: s, Bh: i, Bl: o, Ch: a, Cl: c, Dh: f, Dl: u, Eh: l, El: b, Fh: h, Fl: x, Gh: w, Gl: I, Hh: C, Hl: H } = this;
    for (let g = 0; g < 80; g++) {
      const A = F.rotrSH(l, b, 14) ^ F.rotrSH(l, b, 18) ^ F.rotrBH(l, b, 41), y = F.rotrSL(l, b, 14) ^ F.rotrSL(l, b, 18) ^ F.rotrBL(l, b, 41), B = l & h ^ ~l & w, L = b & x ^ ~b & I, $ = F.add5L(H, y, L, Ab[g], ue[g]), _ = F.add5H($, C, A, B, Sb[g], fe[g]), p = $ | 0, E = F.rotrSH(r, s, 28) ^ F.rotrBH(r, s, 34) ^ F.rotrBH(r, s, 39), N = F.rotrSL(r, s, 28) ^ F.rotrBL(r, s, 34) ^ F.rotrBL(r, s, 39), D = r & i ^ r & a ^ i & a, k = s & o ^ s & c ^ o & c;
      C = w | 0, H = I | 0, w = h | 0, I = x | 0, h = l | 0, x = b | 0, { h: l, l: b } = F.add(f | 0, u | 0, _ | 0, p | 0), f = a | 0, u = c | 0, a = i | 0, c = o | 0, i = r | 0, o = s | 0;
      const O = F.add3L(p, N, k);
      r = F.add3H(O, _, E, D), s = O | 0;
    }
    ({ h: r, l: s } = F.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: i, l: o } = F.add(this.Bh | 0, this.Bl | 0, i | 0, o | 0), { h: a, l: c } = F.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l: u } = F.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0), { h: l, l: b } = F.add(this.Eh | 0, this.El | 0, l | 0, b | 0), { h, l: x } = F.add(this.Fh | 0, this.Fl | 0, h | 0, x | 0), { h: w, l: I } = F.add(this.Gh | 0, this.Gl | 0, w | 0, I | 0), { h: C, l: H } = F.add(this.Hh | 0, this.Hl | 0, C | 0, H | 0), this.set(r, s, i, o, a, c, f, u, l, b, h, x, w, I, C, H);
  }
  roundClean() {
    fe.fill(0), ue.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Eb = class extends hs {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Ib = class extends hs {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, vb = class extends hs {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ke(() => new hs());
Ke(() => new Eb());
Ke(() => new Ib());
Ke(() => new vb());
var Rr = { exports: {} };
Rr.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, i = "[object Arguments]", o = "[object Array]", a = "[object Boolean]", c = "[object Date]", f = "[object Error]", u = "[object Function]", l = "[object GeneratorFunction]", b = "[object Map]", h = "[object Number]", x = "[object Object]", w = "[object Promise]", I = "[object RegExp]", C = "[object Set]", H = "[object String]", g = "[object Symbol]", A = "[object WeakMap]", y = "[object ArrayBuffer]", B = "[object DataView]", L = "[object Float32Array]", $ = "[object Float64Array]", _ = "[object Int8Array]", p = "[object Int16Array]", E = "[object Int32Array]", N = "[object Uint8Array]", D = "[object Uint8ClampedArray]", k = "[object Uint16Array]", O = "[object Uint32Array]", rt = /[\\^$.*+?()[\]{}|]/g, Bt = /\w*$/, Rt = /^\[object .+?Constructor\]$/, m = /^(?:0|[1-9]\d*)$/, M = {};
  M[i] = M[o] = M[y] = M[B] = M[a] = M[c] = M[L] = M[$] = M[_] = M[p] = M[E] = M[b] = M[h] = M[x] = M[I] = M[C] = M[H] = M[g] = M[N] = M[D] = M[k] = M[O] = !0, M[f] = M[u] = M[A] = !1;
  var Y = typeof ft == "object" && ft && ft.Object === Object && ft, Z = typeof self == "object" && self && self.Object === Object && self, K = Y || Z || Function("return this")(), tt = e && !e.nodeType && e, vn = tt && !0 && t && !t.nodeType && t, Yn = vn && vn.exports === tt;
  function Es(d, S) {
    return d.set(S[0], S[1]), d;
  }
  function xu(d, S) {
    return d.add(S), d;
  }
  function wu(d, S) {
    for (var v = -1, T = d ? d.length : 0; ++v < T && S(d[v], v, d) !== !1; )
      ;
    return d;
  }
  function yu(d, S) {
    for (var v = -1, T = S.length, ot = d.length; ++v < T; )
      d[ot + v] = S[v];
    return d;
  }
  function Ro(d, S, v, T) {
    for (var ot = -1, ut = d ? d.length : 0; ++ot < ut; )
      v = S(v, d[ot], ot, d);
    return v;
  }
  function mu(d, S) {
    for (var v = -1, T = Array(d); ++v < d; )
      T[v] = S(v);
    return T;
  }
  function Su(d, S) {
    return d == null ? void 0 : d[S];
  }
  function Go(d) {
    var S = !1;
    if (d != null && typeof d.toString != "function")
      try {
        S = !!(d + "");
      } catch {
      }
    return S;
  }
  function Ko(d) {
    var S = -1, v = Array(d.size);
    return d.forEach(function(T, ot) {
      v[++S] = [ot, T];
    }), v;
  }
  function Is(d, S) {
    return function(v) {
      return d(S(v));
    };
  }
  function Vo(d) {
    var S = -1, v = Array(d.size);
    return d.forEach(function(T) {
      v[++S] = T;
    }), v;
  }
  var Au = Array.prototype, Eu = Function.prototype, Zn = Object.prototype, vs = K["__core-js_shared__"], qo = function() {
    var d = /[^.]+$/.exec(vs && vs.keys && vs.keys.IE_PROTO || "");
    return d ? "Symbol(src)_1." + d : "";
  }(), Wo = Eu.toString, te = Zn.hasOwnProperty, Xn = Zn.toString, Iu = RegExp(
    "^" + Wo.call(te).replace(rt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Yo = Yn ? K.Buffer : void 0, Zo = K.Symbol, Xo = K.Uint8Array, vu = Is(Object.getPrototypeOf, Object), Lu = Object.create, $u = Zn.propertyIsEnumerable, Mu = Au.splice, Qo = Object.getOwnPropertySymbols, Bu = Yo ? Yo.isBuffer : void 0, _u = Is(Object.keys, Object), Ls = Xe(K, "DataView"), Ln = Xe(K, "Map"), $s = Xe(K, "Promise"), Ms = Xe(K, "Set"), Bs = Xe(K, "WeakMap"), $n = Xe(Object, "create"), Nu = Ce(Ls), Cu = Ce(Ln), Du = Ce($s), Hu = Ce(Ms), Uu = Ce(Bs), Jo = Zo ? Zo.prototype : void 0, ta = Jo ? Jo.valueOf : void 0;
  function _e(d) {
    var S = -1, v = d ? d.length : 0;
    for (this.clear(); ++S < v; ) {
      var T = d[S];
      this.set(T[0], T[1]);
    }
  }
  function Ou() {
    this.__data__ = $n ? $n(null) : {};
  }
  function Tu(d) {
    return this.has(d) && delete this.__data__[d];
  }
  function ku(d) {
    var S = this.__data__;
    if ($n) {
      var v = S[d];
      return v === r ? void 0 : v;
    }
    return te.call(S, d) ? S[d] : void 0;
  }
  function Pu(d) {
    var S = this.__data__;
    return $n ? S[d] !== void 0 : te.call(S, d);
  }
  function ju(d, S) {
    var v = this.__data__;
    return v[d] = $n && S === void 0 ? r : S, this;
  }
  _e.prototype.clear = Ou, _e.prototype.delete = Tu, _e.prototype.get = ku, _e.prototype.has = Pu, _e.prototype.set = ju;
  function Gt(d) {
    var S = -1, v = d ? d.length : 0;
    for (this.clear(); ++S < v; ) {
      var T = d[S];
      this.set(T[0], T[1]);
    }
  }
  function Fu() {
    this.__data__ = [];
  }
  function zu(d) {
    var S = this.__data__, v = Qn(S, d);
    if (v < 0)
      return !1;
    var T = S.length - 1;
    return v == T ? S.pop() : Mu.call(S, v, 1), !0;
  }
  function Ru(d) {
    var S = this.__data__, v = Qn(S, d);
    return v < 0 ? void 0 : S[v][1];
  }
  function Gu(d) {
    return Qn(this.__data__, d) > -1;
  }
  function Ku(d, S) {
    var v = this.__data__, T = Qn(v, d);
    return T < 0 ? v.push([d, S]) : v[T][1] = S, this;
  }
  Gt.prototype.clear = Fu, Gt.prototype.delete = zu, Gt.prototype.get = Ru, Gt.prototype.has = Gu, Gt.prototype.set = Ku;
  function Ye(d) {
    var S = -1, v = d ? d.length : 0;
    for (this.clear(); ++S < v; ) {
      var T = d[S];
      this.set(T[0], T[1]);
    }
  }
  function Vu() {
    this.__data__ = {
      hash: new _e(),
      map: new (Ln || Gt)(),
      string: new _e()
    };
  }
  function qu(d) {
    return Jn(this, d).delete(d);
  }
  function Wu(d) {
    return Jn(this, d).get(d);
  }
  function Yu(d) {
    return Jn(this, d).has(d);
  }
  function Zu(d, S) {
    return Jn(this, d).set(d, S), this;
  }
  Ye.prototype.clear = Vu, Ye.prototype.delete = qu, Ye.prototype.get = Wu, Ye.prototype.has = Yu, Ye.prototype.set = Zu;
  function Ze(d) {
    this.__data__ = new Gt(d);
  }
  function Xu() {
    this.__data__ = new Gt();
  }
  function Qu(d) {
    return this.__data__.delete(d);
  }
  function Ju(d) {
    return this.__data__.get(d);
  }
  function th(d) {
    return this.__data__.has(d);
  }
  function eh(d, S) {
    var v = this.__data__;
    if (v instanceof Gt) {
      var T = v.__data__;
      if (!Ln || T.length < n - 1)
        return T.push([d, S]), this;
      v = this.__data__ = new Ye(T);
    }
    return v.set(d, S), this;
  }
  Ze.prototype.clear = Xu, Ze.prototype.delete = Qu, Ze.prototype.get = Ju, Ze.prototype.has = th, Ze.prototype.set = eh;
  function nh(d, S) {
    var v = Cs(d) || Lh(d) ? mu(d.length, String) : [], T = v.length, ot = !!T;
    for (var ut in d)
      te.call(d, ut) && !(ot && (ut == "length" || Ah(ut, T))) && v.push(ut);
    return v;
  }
  function ea(d, S, v) {
    var T = d[S];
    (!(te.call(d, S) && ia(T, v)) || v === void 0 && !(S in d)) && (d[S] = v);
  }
  function Qn(d, S) {
    for (var v = d.length; v--; )
      if (ia(d[v][0], S))
        return v;
    return -1;
  }
  function rh(d, S) {
    return d && na(S, Ds(S), d);
  }
  function _s(d, S, v, T, ot, ut, Kt) {
    var ht;
    if (T && (ht = ut ? T(d, ot, ut, Kt) : T(d)), ht !== void 0)
      return ht;
    if (!tr(d))
      return d;
    var ca = Cs(d);
    if (ca) {
      if (ht = yh(d), !S)
        return ph(d, ht);
    } else {
      var Qe = Ne(d), la = Qe == u || Qe == l;
      if (Mh(d))
        return lh(d, S);
      if (Qe == x || Qe == i || la && !ut) {
        if (Go(d))
          return ut ? d : {};
        if (ht = mh(la ? {} : d), !S)
          return xh(d, rh(ht, d));
      } else {
        if (!M[Qe])
          return ut ? d : {};
        ht = Sh(d, Qe, _s, S);
      }
    }
    Kt || (Kt = new Ze());
    var fa = Kt.get(d);
    if (fa)
      return fa;
    if (Kt.set(d, ht), !ca)
      var ua = v ? wh(d) : Ds(d);
    return wu(ua || d, function(Hs, er) {
      ua && (er = Hs, Hs = d[er]), ea(ht, er, _s(Hs, S, v, T, er, d, Kt));
    }), ht;
  }
  function sh(d) {
    return tr(d) ? Lu(d) : {};
  }
  function ih(d, S, v) {
    var T = S(d);
    return Cs(d) ? T : yu(T, v(d));
  }
  function oh(d) {
    return Xn.call(d);
  }
  function ah(d) {
    if (!tr(d) || Ih(d))
      return !1;
    var S = aa(d) || Go(d) ? Iu : Rt;
    return S.test(Ce(d));
  }
  function ch(d) {
    if (!sa(d))
      return _u(d);
    var S = [];
    for (var v in Object(d))
      te.call(d, v) && v != "constructor" && S.push(v);
    return S;
  }
  function lh(d, S) {
    if (S)
      return d.slice();
    var v = new d.constructor(d.length);
    return d.copy(v), v;
  }
  function Ns(d) {
    var S = new d.constructor(d.byteLength);
    return new Xo(S).set(new Xo(d)), S;
  }
  function fh(d, S) {
    var v = S ? Ns(d.buffer) : d.buffer;
    return new d.constructor(v, d.byteOffset, d.byteLength);
  }
  function uh(d, S, v) {
    var T = S ? v(Ko(d), !0) : Ko(d);
    return Ro(T, Es, new d.constructor());
  }
  function hh(d) {
    var S = new d.constructor(d.source, Bt.exec(d));
    return S.lastIndex = d.lastIndex, S;
  }
  function dh(d, S, v) {
    var T = S ? v(Vo(d), !0) : Vo(d);
    return Ro(T, xu, new d.constructor());
  }
  function gh(d) {
    return ta ? Object(ta.call(d)) : {};
  }
  function bh(d, S) {
    var v = S ? Ns(d.buffer) : d.buffer;
    return new d.constructor(v, d.byteOffset, d.length);
  }
  function ph(d, S) {
    var v = -1, T = d.length;
    for (S || (S = Array(T)); ++v < T; )
      S[v] = d[v];
    return S;
  }
  function na(d, S, v, T) {
    v || (v = {});
    for (var ot = -1, ut = S.length; ++ot < ut; ) {
      var Kt = S[ot], ht = void 0;
      ea(v, Kt, ht === void 0 ? d[Kt] : ht);
    }
    return v;
  }
  function xh(d, S) {
    return na(d, ra(d), S);
  }
  function wh(d) {
    return ih(d, Ds, ra);
  }
  function Jn(d, S) {
    var v = d.__data__;
    return Eh(S) ? v[typeof S == "string" ? "string" : "hash"] : v.map;
  }
  function Xe(d, S) {
    var v = Su(d, S);
    return ah(v) ? v : void 0;
  }
  var ra = Qo ? Is(Qo, Object) : Nh, Ne = oh;
  (Ls && Ne(new Ls(new ArrayBuffer(1))) != B || Ln && Ne(new Ln()) != b || $s && Ne($s.resolve()) != w || Ms && Ne(new Ms()) != C || Bs && Ne(new Bs()) != A) && (Ne = function(d) {
    var S = Xn.call(d), v = S == x ? d.constructor : void 0, T = v ? Ce(v) : void 0;
    if (T)
      switch (T) {
        case Nu:
          return B;
        case Cu:
          return b;
        case Du:
          return w;
        case Hu:
          return C;
        case Uu:
          return A;
      }
    return S;
  });
  function yh(d) {
    var S = d.length, v = d.constructor(S);
    return S && typeof d[0] == "string" && te.call(d, "index") && (v.index = d.index, v.input = d.input), v;
  }
  function mh(d) {
    return typeof d.constructor == "function" && !sa(d) ? sh(vu(d)) : {};
  }
  function Sh(d, S, v, T) {
    var ot = d.constructor;
    switch (S) {
      case y:
        return Ns(d);
      case a:
      case c:
        return new ot(+d);
      case B:
        return fh(d, T);
      case L:
      case $:
      case _:
      case p:
      case E:
      case N:
      case D:
      case k:
      case O:
        return bh(d, T);
      case b:
        return uh(d, T, v);
      case h:
      case H:
        return new ot(d);
      case I:
        return hh(d);
      case C:
        return dh(d, T, v);
      case g:
        return gh(d);
    }
  }
  function Ah(d, S) {
    return S = S ?? s, !!S && (typeof d == "number" || m.test(d)) && d > -1 && d % 1 == 0 && d < S;
  }
  function Eh(d) {
    var S = typeof d;
    return S == "string" || S == "number" || S == "symbol" || S == "boolean" ? d !== "__proto__" : d === null;
  }
  function Ih(d) {
    return !!qo && qo in d;
  }
  function sa(d) {
    var S = d && d.constructor, v = typeof S == "function" && S.prototype || Zn;
    return d === v;
  }
  function Ce(d) {
    if (d != null) {
      try {
        return Wo.call(d);
      } catch {
      }
      try {
        return d + "";
      } catch {
      }
    }
    return "";
  }
  function vh(d) {
    return _s(d, !0, !0);
  }
  function ia(d, S) {
    return d === S || d !== d && S !== S;
  }
  function Lh(d) {
    return $h(d) && te.call(d, "callee") && (!$u.call(d, "callee") || Xn.call(d) == i);
  }
  var Cs = Array.isArray;
  function oa(d) {
    return d != null && Bh(d.length) && !aa(d);
  }
  function $h(d) {
    return _h(d) && oa(d);
  }
  var Mh = Bu || Ch;
  function aa(d) {
    var S = tr(d) ? Xn.call(d) : "";
    return S == u || S == l;
  }
  function Bh(d) {
    return typeof d == "number" && d > -1 && d % 1 == 0 && d <= s;
  }
  function tr(d) {
    var S = typeof d;
    return !!d && (S == "object" || S == "function");
  }
  function _h(d) {
    return !!d && typeof d == "object";
  }
  function Ds(d) {
    return oa(d) ? nh(d) : ch(d);
  }
  function Nh() {
    return [];
  }
  function Ch() {
    return !1;
  }
  t.exports = vh;
})(Rr, Rr.exports);
Rr.exports;
var bi;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(bi || (bi = {}));
function Lb(t, e) {
  return { type: bi.Address, version: t, hash160: e };
}
function $b(t) {
  return us.c32address(t.version, t.hash160);
}
const Mb = (t) => Jg(Pl(t)), Bb = (t) => mt(Mb(t));
et.hmacSha256Sync = (t, ...e) => {
  const n = Tl.create(Pl, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function _b(t, e = "mainnet") {
  e = Dl(e), t = typeof t == "string" ? pt(t) : t;
  const n = Kg(qt.P2PKH, e), r = Lb(n, Bb(t));
  return $b(r);
}
function Nb(t, e) {
  const n = ct.decodeToken(t), r = n.payload;
  if (typeof r == "string")
    throw new Error("Unexpected token payload type of string");
  if (r.hasOwnProperty("subject") && r.subject) {
    if (!r.subject.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have a subject public key");
  } else
    throw new Error("Token doesn't have a subject");
  if (r.hasOwnProperty("issuer") && r.issuer) {
    if (!r.issuer.hasOwnProperty("publicKey"))
      throw new Error("Token doesn't have an issuer public key");
  } else
    throw new Error("Token doesn't have an issuer");
  if (!r.hasOwnProperty("claim"))
    throw new Error("Token doesn't have a claim");
  const s = r.issuer.publicKey, i = _b(s);
  if (e !== s) {
    if (e !== i) throw new Error("Token issuer public key does not match the verifying value");
  }
  const o = new ct.TokenVerifier(n.header.alg, s);
  if (!o)
    throw new Error("Invalid token verifier");
  if (!o.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function Cb(t, e = null) {
  let n;
  e ? n = Nb(t, e) : n = ct.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const sc = "_blockstackDidCheckEchoReply", Db = "echoReply", Hb = "authContinuation";
function Ub(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, i] = r.split("=");
    return n[s] = i ? decodeURIComponent(i.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function Ob() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[sc];
  if (typeof e == "boolean")
    return e;
  const n = Ub(t.location.search), r = n[Db];
  if (r) {
    t[sc] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const i = n[Hb];
      t.location.href = i;
    }, 10), !0;
  }
  return !1;
}
class Tn {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new ts();
    else
      throw new rd("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new Pa(e.sessionOptions) : this.store = new Pa() : e ? this.store = new ka(e.sessionOptions) : this.store = new ka();
  }
  makeAuthRequestToken(e, n, r, s, i, o = id().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new ri("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, i = i || c.appDomain, Ag(e, n, r, s, i, o, a);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = Sg();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = Ki("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (Ob())
        return nn.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      nn.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = Id()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new nr("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const i = ct.decodeToken(e).payload;
    if (typeof i == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await $g(e))
      throw new nr("Invalid authentication response.");
    let a = i.private_key, c = i.core_token;
    if (Ps(i.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (i.private_key !== void 0 && i.private_key !== null)
          try {
            a = await Oa(s, i.private_key);
          } catch {
            if (nn.warn("Failed decryption of appPrivateKey, will try to use as given"), !et.isValidPrivateKey(i.private_key))
              throw new nr("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await Oa(s, c);
          } catch {
            nn.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new nr("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let f = yd, u;
    Ps(i.version, "1.2.0") && i.hubUrl !== null && i.hubUrl !== void 0 && (f = i.hubUrl), Ps(i.version, "1.3.0") && i.associationToken !== null && i.associationToken !== void 0 && (u = i.associationToken);
    const l = {
      profile: i.profile,
      email: i.email,
      decentralizedID: i.iss,
      identityAddress: _l(i.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: e,
      hubUrl: f,
      appPrivateKeyFromWalletSalt: i.appPrivateKeyFromWalletSalt,
      coreNode: i.blockstackAPIUrl,
      gaiaAssociationToken: u
    }, b = i.profile_url;
    if (!l.profile && b) {
      const h = await n(b);
      if (!h.ok)
        l.profile = Object.assign({}, td);
      else {
        const x = await h.text(), w = JSON.parse(x);
        l.profile = Cb(w[0].token);
      }
    } else
      l.profile = i.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new ri("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), g2(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), b2(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
Tn.prototype.makeAuthRequest = Tn.prototype.makeAuthRequestToken;
const Tb = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], kb = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = Tb(), n = t.filter((r) => e.find((i) => i.id === r.id) ? !1 : !!ds(r.id));
  return e.concat(n);
}, ds = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), ho = "STX_PROVIDER", Pt = () => typeof window > "u" ? null : window.localStorage.getItem(ho), ql = (t) => {
  typeof window < "u" && window.localStorage.setItem(ho, t);
}, Wl = () => {
  typeof window < "u" && window.localStorage.removeItem(ho);
};
(function() {
  (function(t) {
    (function(e) {
      var n = typeof globalThis < "u" && globalThis || typeof t < "u" && t || // eslint-disable-next-line no-undef
      typeof ft < "u" && ft || {}, r = {
        searchParams: "URLSearchParams" in n,
        iterable: "Symbol" in n && "iterator" in Symbol,
        blob: "FileReader" in n && "Blob" in n && function() {
          try {
            return new Blob(), !0;
          } catch {
            return !1;
          }
        }(),
        formData: "FormData" in n,
        arrayBuffer: "ArrayBuffer" in n
      };
      function s(p) {
        return p && DataView.prototype.isPrototypeOf(p);
      }
      if (r.arrayBuffer)
        var i = [
          "[object Int8Array]",
          "[object Uint8Array]",
          "[object Uint8ClampedArray]",
          "[object Int16Array]",
          "[object Uint16Array]",
          "[object Int32Array]",
          "[object Uint32Array]",
          "[object Float32Array]",
          "[object Float64Array]"
        ], o = ArrayBuffer.isView || function(p) {
          return p && i.indexOf(Object.prototype.toString.call(p)) > -1;
        };
      function a(p) {
        if (typeof p != "string" && (p = String(p)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(p) || p === "")
          throw new TypeError('Invalid character in header field name: "' + p + '"');
        return p.toLowerCase();
      }
      function c(p) {
        return typeof p != "string" && (p = String(p)), p;
      }
      function f(p) {
        var E = {
          next: function() {
            var N = p.shift();
            return { done: N === void 0, value: N };
          }
        };
        return r.iterable && (E[Symbol.iterator] = function() {
          return E;
        }), E;
      }
      function u(p) {
        this.map = {}, p instanceof u ? p.forEach(function(E, N) {
          this.append(N, E);
        }, this) : Array.isArray(p) ? p.forEach(function(E) {
          if (E.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + E.length);
          this.append(E[0], E[1]);
        }, this) : p && Object.getOwnPropertyNames(p).forEach(function(E) {
          this.append(E, p[E]);
        }, this);
      }
      u.prototype.append = function(p, E) {
        p = a(p), E = c(E);
        var N = this.map[p];
        this.map[p] = N ? N + ", " + E : E;
      }, u.prototype.delete = function(p) {
        delete this.map[a(p)];
      }, u.prototype.get = function(p) {
        return p = a(p), this.has(p) ? this.map[p] : null;
      }, u.prototype.has = function(p) {
        return this.map.hasOwnProperty(a(p));
      }, u.prototype.set = function(p, E) {
        this.map[a(p)] = c(E);
      }, u.prototype.forEach = function(p, E) {
        for (var N in this.map)
          this.map.hasOwnProperty(N) && p.call(E, this.map[N], N, this);
      }, u.prototype.keys = function() {
        var p = [];
        return this.forEach(function(E, N) {
          p.push(N);
        }), f(p);
      }, u.prototype.values = function() {
        var p = [];
        return this.forEach(function(E) {
          p.push(E);
        }), f(p);
      }, u.prototype.entries = function() {
        var p = [];
        return this.forEach(function(E, N) {
          p.push([N, E]);
        }), f(p);
      }, r.iterable && (u.prototype[Symbol.iterator] = u.prototype.entries);
      function l(p) {
        if (!p._noBody) {
          if (p.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          p.bodyUsed = !0;
        }
      }
      function b(p) {
        return new Promise(function(E, N) {
          p.onload = function() {
            E(p.result);
          }, p.onerror = function() {
            N(p.error);
          };
        });
      }
      function h(p) {
        var E = new FileReader(), N = b(E);
        return E.readAsArrayBuffer(p), N;
      }
      function x(p) {
        var E = new FileReader(), N = b(E), D = /charset=([A-Za-z0-9_-]+)/.exec(p.type), k = D ? D[1] : "utf-8";
        return E.readAsText(p, k), N;
      }
      function w(p) {
        for (var E = new Uint8Array(p), N = new Array(E.length), D = 0; D < E.length; D++)
          N[D] = String.fromCharCode(E[D]);
        return N.join("");
      }
      function I(p) {
        if (p.slice)
          return p.slice(0);
        var E = new Uint8Array(p.byteLength);
        return E.set(new Uint8Array(p)), E.buffer;
      }
      function C() {
        return this.bodyUsed = !1, this._initBody = function(p) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = p, p ? typeof p == "string" ? this._bodyText = p : r.blob && Blob.prototype.isPrototypeOf(p) ? this._bodyBlob = p : r.formData && FormData.prototype.isPrototypeOf(p) ? this._bodyFormData = p : r.searchParams && URLSearchParams.prototype.isPrototypeOf(p) ? this._bodyText = p.toString() : r.arrayBuffer && r.blob && s(p) ? (this._bodyArrayBuffer = I(p.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(p) || o(p)) ? this._bodyArrayBuffer = I(p) : this._bodyText = p = Object.prototype.toString.call(p) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof p == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(p) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var p = l(this);
          if (p)
            return p;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var p = l(this);
            return p || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(h);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var p = l(this);
          if (p)
            return p;
          if (this._bodyBlob)
            return x(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(w(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(y);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var H = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function g(p) {
        var E = p.toUpperCase();
        return H.indexOf(E) > -1 ? E : p;
      }
      function A(p, E) {
        if (!(this instanceof A))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        E = E || {};
        var N = E.body;
        if (p instanceof A) {
          if (p.bodyUsed)
            throw new TypeError("Already read");
          this.url = p.url, this.credentials = p.credentials, E.headers || (this.headers = new u(p.headers)), this.method = p.method, this.mode = p.mode, this.signal = p.signal, !N && p._bodyInit != null && (N = p._bodyInit, p.bodyUsed = !0);
        } else
          this.url = String(p);
        if (this.credentials = E.credentials || this.credentials || "same-origin", (E.headers || !this.headers) && (this.headers = new u(E.headers)), this.method = g(E.method || this.method || "GET"), this.mode = E.mode || this.mode || null, this.signal = E.signal || this.signal || function() {
          if ("AbortController" in n) {
            var O = new AbortController();
            return O.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && N)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(N), (this.method === "GET" || this.method === "HEAD") && (E.cache === "no-store" || E.cache === "no-cache")) {
          var D = /([?&])_=[^&]*/;
          if (D.test(this.url))
            this.url = this.url.replace(D, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var k = /\?/;
            this.url += (k.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      A.prototype.clone = function() {
        return new A(this, { body: this._bodyInit });
      };
      function y(p) {
        var E = new FormData();
        return p.trim().split("&").forEach(function(N) {
          if (N) {
            var D = N.split("="), k = D.shift().replace(/\+/g, " "), O = D.join("=").replace(/\+/g, " ");
            E.append(decodeURIComponent(k), decodeURIComponent(O));
          }
        }), E;
      }
      function B(p) {
        var E = new u(), N = p.replace(/\r?\n[\t ]+/g, " ");
        return N.split("\r").map(function(D) {
          return D.indexOf(`
`) === 0 ? D.substr(1, D.length) : D;
        }).forEach(function(D) {
          var k = D.split(":"), O = k.shift().trim();
          if (O) {
            var rt = k.join(":").trim();
            try {
              E.append(O, rt);
            } catch (Bt) {
              console.warn("Response " + Bt.message);
            }
          }
        }), E;
      }
      C.call(A.prototype);
      function L(p, E) {
        if (!(this instanceof L))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (E || (E = {}), this.type = "default", this.status = E.status === void 0 ? 200 : E.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = E.statusText === void 0 ? "" : "" + E.statusText, this.headers = new u(E.headers), this.url = E.url || "", this._initBody(p);
      }
      C.call(L.prototype), L.prototype.clone = function() {
        return new L(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new u(this.headers),
          url: this.url
        });
      }, L.error = function() {
        var p = new L(null, { status: 200, statusText: "" });
        return p.ok = !1, p.status = 0, p.type = "error", p;
      };
      var $ = [301, 302, 303, 307, 308];
      L.redirect = function(p, E) {
        if ($.indexOf(E) === -1)
          throw new RangeError("Invalid status code");
        return new L(null, { status: E, headers: { location: p } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(E, N) {
          this.message = E, this.name = N;
          var D = Error(E);
          this.stack = D.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function _(p, E) {
        return new Promise(function(N, D) {
          var k = new A(p, E);
          if (k.signal && k.signal.aborted)
            return D(new e.DOMException("Aborted", "AbortError"));
          var O = new XMLHttpRequest();
          function rt() {
            O.abort();
          }
          O.onload = function() {
            var m = {
              statusText: O.statusText,
              headers: B(O.getAllResponseHeaders() || "")
            };
            k.url.indexOf("file://") === 0 && (O.status < 200 || O.status > 599) ? m.status = 200 : m.status = O.status, m.url = "responseURL" in O ? O.responseURL : m.headers.get("X-Request-URL");
            var M = "response" in O ? O.response : O.responseText;
            setTimeout(function() {
              N(new L(M, m));
            }, 0);
          }, O.onerror = function() {
            setTimeout(function() {
              D(new TypeError("Network request failed"));
            }, 0);
          }, O.ontimeout = function() {
            setTimeout(function() {
              D(new TypeError("Network request timed out"));
            }, 0);
          }, O.onabort = function() {
            setTimeout(function() {
              D(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Bt(m) {
            try {
              return m === "" && n.location.href ? n.location.href : m;
            } catch {
              return m;
            }
          }
          if (O.open(k.method, Bt(k.url), !0), k.credentials === "include" ? O.withCredentials = !0 : k.credentials === "omit" && (O.withCredentials = !1), "responseType" in O && (r.blob ? O.responseType = "blob" : r.arrayBuffer && (O.responseType = "arraybuffer")), E && typeof E.headers == "object" && !(E.headers instanceof u || n.Headers && E.headers instanceof n.Headers)) {
            var Rt = [];
            Object.getOwnPropertyNames(E.headers).forEach(function(m) {
              Rt.push(a(m)), O.setRequestHeader(m, c(E.headers[m]));
            }), k.headers.forEach(function(m, M) {
              Rt.indexOf(M) === -1 && O.setRequestHeader(M, m);
            });
          } else
            k.headers.forEach(function(m, M) {
              O.setRequestHeader(M, m);
            });
          k.signal && (k.signal.addEventListener("abort", rt), O.onreadystatechange = function() {
            O.readyState === 4 && k.signal.removeEventListener("abort", rt);
          }), O.send(typeof k._bodyInit > "u" ? null : k._bodyInit);
        });
      }
      return _.polyfill = !0, n.fetch || (n.fetch = _, n.Headers = u, n.Request = A, n.Response = L), e.Headers = u, e.Request = A, e.Response = L, e.fetch = _, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : ft);
})();
const Pb = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function jb(t, e) {
  const n = {};
  return Object.assign(n, Pb, e), await fetch(t, n);
}
function Fb(t) {
  let e = jb, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function zb(...t) {
  const { fetchLib: e, middlewares: n } = Fb(t);
  return async (s, i) => {
    let o = { url: s, init: i ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (o = await Promise.resolve(c.pre({
        fetch: e,
        ...o
      })) ?? o);
    let a = await e(o.url, o.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: e,
        url: o.url,
        init: o.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var bn;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(bn || (bn = {}));
var Pe;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Pe || (Pe = {}));
var ic;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ic || (ic = {}));
const Rb = "https://api.mainnet.hiro.so", Gb = "https://api.testnet.hiro.so", Kb = "http://localhost:3999", Vb = ["mainnet", "testnet", "devnet", "mocknet"];
class je {
  constructor(e) {
    this.version = Pe.Mainnet, this.chainId = bn.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Pe.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? zb();
  }
  getNameInfo(e) {
    const n = `${this.bnsLookupUrl}/v1/names/${e}`;
    return this.fetchFn(n).then((r) => {
      if (r.status === 404)
        throw new Error("Name not found");
      if (r.status !== 200)
        throw new Error(`Bad response status: ${r.status}`);
      return r.json();
    }).then((r) => r.address ? Object.assign({}, r, { address: r.address }) : r);
  }
}
je.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new pi();
    case "testnet":
      return new xi();
    case "devnet":
      return new qb();
    case "mocknet":
      return new Yl();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${Vb.join(", ")}`);
  }
};
je.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : je.fromName(t);
class pi extends je {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? Rb,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pe.Mainnet, this.chainId = bn.Mainnet;
  }
}
class xi extends je {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? Gb,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pe.Testnet, this.chainId = bn.Testnet;
  }
}
class Yl extends je {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? Kb,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Pe.Testnet, this.chainId = bn.Testnet;
  }
}
const qb = Yl;
var wi;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(wi || (wi = {}));
var oc;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(oc || (oc = {}));
wi.Mainnet;
var Gr;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Gr || (Gr = {}));
var ac;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ac || (ac = {}));
Gr.Mainnet;
const Wb = 128, Yb = 128, Zl = 16;
var cc;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(cc || (cc = {}));
var lc;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(lc || (lc = {}));
var It;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(It || (It = {}));
const Ks = ["onChainOnly", "offChainOnly", "any"];
Ks[0] + "", It.OnChainOnly, Ks[1] + "", It.OffChainOnly, Ks[2] + "", It.Any, It.OnChainOnly + "", It.OnChainOnly, It.OffChainOnly + "", It.OffChainOnly, It.Any + "", It.Any;
var fc;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(fc || (fc = {}));
var uc;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(uc || (uc = {}));
var hc;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(hc || (hc = {}));
var dc;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(dc || (dc = {}));
var gc;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(gc || (gc = {}));
var bc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(bc || (bc = {}));
var pc;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(pc || (pc = {}));
var xc;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(xc || (xc = {}));
var wc;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(wc || (wc = {}));
var yc;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(yc || (yc = {}));
var mc;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(mc || (mc = {}));
var Sc;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Sc || (Sc = {}));
var Ac;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(Ac || (Ac = {}));
let Zb = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Xb = class extends Zb {
  constructor(e) {
    super(e);
  }
};
function yi(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Qb(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Xl(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Jb(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  yi(t.outputLen), yi(t.blockLen);
}
function tp(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function ep(t, e) {
  Xl(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Vs = {
  number: yi,
  bool: Qb,
  bytes: Xl,
  hash: Jb,
  exists: tp,
  output: ep
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const qs = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Ct = (t, e) => t << 32 - e | t >>> e, np = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!np)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function rp(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Ql(t) {
  if (typeof t == "string" && (t = rp(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let sp = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ve(t) {
  const e = (r) => t().update(Ql(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function ip(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
let go = class extends sp {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = qs(this.buffer);
  }
  update(e) {
    Vs.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Ql(e);
    const i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = qs(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Vs.exists(this), Vs.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, this.buffer.subarray(o).fill(0), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    ip(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = qs(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = i, e.destroyed = o, s % n && e.buffer.set(r), e;
  }
};
const op = (t, e, n) => t & e ^ ~t & n, ap = (t, e, n) => t & e ^ t & n ^ e & n, cp = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), he = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), de = new Uint32Array(64);
let Jl = class extends go {
  constructor() {
    super(64, 32, 8, !1), this.A = he[0] | 0, this.B = he[1] | 0, this.C = he[2] | 0, this.D = he[3] | 0, this.E = he[4] | 0, this.F = he[5] | 0, this.G = he[6] | 0, this.H = he[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      de[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = de[l - 15], h = de[l - 2], x = Ct(b, 7) ^ Ct(b, 18) ^ b >>> 3, w = Ct(h, 17) ^ Ct(h, 19) ^ h >>> 10;
      de[l] = w + de[l - 7] + x + de[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = Ct(a, 6) ^ Ct(a, 11) ^ Ct(a, 25), h = u + b + op(a, c, f) + cp[l] + de[l] | 0, w = (Ct(r, 2) ^ Ct(r, 13) ^ Ct(r, 22)) + ap(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    de.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, lp = class extends Jl {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Ve(() => new Jl());
Ve(() => new lp());
const fp = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), tf = Uint8Array.from({ length: 16 }, (t, e) => e), up = tf.map((t) => (9 * t + 5) % 16);
let bo = [tf], po = [up];
for (let t = 0; t < 4; t++)
  for (let e of [bo, po])
    e.push(e[t].map((n) => fp[n]));
const ef = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), hp = bo.map((t, e) => t.map((n) => ef[e][n])), dp = po.map((t, e) => t.map((n) => ef[e][n])), gp = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), bp = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), br = (t, e) => t << e | t >>> 32 - e;
function Ec(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const pr = new Uint32Array(16);
let pp = class extends go {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: i } = this;
    return [e, n, r, s, i];
  }
  set(e, n, r, s, i) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = i | 0;
  }
  process(e, n) {
    for (let h = 0; h < 16; h++, n += 4)
      pr[h] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, i = this.h1 | 0, o = i, a = this.h2 | 0, c = a, f = this.h3 | 0, u = f, l = this.h4 | 0, b = l;
    for (let h = 0; h < 5; h++) {
      const x = 4 - h, w = gp[h], I = bp[h], C = bo[h], H = po[h], g = hp[h], A = dp[h];
      for (let y = 0; y < 16; y++) {
        const B = br(r + Ec(h, i, a, f) + pr[C[y]] + w, g[y]) + l | 0;
        r = l, l = f, f = br(a, 10) | 0, a = i, i = B;
      }
      for (let y = 0; y < 16; y++) {
        const B = br(s + Ec(x, o, c, u) + pr[H[y]] + I, A[y]) + b | 0;
        s = b, b = u, u = br(c, 10) | 0, c = o, o = B;
      }
    }
    this.set(this.h1 + a + u | 0, this.h2 + f + b | 0, this.h3 + l + s | 0, this.h4 + r + o | 0, this.h0 + i + c | 0);
  }
  roundClean() {
    pr.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Ve(() => new pp());
const xr = BigInt(2 ** 32 - 1), mi = BigInt(32);
function nf(t, e = !1) {
  return e ? { h: Number(t & xr), l: Number(t >> mi & xr) } : { h: Number(t >> mi & xr) | 0, l: Number(t & xr) | 0 };
}
function xp(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: i, l: o } = nf(t[s], e);
    [n[s], r[s]] = [i, o];
  }
  return [n, r];
}
const wp = (t, e) => BigInt(t >>> 0) << mi | BigInt(e >>> 0), yp = (t, e, n) => t >>> n, mp = (t, e, n) => t << 32 - n | e >>> n, Sp = (t, e, n) => t >>> n | e << 32 - n, Ap = (t, e, n) => t << 32 - n | e >>> n, Ep = (t, e, n) => t << 64 - n | e >>> n - 32, Ip = (t, e, n) => t >>> n - 32 | e << 64 - n, vp = (t, e) => e, Lp = (t, e) => t, $p = (t, e, n) => t << n | e >>> 32 - n, Mp = (t, e, n) => e << n | t >>> 32 - n, Bp = (t, e, n) => e << n - 32 | t >>> 64 - n, _p = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Np(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Cp = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Dp = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Hp = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Up = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, Op = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Tp = (t, e, n, r, s, i) => e + n + r + s + i + (t / 2 ** 32 | 0) | 0, z = {
  fromBig: nf,
  split: xp,
  toBig: wp,
  shrSH: yp,
  shrSL: mp,
  rotrSH: Sp,
  rotrSL: Ap,
  rotrBH: Ep,
  rotrBL: Ip,
  rotr32H: vp,
  rotr32L: Lp,
  rotlSH: $p,
  rotlSL: Mp,
  rotlBH: Bp,
  rotlBL: _p,
  add: Np,
  add3L: Cp,
  add3H: Dp,
  add4L: Hp,
  add4H: Up,
  add5H: Tp,
  add5L: Op
}, [kp, Pp] = z.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((t) => BigInt(t))), ge = new Uint32Array(80), be = new Uint32Array(80);
let gs = class extends go {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: i, Cl: o, Dh: a, Dl: c, Eh: f, El: u, Fh: l, Fl: b, Gh: h, Gl: x, Hh: w, Hl: I } = this;
    return [e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = i | 0, this.Cl = o | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = u | 0, this.Fh = l | 0, this.Fl = b | 0, this.Gh = h | 0, this.Gl = x | 0, this.Hh = w | 0, this.Hl = I | 0;
  }
  process(e, n) {
    for (let g = 0; g < 16; g++, n += 4)
      ge[g] = e.getUint32(n), be[g] = e.getUint32(n += 4);
    for (let g = 16; g < 80; g++) {
      const A = ge[g - 15] | 0, y = be[g - 15] | 0, B = z.rotrSH(A, y, 1) ^ z.rotrSH(A, y, 8) ^ z.shrSH(A, y, 7), L = z.rotrSL(A, y, 1) ^ z.rotrSL(A, y, 8) ^ z.shrSL(A, y, 7), $ = ge[g - 2] | 0, _ = be[g - 2] | 0, p = z.rotrSH($, _, 19) ^ z.rotrBH($, _, 61) ^ z.shrSH($, _, 6), E = z.rotrSL($, _, 19) ^ z.rotrBL($, _, 61) ^ z.shrSL($, _, 6), N = z.add4L(L, E, be[g - 7], be[g - 16]), D = z.add4H(N, B, p, ge[g - 7], ge[g - 16]);
      ge[g] = D | 0, be[g] = N | 0;
    }
    let { Ah: r, Al: s, Bh: i, Bl: o, Ch: a, Cl: c, Dh: f, Dl: u, Eh: l, El: b, Fh: h, Fl: x, Gh: w, Gl: I, Hh: C, Hl: H } = this;
    for (let g = 0; g < 80; g++) {
      const A = z.rotrSH(l, b, 14) ^ z.rotrSH(l, b, 18) ^ z.rotrBH(l, b, 41), y = z.rotrSL(l, b, 14) ^ z.rotrSL(l, b, 18) ^ z.rotrBL(l, b, 41), B = l & h ^ ~l & w, L = b & x ^ ~b & I, $ = z.add5L(H, y, L, Pp[g], be[g]), _ = z.add5H($, C, A, B, kp[g], ge[g]), p = $ | 0, E = z.rotrSH(r, s, 28) ^ z.rotrBH(r, s, 34) ^ z.rotrBH(r, s, 39), N = z.rotrSL(r, s, 28) ^ z.rotrBL(r, s, 34) ^ z.rotrBL(r, s, 39), D = r & i ^ r & a ^ i & a, k = s & o ^ s & c ^ o & c;
      C = w | 0, H = I | 0, w = h | 0, I = x | 0, h = l | 0, x = b | 0, { h: l, l: b } = z.add(f | 0, u | 0, _ | 0, p | 0), f = a | 0, u = c | 0, a = i | 0, c = o | 0, i = r | 0, o = s | 0;
      const O = z.add3L(p, N, k);
      r = z.add3H(O, _, E, D), s = O | 0;
    }
    ({ h: r, l: s } = z.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: i, l: o } = z.add(this.Bh | 0, this.Bl | 0, i | 0, o | 0), { h: a, l: c } = z.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l: u } = z.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0), { h: l, l: b } = z.add(this.Eh | 0, this.El | 0, l | 0, b | 0), { h, l: x } = z.add(this.Fh | 0, this.Fl | 0, h | 0, x | 0), { h: w, l: I } = z.add(this.Gh | 0, this.Gl | 0, w | 0, I | 0), { h: C, l: H } = z.add(this.Hh | 0, this.Hl | 0, C | 0, H | 0), this.set(r, s, i, o, a, c, f, u, l, b, h, x, w, I, C, H);
  }
  roundClean() {
    ge.fill(0), be.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, jp = class extends gs {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Fp = class extends gs {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, zp = class extends gs {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ve(() => new gs());
Ve(() => new jp());
Ve(() => new Fp());
Ve(() => new zp());
var st;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(st || (st = {}));
var Si;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(Si || (Si = {}));
function xo(t) {
  return Si[t];
}
var Kr;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Kr || (Kr = {}));
function rf(t, e, n) {
  const s = Wb;
  if (ex(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Kr.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
function sf(t) {
  const e = us.c32addressDecode(t);
  return {
    type: Kr.Address,
    version: e[0],
    hash160: e[1]
  };
}
function of(t) {
  const e = [];
  return e.push(pt(Vi(t.version, 1))), e.push(pt(t.hash160)), wn(e);
}
function af(t) {
  const e = [], n = zn(t.content), r = n.byteLength;
  return e.push(pt(Vi(r, t.lengthPrefixBytes))), e.push(n), wn(e);
}
function jt(t, e) {
  return wn([xo(t), e]);
}
function Rp(t) {
  return new Uint8Array([xo(t.type)]);
}
function Gp(t) {
  return t.type === st.OptionalNone ? new Uint8Array([xo(t.type)]) : jt(t.type, Vn(t.value));
}
function Kp(t) {
  const e = new Uint8Array(4);
  return Jr(e, Math.ceil(t.value.length / 2), 0), jt(t.type, Zt(e, pt(t.value)));
}
function Vp(t) {
  const e = M0(ud(BigInt(t.value), BigInt(Yb)), Zl);
  return jt(t.type, e);
}
function qp(t) {
  const e = M0(BigInt(t.value), Zl);
  return jt(t.type, e);
}
function Wp(t) {
  return jt(t.type, of(sf(t.value)));
}
function Yp(t) {
  const [e, n] = nx(t.value);
  return jt(t.type, Zt(of(sf(e)), af(rf(n))));
}
function Zp(t) {
  return jt(t.type, Vn(t.value));
}
function Xp(t) {
  const e = [], n = new Uint8Array(4);
  Jr(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = Vn(r);
    e.push(s);
  }
  return jt(t.type, wn(e));
}
function Qp(t) {
  const e = [], n = new Uint8Array(4);
  Jr(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, i) => s.localeCompare(i));
  for (const s of r) {
    const i = rf(s);
    e.push(af(i));
    const o = Vn(t.value[s]);
    e.push(o);
  }
  return jt(t.type, wn(e));
}
function cf(t, e) {
  const n = [], r = e == "ascii" ? dd(t.value) : zn(t.value), s = new Uint8Array(4);
  return Jr(s, r.length, 0), n.push(s), n.push(r), jt(t.type, wn(n));
}
function Jp(t) {
  return cf(t, "ascii");
}
function tx(t) {
  return cf(t, "utf8");
}
function Ic(t) {
  return mt(Vn(t));
}
function Vn(t) {
  switch (t.type) {
    case st.BoolTrue:
    case st.BoolFalse:
      return Rp(t);
    case st.OptionalNone:
    case st.OptionalSome:
      return Gp(t);
    case st.Buffer:
      return Kp(t);
    case st.UInt:
      return qp(t);
    case st.Int:
      return Vp(t);
    case st.PrincipalStandard:
      return Wp(t);
    case st.PrincipalContract:
      return Yp(t);
    case st.ResponseOk:
    case st.ResponseErr:
      return Zp(t);
    case st.List:
      return Xp(t);
    case st.Tuple:
      return Qp(t);
    case st.StringASCII:
      return Jp(t);
    case st.StringUTF8:
      return tx(t);
    default:
      throw new Xb("Unable to serialize. Invalid Clarity Value.");
  }
}
const ex = (t, e) => t ? zn(t).length > e : !1;
function nx(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
function rx(t, e) {
  let n = t;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = kn(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    return BigInt(`0x${ox(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function wo(t, e = 8) {
  return (typeof t == "bigint" ? t : rx(t)).toString(16).padStart(e * 2, "0");
}
function lf(t, e = 16) {
  const n = wo(t, e);
  return kn(n);
}
function sx(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const ix = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ox(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += ix[n];
  return e;
}
function kn(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, i = e.slice(s, s + 2), o = Number.parseInt(i, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    n[r] = o;
  }
  return n;
}
function yo(t) {
  return new TextEncoder().encode(t);
}
function ax(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function cx(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function vc(t) {
  if (t.some(cx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function mo(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const i = t[r];
    n.set(i, s), s += i.length;
  }
  return n;
}
function mn(t) {
  return mo(...t.map((e) => typeof e == "number" ? vc([e]) : e instanceof Array ? vc(e) : e));
}
function bs(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Ai;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ai || (Ai = {}));
Ai.Mainnet;
const lx = 128, fx = 128, ff = 16;
var Ei;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Ei || (Ei = {}));
var Lc;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Lc || (Lc = {}));
var $c;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})($c || ($c = {}));
var vt;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(vt || (vt = {}));
const Ws = ["onChainOnly", "offChainOnly", "any"];
Ws[0] + "", vt.OnChainOnly, Ws[1] + "", vt.OffChainOnly, Ws[2] + "", vt.Any, vt.OnChainOnly + "", vt.OnChainOnly, vt.OffChainOnly + "", vt.OffChainOnly, vt.Any + "", vt.Any;
var Ii;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ii || (Ii = {}));
Ii.Mainnet;
var Mc;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Mc || (Mc = {}));
var Bc;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Bc || (Bc = {}));
var _c;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(_c || (_c = {}));
var Nc;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Nc || (Nc = {}));
var Cc;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Cc || (Cc = {}));
var Dc;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(Dc || (Dc = {}));
var Hc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Hc || (Hc = {}));
var Uc;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Uc || (Uc = {}));
var Oc;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Oc || (Oc = {}));
var Tc;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Tc || (Tc = {}));
var kc;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(kc || (kc = {}));
function vi(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function ux(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function uf(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function hx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  vi(t.outputLen), vi(t.blockLen);
}
function dx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function gx(t, e) {
  uf(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ys = {
  number: vi,
  bool: ux,
  bytes: uf,
  hash: hx,
  exists: dx,
  output: gx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Zs = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Dt = (t, e) => t << 32 - e | t >>> e, bx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!bx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function px(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function hf(t) {
  if (typeof t == "string" && (t = px(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let xx = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function qe(t) {
  const e = (r) => t().update(hf(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function wx(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
let So = class extends xx {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Zs(this.buffer);
  }
  update(e) {
    Ys.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = hf(e);
    const i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = Zs(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Ys.exists(this), Ys.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, this.buffer.subarray(o).fill(0), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    wx(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = Zs(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = i, e.destroyed = o, s % n && e.buffer.set(r), e;
  }
};
const yx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), df = Uint8Array.from({ length: 16 }, (t, e) => e), mx = df.map((t) => (9 * t + 5) % 16);
let Ao = [df], Eo = [mx];
for (let t = 0; t < 4; t++)
  for (let e of [Ao, Eo])
    e.push(e[t].map((n) => yx[n]));
const gf = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Sx = Ao.map((t, e) => t.map((n) => gf[e][n])), Ax = Eo.map((t, e) => t.map((n) => gf[e][n])), Ex = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Ix = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), wr = (t, e) => t << e | t >>> 32 - e;
function Pc(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const yr = new Uint32Array(16);
let vx = class extends So {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: i } = this;
    return [e, n, r, s, i];
  }
  set(e, n, r, s, i) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = i | 0;
  }
  process(e, n) {
    for (let h = 0; h < 16; h++, n += 4)
      yr[h] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, i = this.h1 | 0, o = i, a = this.h2 | 0, c = a, f = this.h3 | 0, u = f, l = this.h4 | 0, b = l;
    for (let h = 0; h < 5; h++) {
      const x = 4 - h, w = Ex[h], I = Ix[h], C = Ao[h], H = Eo[h], g = Sx[h], A = Ax[h];
      for (let y = 0; y < 16; y++) {
        const B = wr(r + Pc(h, i, a, f) + yr[C[y]] + w, g[y]) + l | 0;
        r = l, l = f, f = wr(a, 10) | 0, a = i, i = B;
      }
      for (let y = 0; y < 16; y++) {
        const B = wr(s + Pc(x, o, c, u) + yr[H[y]] + I, A[y]) + b | 0;
        s = b, b = u, u = wr(c, 10) | 0, c = o, o = B;
      }
    }
    this.set(this.h1 + a + u | 0, this.h2 + f + b | 0, this.h3 + l + s | 0, this.h4 + r + o | 0, this.h0 + i + c | 0);
  }
  roundClean() {
    yr.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
qe(() => new vx());
const Lx = (t, e, n) => t & e ^ ~t & n, $x = (t, e, n) => t & e ^ t & n ^ e & n, Mx = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), pe = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), xe = new Uint32Array(64);
let bf = class extends So {
  constructor() {
    super(64, 32, 8, !1), this.A = pe[0] | 0, this.B = pe[1] | 0, this.C = pe[2] | 0, this.D = pe[3] | 0, this.E = pe[4] | 0, this.F = pe[5] | 0, this.G = pe[6] | 0, this.H = pe[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      xe[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = xe[l - 15], h = xe[l - 2], x = Dt(b, 7) ^ Dt(b, 18) ^ b >>> 3, w = Dt(h, 17) ^ Dt(h, 19) ^ h >>> 10;
      xe[l] = w + xe[l - 7] + x + xe[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = Dt(a, 6) ^ Dt(a, 11) ^ Dt(a, 25), h = u + b + Lx(a, c, f) + Mx[l] + xe[l] | 0, w = (Dt(r, 2) ^ Dt(r, 13) ^ Dt(r, 22)) + $x(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    xe.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Bx = class extends bf {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
qe(() => new bf());
qe(() => new Bx());
const mr = BigInt(2 ** 32 - 1), Li = BigInt(32);
function pf(t, e = !1) {
  return e ? { h: Number(t & mr), l: Number(t >> Li & mr) } : { h: Number(t >> Li & mr) | 0, l: Number(t & mr) | 0 };
}
function _x(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: i, l: o } = pf(t[s], e);
    [n[s], r[s]] = [i, o];
  }
  return [n, r];
}
const Nx = (t, e) => BigInt(t >>> 0) << Li | BigInt(e >>> 0), Cx = (t, e, n) => t >>> n, Dx = (t, e, n) => t << 32 - n | e >>> n, Hx = (t, e, n) => t >>> n | e << 32 - n, Ux = (t, e, n) => t << 32 - n | e >>> n, Ox = (t, e, n) => t << 64 - n | e >>> n - 32, Tx = (t, e, n) => t >>> n - 32 | e << 64 - n, kx = (t, e) => e, Px = (t, e) => t, jx = (t, e, n) => t << n | e >>> 32 - n, Fx = (t, e, n) => e << n | t >>> 32 - n, zx = (t, e, n) => e << n - 32 | t >>> 64 - n, Rx = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Gx(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Kx = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Vx = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, qx = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Wx = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, Yx = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Zx = (t, e, n, r, s, i) => e + n + r + s + i + (t / 2 ** 32 | 0) | 0, R = {
  fromBig: pf,
  split: _x,
  toBig: Nx,
  shrSH: Cx,
  shrSL: Dx,
  rotrSH: Hx,
  rotrSL: Ux,
  rotrBH: Ox,
  rotrBL: Tx,
  rotr32H: kx,
  rotr32L: Px,
  rotlSH: jx,
  rotlSL: Fx,
  rotlBH: zx,
  rotlBL: Rx,
  add: Gx,
  add3L: Kx,
  add3H: Vx,
  add4L: qx,
  add4H: Wx,
  add5H: Zx,
  add5L: Yx
}, [Xx, Qx] = R.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((t) => BigInt(t))), we = new Uint32Array(80), ye = new Uint32Array(80);
let ps = class extends So {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: i, Cl: o, Dh: a, Dl: c, Eh: f, El: u, Fh: l, Fl: b, Gh: h, Gl: x, Hh: w, Hl: I } = this;
    return [e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = i | 0, this.Cl = o | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = u | 0, this.Fh = l | 0, this.Fl = b | 0, this.Gh = h | 0, this.Gl = x | 0, this.Hh = w | 0, this.Hl = I | 0;
  }
  process(e, n) {
    for (let g = 0; g < 16; g++, n += 4)
      we[g] = e.getUint32(n), ye[g] = e.getUint32(n += 4);
    for (let g = 16; g < 80; g++) {
      const A = we[g - 15] | 0, y = ye[g - 15] | 0, B = R.rotrSH(A, y, 1) ^ R.rotrSH(A, y, 8) ^ R.shrSH(A, y, 7), L = R.rotrSL(A, y, 1) ^ R.rotrSL(A, y, 8) ^ R.shrSL(A, y, 7), $ = we[g - 2] | 0, _ = ye[g - 2] | 0, p = R.rotrSH($, _, 19) ^ R.rotrBH($, _, 61) ^ R.shrSH($, _, 6), E = R.rotrSL($, _, 19) ^ R.rotrBL($, _, 61) ^ R.shrSL($, _, 6), N = R.add4L(L, E, ye[g - 7], ye[g - 16]), D = R.add4H(N, B, p, we[g - 7], we[g - 16]);
      we[g] = D | 0, ye[g] = N | 0;
    }
    let { Ah: r, Al: s, Bh: i, Bl: o, Ch: a, Cl: c, Dh: f, Dl: u, Eh: l, El: b, Fh: h, Fl: x, Gh: w, Gl: I, Hh: C, Hl: H } = this;
    for (let g = 0; g < 80; g++) {
      const A = R.rotrSH(l, b, 14) ^ R.rotrSH(l, b, 18) ^ R.rotrBH(l, b, 41), y = R.rotrSL(l, b, 14) ^ R.rotrSL(l, b, 18) ^ R.rotrBL(l, b, 41), B = l & h ^ ~l & w, L = b & x ^ ~b & I, $ = R.add5L(H, y, L, Qx[g], ye[g]), _ = R.add5H($, C, A, B, Xx[g], we[g]), p = $ | 0, E = R.rotrSH(r, s, 28) ^ R.rotrBH(r, s, 34) ^ R.rotrBH(r, s, 39), N = R.rotrSL(r, s, 28) ^ R.rotrBL(r, s, 34) ^ R.rotrBL(r, s, 39), D = r & i ^ r & a ^ i & a, k = s & o ^ s & c ^ o & c;
      C = w | 0, H = I | 0, w = h | 0, I = x | 0, h = l | 0, x = b | 0, { h: l, l: b } = R.add(f | 0, u | 0, _ | 0, p | 0), f = a | 0, u = c | 0, a = i | 0, c = o | 0, i = r | 0, o = s | 0;
      const O = R.add3L(p, N, k);
      r = R.add3H(O, _, E, D), s = O | 0;
    }
    ({ h: r, l: s } = R.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: i, l: o } = R.add(this.Bh | 0, this.Bl | 0, i | 0, o | 0), { h: a, l: c } = R.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l: u } = R.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0), { h: l, l: b } = R.add(this.Eh | 0, this.El | 0, l | 0, b | 0), { h, l: x } = R.add(this.Fh | 0, this.Fl | 0, h | 0, x | 0), { h: w, l: I } = R.add(this.Gh | 0, this.Gl | 0, w | 0, I | 0), { h: C, l: H } = R.add(this.Hh | 0, this.Hl | 0, C | 0, H | 0), this.set(r, s, i, o, a, c, f, u, l, b, h, x, w, I, C, H);
  }
  roundClean() {
    we.fill(0), ye.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Jx = class extends ps {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, tw = class extends ps {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, ew = class extends ps {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
qe(() => new ps());
qe(() => new Jx());
qe(() => new tw());
qe(() => new ew());
function nw(t, e, n) {
  const s = lx;
  if (xw(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ei.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var it;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(it || (it = {}));
let rw = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, sw = class extends rw {
  constructor(e) {
    super(e);
  }
};
function xf(t) {
  const e = [];
  return e.push(kn(wo(t.version, 1))), e.push(kn(t.hash160)), mn(e);
}
function wf(t) {
  const e = [], n = yo(t.content), r = n.byteLength;
  return e.push(kn(wo(r, t.lengthPrefixBytes))), e.push(n), mn(e);
}
function Ft(t, e) {
  return mn([t, e]);
}
function iw(t) {
  return new Uint8Array([t.type]);
}
function ow(t) {
  return t.type === it.OptionalNone ? new Uint8Array([t.type]) : Ft(t.type, pn(t.value));
}
function aw(t) {
  const e = new Uint8Array(4);
  return bs(e, t.buffer.length, 0), Ft(t.type, mo(e, t.buffer));
}
function cw(t) {
  const e = lf(sx(t.value, BigInt(fx)), ff);
  return Ft(t.type, e);
}
function lw(t) {
  const e = lf(t.value, ff);
  return Ft(t.type, e);
}
function fw(t) {
  return Ft(t.type, xf(t.address));
}
function uw(t) {
  return Ft(t.type, mo(xf(t.address), wf(t.contractName)));
}
function hw(t) {
  return Ft(t.type, pn(t.value));
}
function dw(t) {
  const e = [], n = new Uint8Array(4);
  bs(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = pn(r);
    e.push(s);
  }
  return Ft(t.type, mn(e));
}
function gw(t) {
  const e = [], n = new Uint8Array(4);
  bs(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, i) => s.localeCompare(i));
  for (const s of r) {
    const i = nw(s);
    e.push(wf(i));
    const o = pn(t.data[s]);
    e.push(o);
  }
  return Ft(t.type, mn(e));
}
function yf(t, e) {
  const n = [], r = e == "ascii" ? ax(t.data) : yo(t.data), s = new Uint8Array(4);
  return bs(s, r.length, 0), n.push(s), n.push(r), Ft(t.type, mn(n));
}
function bw(t) {
  return yf(t, "ascii");
}
function pw(t) {
  return yf(t, "utf8");
}
function pn(t) {
  switch (t.type) {
    case it.BoolTrue:
    case it.BoolFalse:
      return iw(t);
    case it.OptionalNone:
    case it.OptionalSome:
      return ow(t);
    case it.Buffer:
      return aw(t);
    case it.UInt:
      return lw(t);
    case it.Int:
      return cw(t);
    case it.PrincipalStandard:
      return fw(t);
    case it.PrincipalContract:
      return uw(t);
    case it.ResponseOk:
    case it.ResponseErr:
      return hw(t);
    case it.List:
      return dw(t);
    case it.Tuple:
      return gw(t);
    case it.StringASCII:
      return bw(t);
    case it.StringUTF8:
      return pw(t);
    default:
      throw new sw("Unable to serialize. Invalid Clarity Value.");
  }
}
const xw = (t, e) => t ? yo(t).length > e : !1, ww = "connect-ui";
let _r, mf, bt = !1, $i = !1;
const Qt = (t, e = "") => () => {
}, yw = (t, e) => () => {
}, mw = "{visibility:hidden}.hydrated{visibility:inherit}", jc = {}, Sw = "http://www.w3.org/2000/svg", Aw = "http://www.w3.org/1999/xhtml", Ew = (t) => t != null, Io = (t) => (t = typeof t, t === "object" || t === "function");
function Sf(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const P = (t, e, ...n) => {
  let r = null, s = !1, i = !1;
  const o = [], a = (f) => {
    for (let u = 0; u < f.length; u++)
      r = f[u], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !Io(r)) && (r = String(r)), s && i ? o[o.length - 1].$text$ += r : o.push(s ? Mi(null, r) : r), i = s);
  };
  if (a(n), e) {
    const f = e.className || e.class;
    f && (e.class = typeof f != "object" ? f : Object.keys(f).filter((u) => f[u]).join(" "));
  }
  const c = Mi(t, null);
  return c.$attrs$ = e, o.length > 0 && (c.$children$ = o), c;
}, Mi = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, Iw = {}, vw = (t) => t && t.$tag$ === Iw, Lw = (t, e) => t != null && !Io(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, $w = (t) => Sn(t).$hostElement$, Mw = (t, e, n) => {
  const r = at.ce(e, n);
  return t.dispatchEvent(r), r;
}, Fc = /* @__PURE__ */ new WeakMap(), Bw = (t, e, n) => {
  let r = Vr.get(t);
  Yw && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, Vr.set(t, r);
}, _w = (t, e, n, r) => {
  var s;
  let i = Af(e);
  const o = Vr.get(i);
  if (t = t.nodeType === 11 ? t : Tt, o)
    if (typeof o == "string") {
      t = t.head || t;
      let a = Fc.get(t), c;
      if (a || Fc.set(t, a = /* @__PURE__ */ new Set()), !a.has(i)) {
        {
          c = Tt.createElement("style"), c.innerHTML = o;
          const f = (s = at.$nonce$) !== null && s !== void 0 ? s : Sf(Tt);
          f != null && c.setAttribute("nonce", f), t.insertBefore(c, t.querySelector("link"));
        }
        a && a.add(i);
      }
    } else t.adoptedStyleSheets.includes(o) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, o]);
  return i;
}, Nw = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = Qt("attachStyles", e.$tagName$), i = _w(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = i, n.classList.add(i + "-h")), s();
}, Af = (t, e) => "sc-" + t.$tagName$, zc = (t, e, n, r, s, i) => {
  if (n !== r) {
    let o = Gc(t, e), a = e.toLowerCase();
    if (e === "class") {
      const c = t.classList, f = Rc(n), u = Rc(r);
      c.remove(...f.filter((l) => l && !u.includes(l))), c.add(...u.filter((l) => l && !f.includes(l)));
    } else if (!o && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Gc(xs, a) ? e = a.slice(2) : e = a[2] + e.slice(3), n && at.rel(t, e, n, !1), r && at.ael(t, e, r, !1);
    else {
      const c = Io(r);
      if ((o || c && r !== null) && !s)
        try {
          if (t.tagName.includes("-"))
            t[e] = r;
          else {
            const f = r ?? "";
            e === "list" ? o = !1 : (n == null || t[e] != f) && (t[e] = f);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || t.getAttribute(e) === "") && t.removeAttribute(e) : (!o || i & 4 || s) && !c && (r = r === !0 ? "" : r, t.setAttribute(e, r));
    }
  }
}, Cw = /\s/, Rc = (t) => t ? t.split(Cw) : [], Ef = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, i = t && t.$attrs$ || jc, o = e.$attrs$ || jc;
  for (r in i)
    r in o || zc(s, r, i[r], void 0, n, e.$flags$);
  for (r in o)
    zc(s, r, i[r], o[r], n, e.$flags$);
}, vo = (t, e, n, r) => {
  const s = e.$children$[n];
  let i = 0, o, a;
  if (s.$text$ !== null)
    o = s.$elm$ = Tt.createTextNode(s.$text$);
  else {
    if (bt || (bt = s.$tag$ === "svg"), o = s.$elm$ = Tt.createElementNS(bt ? Sw : Aw, s.$tag$), bt && s.$tag$ === "foreignObject" && (bt = !1), Ef(null, s, bt), Ew(_r) && o["s-si"] !== _r && o.classList.add(o["s-si"] = _r), s.$children$)
      for (i = 0; i < s.$children$.length; ++i)
        a = vo(t, s, i), a && o.appendChild(a);
    s.$tag$ === "svg" ? bt = !1 : o.tagName === "foreignObject" && (bt = !0);
  }
  return o;
}, If = (t, e, n, r, s, i) => {
  let o = t, a;
  for (o.shadowRoot && o.tagName === mf && (o = o.shadowRoot); s <= i; ++s)
    r[s] && (a = vo(null, n, s), a && (r[s].$elm$ = a, o.insertBefore(a, e)));
}, vf = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, Dw = (t, e, n, r) => {
  let s = 0, i = 0, o = e.length - 1, a = e[0], c = e[o], f = r.length - 1, u = r[0], l = r[f], b;
  for (; s <= o && i <= f; )
    a == null ? a = e[++s] : c == null ? c = e[--o] : u == null ? u = r[++i] : l == null ? l = r[--f] : Sr(a, u) ? (Nn(a, u), a = e[++s], u = r[++i]) : Sr(c, l) ? (Nn(c, l), c = e[--o], l = r[--f]) : Sr(a, l) ? (Nn(a, l), t.insertBefore(a.$elm$, c.$elm$.nextSibling), a = e[++s], l = r[--f]) : Sr(c, u) ? (Nn(c, u), t.insertBefore(c.$elm$, a.$elm$), c = e[--o], u = r[++i]) : (b = vo(e && e[i], n, i), u = r[++i], b && a.$elm$.parentNode.insertBefore(b, a.$elm$));
  s > o ? If(t, r[f + 1] == null ? null : r[f + 1].$elm$, n, r, i, f) : i > f && vf(e, s, o);
}, Sr = (t, e) => t.$tag$ === e.$tag$, Nn = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, i = e.$tag$, o = e.$text$;
  o === null ? (bt = i === "svg" ? !0 : i === "foreignObject" ? !1 : bt, Ef(t, e, bt), r !== null && s !== null ? Dw(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), If(n, null, e, s, 0, s.length - 1)) : r !== null && vf(r, 0, r.length - 1), bt && i === "svg" && (bt = !1)) : t.$text$ !== o && (n.data = o);
}, Hw = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Mi(null, null), s = vw(e) ? e : P(null, null, e);
  mf = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, _r = n["s-sc"], Nn(r, s);
}, Lf = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, Lo = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return Lf(t, t.$ancestorComponent$), Xw(() => Uw(t, e));
}, Uw = (t, e) => {
  const n = Qt("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), Pw(s, () => Ow(t, r, e));
}, Ow = async (t, e, n) => {
  const r = t.$hostElement$, s = Qt("update", t.$cmpMeta$.$tagName$), i = r["s-rc"];
  n && Nw(t);
  const o = Qt("render", t.$cmpMeta$.$tagName$);
  Tw(t, e), i && (i.map((a) => a()), r["s-rc"] = void 0), o(), s();
  {
    const a = r["s-p"], c = () => kw(t);
    a.length === 0 ? c() : (Promise.all(a).then(c), t.$flags$ |= 4, a.length = 0);
  }
}, Tw = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, Hw(t, e);
  } catch (r) {
    Pn(r, t.$hostElement$);
  }
  return null;
}, kw = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = Qt("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, Mf(n), r(), t.$onReadyResolve$(n), s || $f()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && Mo(() => Lo(t, !1)), t.$flags$ &= -517;
}, $f = (t) => {
  Mf(Tt.documentElement), Mo(() => Mw(xs, "appload", { detail: { namespace: ww } }));
}, Pw = (t, e) => t && t.then ? t.then(e) : e(), Mf = (t) => t.classList.add("hydrated"), jw = (t, e) => Sn(t).$instanceValues$.get(e), Fw = (t, e, n, r) => {
  const s = Sn(t), i = s.$instanceValues$.get(e), o = s.$flags$, a = s.$lazyInstance$;
  n = Lw(n, r.$members$[e][0]);
  const c = Number.isNaN(i) && Number.isNaN(n), f = n !== i && !c;
  (!(o & 8) || i === void 0) && f && (s.$instanceValues$.set(e, n), a && (o & 18) === 2 && Lo(s, !1));
}, Bf = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([i, [o]]) => {
      (o & 31 || n & 2 && o & 32) && Object.defineProperty(s, i, {
        get() {
          return jw(this, i);
        },
        set(a) {
          Fw(this, i, a, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const i = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(o, a, c) {
        at.jmp(() => {
          const f = i.get(o);
          if (this.hasOwnProperty(f))
            c = this[f], delete this[f];
          else if (s.hasOwnProperty(f) && typeof this[f] == "number" && this[f] == c)
            return;
          this[f] = c === null && typeof this[f] == "boolean" ? !1 : c;
        });
      }, t.observedAttributes = r.filter(
        ([o, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([o, a]) => {
        const c = a[1] || o;
        return i.set(c, o), c;
      });
    }
  }
  return t;
}, zw = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = Ww(n), s.then) {
        const c = yw();
        s = await s, c();
      }
      s.isProxied || (Bf(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = Qt("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (c) {
        Pn(c);
      }
      e.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = Af(n);
      if (!Vr.has(c)) {
        const f = Qt("registerStyles", n.$tagName$);
        Bw(c, a, !!(n.$flags$ & 1)), f();
      }
    }
  }
  const i = e.$ancestorComponent$, o = () => Lo(e, !0);
  i && i["s-rc"] ? i["s-rc"].push(o) : o();
}, Rw = (t) => {
  if (!(at.$flags$ & 1)) {
    const e = Sn(t), n = e.$cmpMeta$, r = Qt("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            Lf(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [i]]) => {
        if (i & 31 && t.hasOwnProperty(s)) {
          const o = t[s];
          delete t[s], t[s] = o;
        }
      }), zw(t, e, n);
    }
    r();
  }
}, Gw = (t) => {
  at.$flags$ & 1 || Sn(t);
}, Kw = (t, e = {}) => {
  var n;
  const r = Qt(), s = [], i = e.exclude || [], o = xs.customElements, a = Tt.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), f = /* @__PURE__ */ Tt.createElement("style"), u = [];
  let l, b = !0;
  Object.assign(at, e), at.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Tt.baseURI).href, t.map((h) => {
    h[1].map((x) => {
      const w = {
        $flags$: x[0],
        $tagName$: x[1],
        $members$: x[2],
        $listeners$: x[3]
      };
      w.$members$ = x[2];
      const I = w.$tagName$, C = class extends HTMLElement {
        // StencilLazyHost
        constructor(H) {
          super(H), H = this, qw(H, w), w.$flags$ & 1 && H.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), b ? u.push(this) : at.jmp(() => Rw(this));
        }
        disconnectedCallback() {
          at.jmp(() => Gw(this));
        }
        componentOnReady() {
          return Sn(this).$onReadyPromise$;
        }
      };
      w.$lazyBundleId$ = h[0], !i.includes(I) && !o.get(I) && (s.push(I), o.define(I, Bf(
        C,
        w,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    f.innerHTML = s + mw, f.setAttribute("data-styles", "");
    const h = (n = at.$nonce$) !== null && n !== void 0 ? n : Sf(Tt);
    h != null && f.setAttribute("nonce", h), a.insertBefore(f, c ? c.nextSibling : a.firstChild);
  }
  b = !1, u.length ? u.map((h) => h.connectedCallback()) : at.jmp(() => l = setTimeout($f, 30)), r();
}, $o = /* @__PURE__ */ new WeakMap(), Sn = (t) => $o.get(t), Vw = (t, e) => $o.set(e.$lazyInstance$ = t, e), qw = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], $o.set(t, n);
}, Gc = (t, e) => e in t, Pn = (t, e) => (0, console.error)(t, e), Xs = /* @__PURE__ */ new Map(), Ww = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, i = Xs.get(s);
  if (i)
    return i[r];
  {
    const o = (a) => (Xs.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => X3).then(o, Pn);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((o) => (Xs.set(s, o), o[r]), Pn);
}, Vr = /* @__PURE__ */ new Map(), xs = typeof window < "u" ? window : {}, Tt = xs.document || { head: {} }, at = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, _f = (t) => Promise.resolve(t), Yw = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Kc = [], Nf = [], Zw = (t, e) => (n) => {
  t.push(n), $i || ($i = !0, at.$flags$ & 4 ? Mo(Bi) : at.raf(Bi));
}, Vc = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Pn(n);
    }
  t.length = 0;
}, Bi = () => {
  Vc(Kc), Vc(Nf), ($i = Kc.length > 0) && at.raf(Bi);
}, Mo = (t) => _f().then(t), Xw = /* @__PURE__ */ Zw(Nf), Qw = () => _f(), Cf = (t, e) => typeof window > "u" ? Promise.resolve() : Qw().then(() => Kw([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var Jw = Object.defineProperty, ty = Object.defineProperties, ey = Object.getOwnPropertyDescriptors, qr = Object.getOwnPropertySymbols, Df = Object.prototype.hasOwnProperty, Hf = Object.prototype.propertyIsEnumerable, qc = (t, e, n) => e in t ? Jw(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, _i = (t, e) => {
  for (var n in e || (e = {})) Df.call(e, n) && qc(t, n, e[n]);
  if (qr) for (var n of qr(e)) Hf.call(e, n) && qc(t, n, e[n]);
  return t;
}, Ni = (t, e) => ty(t, ey(e)), ny = (t, e) => {
  var n = {};
  for (var r in t) Df.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && qr) for (var r of qr(t)) e.indexOf(r) < 0 && Hf.call(t, r) && (n[r] = t[r]);
  return n;
};
function Uf() {
  return ds(Pt()) || window.StacksProvider || window.BlockstackProvider;
}
function ry(t) {
  return t ? typeof t == "string" ? je.fromName(t) : "version" in t ? t : "url" in t ? new pi({ url: t.url }) : t.transactionVersion === Gr.Mainnet ? new pi({ url: t.client.baseUrl }) : new xi({ url: t.client.baseUrl }) : new xi();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var sy = (t) => {
  if (!t) {
    let e = new ts(["store_write"], document.location.href);
    t = new Tn({ appConfig: e });
  }
  return t;
}, iy = async (t, e = Uf()) => {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  let { redirectTo: n = "/", manifestPath: r, onFinish: s, onCancel: i, sendToSignIn: o = !1, userSession: a, appDetails: c } = t, f = sy(a);
  f.isUserSignedIn() && f.signUserOut();
  let u = f.generateAndStoreTransitKey(), l = f.makeAuthRequest(u, `${document.location.origin}${n}`, `${document.location.origin}${r}`, f.appConfig.scopes, void 0, void 0, { sendToSignIn: o, appDetails: c, connectVersion: "__VERSION__" });
  try {
    let b = await e.authenticationRequest(l);
    await f.handlePendingSignIn(b);
    let h = ct.decodeToken(b), x = h == null ? void 0 : h.payload;
    s == null || s({ authResponse: b, authResponsePayload: x, userSession: f });
  } catch (b) {
    console.error("[Connect] Error during auth request", b), i == null || i();
  }
}, oy = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(oy || {}), ay = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(ay || {}), Of = (t) => {
  let e = t;
  if (!e) {
    let n = new ts(["store_write"], document.location.href);
    e = new Tn({ appConfig: n });
  }
  return e;
};
function cy(t) {
  try {
    return Of(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var ly = (t) => {
  let e = Of(t).loadUserData().appPrivateKey, n = ct.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function Tf(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Ni(_i({}, t), { message: Ic(e), domain: Ic(n) }) : Ni(_i({}, t), { message: mt(pn(e)), domain: mt(pn(n)) });
}
async function fy(t, e) {
  return new ct.TokenSigner("ES256k", e).signAsync(Tf(t));
}
async function uy(t) {
  let e = t, { userSession: n } = e, r = ny(e, ["userSession"]);
  if (cy(n)) {
    let { privateKey: s, publicKey: i } = ly(n), o = Ni(_i({}, r), { publicKey: i });
    return fy(o, s);
  }
  return ct.createUnsecuredToken(Tf(t));
}
var hy = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(hy || {}), kf = "asigna-stx", Wc = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === kf && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(gy(t, e), "*");
}), dy = { authenticationRequest: async (t) => Wc(t, "authenticationRequest"), transactionRequest: async (t) => Wc(t, "transactionRequest") }, gy = (t, e) => ({ source: kf, [e]: t }), by = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = dy);
};
by();
var Pf = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function py(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let i = Pt(), o = Uf();
    if (i && o) return t(n, o);
    if (typeof window > "u") return;
    Cf();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : Pf, c = kb(a), f = document.createElement("connect-modal");
    f.defaultProviders = a, f.installedProviders = c, f.persistSelection = e;
    let u = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      f.remove(), document.body.style.overflow = u;
    };
    f.callback = (h) => {
      l(), t(n, h);
    }, f.cancelCallback = () => {
      var h;
      l(), (h = n.onCancel) == null || h.call(n);
    }, document.body.appendChild(f);
    let b = (h) => {
      h.key === "Escape" && (document.removeEventListener("keydown", b), f.remove());
    };
    document.addEventListener("keydown", b);
  };
}
var xy = py(iy, !1), wy = Wl;
function jf(t, e) {
  let n = t;
  if (typeof n == "number") {
    if (!Number.isInteger(n))
      throw new RangeError("Invalid value. Values of type 'number' must be an integer.");
    if (n > Number.MAX_SAFE_INTEGER)
      throw new RangeError(`Invalid value. Values of type 'number' must be less than or equal to ${Number.MAX_SAFE_INTEGER}. For larger values, try using a BigInt instead.`);
    return BigInt(n);
  }
  if (typeof n == "string")
    if (n.toLowerCase().startsWith("0x")) {
      let r = n.slice(2);
      r = r.padStart(r.length + r.length % 2, "0"), n = jn(r);
    } else
      try {
        return BigInt(n);
      } catch (r) {
        if (r instanceof SyntaxError)
          throw new RangeError(`Invalid value. String integer '${n}' is not finite.`);
      }
  if (typeof n == "bigint")
    return n;
  if (n instanceof Uint8Array)
    return BigInt(`0x${zf(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Bo(t, e = 8) {
  return (typeof t == "bigint" ? t : jf(t)).toString(16).padStart(e * 2, "0");
}
function Ff(t, e = 16) {
  const n = Bo(t, e);
  return jn(n);
}
function yy(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const my = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function zf(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += my[n];
  return e;
}
function jn(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const s = r * 2, i = e.slice(s, s + 2), o = Number.parseInt(i, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    n[r] = o;
  }
  return n;
}
function _o(t) {
  return new TextEncoder().encode(t);
}
function Sy(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function Ay(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Yc(t) {
  if (t.some(Ay))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function No(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, s) => r + s.length, 0), n = new Uint8Array(e);
  for (let r = 0, s = 0; r < t.length; r++) {
    const i = t[r];
    n.set(i, s), s += i.length;
  }
  return n;
}
function An(t) {
  return No(...t.map((e) => typeof e == "number" ? Yc([e]) : e instanceof Array ? Yc(e) : e));
}
function ws(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Ci;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ci || (Ci = {}));
Ci.Mainnet;
const Ey = 128, Iy = 128, Rf = 16;
var Di;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Di || (Di = {}));
var Zc;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Zc || (Zc = {}));
var Xc;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Xc || (Xc = {}));
var Lt;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Lt || (Lt = {}));
const Qs = ["onChainOnly", "offChainOnly", "any"];
Qs[0] + "", Lt.OnChainOnly, Qs[1] + "", Lt.OffChainOnly, Qs[2] + "", Lt.Any, Lt.OnChainOnly + "", Lt.OnChainOnly, Lt.OffChainOnly + "", Lt.OffChainOnly, Lt.Any + "", Lt.Any;
var Hi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Hi || (Hi = {}));
Hi.Mainnet;
var Qc;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Qc || (Qc = {}));
var Jc;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Jc || (Jc = {}));
var t0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(t0 || (t0 = {}));
var e0;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(e0 || (e0 = {}));
var n0;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(n0 || (n0 = {}));
var r0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(r0 || (r0 = {}));
var s0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(s0 || (s0 = {}));
var i0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(i0 || (i0 = {}));
var o0;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(o0 || (o0 = {}));
var a0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(a0 || (a0 = {}));
var c0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(c0 || (c0 = {}));
function Ui(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function vy(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Gf(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Ly(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ui(t.outputLen), Ui(t.blockLen);
}
function $y(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function My(t, e) {
  Gf(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Js = {
  number: Ui,
  bool: vy,
  bytes: Gf,
  hash: Ly,
  exists: $y,
  output: My
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ti = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Ht = (t, e) => t << 32 - e | t >>> e, By = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!By)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function _y(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Kf(t) {
  if (typeof t == "string" && (t = _y(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
class Ny {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
}
function We(t) {
  const e = (r) => t().update(Kf(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function Cy(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), i = BigInt(4294967295), o = Number(n >> s & i), a = Number(n & i), c = r ? 4 : 0, f = r ? 0 : 4;
  t.setUint32(e + c, o, r), t.setUint32(e + f, a, r);
}
class Co extends Ny {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = ti(this.buffer);
  }
  update(e) {
    Js.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Kf(e);
    const i = e.length;
    for (let o = 0; o < i; ) {
      const a = Math.min(s - this.pos, i - o);
      if (a === s) {
        const c = ti(e);
        for (; s <= i - o; o += s)
          this.process(c, o);
        continue;
      }
      r.set(e.subarray(o, o + a), this.pos), this.pos += a, o += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Js.exists(this), Js.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: i } = this;
    let { pos: o } = this;
    n[o++] = 128, this.buffer.subarray(o).fill(0), this.padOffset > s - o && (this.process(r, 0), o = 0);
    for (let l = o; l < s; l++)
      n[l] = 0;
    Cy(r, s - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = ti(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const f = c / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < f; l++)
      a.setUint32(4 * l, u[l], i);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: i, destroyed: o, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = i, e.destroyed = o, s % n && e.buffer.set(r), e;
  }
}
const Dy = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Vf = Uint8Array.from({ length: 16 }, (t, e) => e), Hy = Vf.map((t) => (9 * t + 5) % 16);
let Do = [Vf], Ho = [Hy];
for (let t = 0; t < 4; t++)
  for (let e of [Do, Ho])
    e.push(e[t].map((n) => Dy[n]));
const qf = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Uy = Do.map((t, e) => t.map((n) => qf[e][n])), Oy = Ho.map((t, e) => t.map((n) => qf[e][n])), Ty = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), ky = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ar = (t, e) => t << e | t >>> 32 - e;
function l0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const Er = new Uint32Array(16);
class Py extends Co {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: s, h4: i } = this;
    return [e, n, r, s, i];
  }
  set(e, n, r, s, i) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = s | 0, this.h4 = i | 0;
  }
  process(e, n) {
    for (let h = 0; h < 16; h++, n += 4)
      Er[h] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, i = this.h1 | 0, o = i, a = this.h2 | 0, c = a, f = this.h3 | 0, u = f, l = this.h4 | 0, b = l;
    for (let h = 0; h < 5; h++) {
      const x = 4 - h, w = Ty[h], I = ky[h], C = Do[h], H = Ho[h], g = Uy[h], A = Oy[h];
      for (let y = 0; y < 16; y++) {
        const B = Ar(r + l0(h, i, a, f) + Er[C[y]] + w, g[y]) + l | 0;
        r = l, l = f, f = Ar(a, 10) | 0, a = i, i = B;
      }
      for (let y = 0; y < 16; y++) {
        const B = Ar(s + l0(x, o, c, u) + Er[H[y]] + I, A[y]) + b | 0;
        s = b, b = u, u = Ar(c, 10) | 0, c = o, o = B;
      }
    }
    this.set(this.h1 + a + u | 0, this.h2 + f + b | 0, this.h3 + l + s | 0, this.h4 + r + o | 0, this.h0 + i + c | 0);
  }
  roundClean() {
    Er.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
We(() => new Py());
const jy = (t, e, n) => t & e ^ ~t & n, Fy = (t, e, n) => t & e ^ t & n ^ e & n, zy = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), me = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Se = new Uint32Array(64);
class Wf extends Co {
  constructor() {
    super(64, 32, 8, !1), this.A = me[0] | 0, this.B = me[1] | 0, this.C = me[2] | 0, this.D = me[3] | 0, this.E = me[4] | 0, this.F = me[5] | 0, this.G = me[6] | 0, this.H = me[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: i, F: o, G: a, H: c } = this;
    return [e, n, r, s, i, o, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = i | 0, this.F = o | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Se[l] = e.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const b = Se[l - 15], h = Se[l - 2], x = Ht(b, 7) ^ Ht(b, 18) ^ b >>> 3, w = Ht(h, 17) ^ Ht(h, 19) ^ h >>> 10;
      Se[l] = w + Se[l - 7] + x + Se[l - 16] | 0;
    }
    let { A: r, B: s, C: i, D: o, E: a, F: c, G: f, H: u } = this;
    for (let l = 0; l < 64; l++) {
      const b = Ht(a, 6) ^ Ht(a, 11) ^ Ht(a, 25), h = u + b + jy(a, c, f) + zy[l] + Se[l] | 0, w = (Ht(r, 2) ^ Ht(r, 13) ^ Ht(r, 22)) + Fy(r, s, i) | 0;
      u = f, f = c, c = a, a = o + h | 0, o = i, i = s, s = r, r = h + w | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, i = i + this.C | 0, o = o + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, s, i, o, a, c, f, u);
  }
  roundClean() {
    Se.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}
class Ry extends Wf {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
We(() => new Wf());
We(() => new Ry());
const Ir = BigInt(2 ** 32 - 1), Oi = BigInt(32);
function Yf(t, e = !1) {
  return e ? { h: Number(t & Ir), l: Number(t >> Oi & Ir) } : { h: Number(t >> Oi & Ir) | 0, l: Number(t & Ir) | 0 };
}
function Gy(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: i, l: o } = Yf(t[s], e);
    [n[s], r[s]] = [i, o];
  }
  return [n, r];
}
const Ky = (t, e) => BigInt(t >>> 0) << Oi | BigInt(e >>> 0), Vy = (t, e, n) => t >>> n, qy = (t, e, n) => t << 32 - n | e >>> n, Wy = (t, e, n) => t >>> n | e << 32 - n, Yy = (t, e, n) => t << 32 - n | e >>> n, Zy = (t, e, n) => t << 64 - n | e >>> n - 32, Xy = (t, e, n) => t >>> n - 32 | e << 64 - n, Qy = (t, e) => e, Jy = (t, e) => t, t4 = (t, e, n) => t << n | e >>> 32 - n, e4 = (t, e, n) => e << n | t >>> 32 - n, n4 = (t, e, n) => e << n - 32 | t >>> 64 - n, r4 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function s4(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const i4 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), o4 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, a4 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), c4 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, l4 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), f4 = (t, e, n, r, s, i) => e + n + r + s + i + (t / 2 ** 32 | 0) | 0, G = {
  fromBig: Yf,
  split: Gy,
  toBig: Ky,
  shrSH: Vy,
  shrSL: qy,
  rotrSH: Wy,
  rotrSL: Yy,
  rotrBH: Zy,
  rotrBL: Xy,
  rotr32H: Qy,
  rotr32L: Jy,
  rotlSH: t4,
  rotlSL: e4,
  rotlBH: n4,
  rotlBL: r4,
  add: s4,
  add3L: i4,
  add3H: o4,
  add4L: a4,
  add4H: c4,
  add5H: f4,
  add5L: l4
}, [u4, h4] = G.split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((t) => BigInt(t))), Ae = new Uint32Array(80), Ee = new Uint32Array(80);
class ys extends Co {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: i, Cl: o, Dh: a, Dl: c, Eh: f, El: u, Fh: l, Fl: b, Gh: h, Gl: x, Hh: w, Hl: I } = this;
    return [e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I];
  }
  // prettier-ignore
  set(e, n, r, s, i, o, a, c, f, u, l, b, h, x, w, I) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = i | 0, this.Cl = o | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = f | 0, this.El = u | 0, this.Fh = l | 0, this.Fl = b | 0, this.Gh = h | 0, this.Gl = x | 0, this.Hh = w | 0, this.Hl = I | 0;
  }
  process(e, n) {
    for (let g = 0; g < 16; g++, n += 4)
      Ae[g] = e.getUint32(n), Ee[g] = e.getUint32(n += 4);
    for (let g = 16; g < 80; g++) {
      const A = Ae[g - 15] | 0, y = Ee[g - 15] | 0, B = G.rotrSH(A, y, 1) ^ G.rotrSH(A, y, 8) ^ G.shrSH(A, y, 7), L = G.rotrSL(A, y, 1) ^ G.rotrSL(A, y, 8) ^ G.shrSL(A, y, 7), $ = Ae[g - 2] | 0, _ = Ee[g - 2] | 0, p = G.rotrSH($, _, 19) ^ G.rotrBH($, _, 61) ^ G.shrSH($, _, 6), E = G.rotrSL($, _, 19) ^ G.rotrBL($, _, 61) ^ G.shrSL($, _, 6), N = G.add4L(L, E, Ee[g - 7], Ee[g - 16]), D = G.add4H(N, B, p, Ae[g - 7], Ae[g - 16]);
      Ae[g] = D | 0, Ee[g] = N | 0;
    }
    let { Ah: r, Al: s, Bh: i, Bl: o, Ch: a, Cl: c, Dh: f, Dl: u, Eh: l, El: b, Fh: h, Fl: x, Gh: w, Gl: I, Hh: C, Hl: H } = this;
    for (let g = 0; g < 80; g++) {
      const A = G.rotrSH(l, b, 14) ^ G.rotrSH(l, b, 18) ^ G.rotrBH(l, b, 41), y = G.rotrSL(l, b, 14) ^ G.rotrSL(l, b, 18) ^ G.rotrBL(l, b, 41), B = l & h ^ ~l & w, L = b & x ^ ~b & I, $ = G.add5L(H, y, L, h4[g], Ee[g]), _ = G.add5H($, C, A, B, u4[g], Ae[g]), p = $ | 0, E = G.rotrSH(r, s, 28) ^ G.rotrBH(r, s, 34) ^ G.rotrBH(r, s, 39), N = G.rotrSL(r, s, 28) ^ G.rotrBL(r, s, 34) ^ G.rotrBL(r, s, 39), D = r & i ^ r & a ^ i & a, k = s & o ^ s & c ^ o & c;
      C = w | 0, H = I | 0, w = h | 0, I = x | 0, h = l | 0, x = b | 0, { h: l, l: b } = G.add(f | 0, u | 0, _ | 0, p | 0), f = a | 0, u = c | 0, a = i | 0, c = o | 0, i = r | 0, o = s | 0;
      const O = G.add3L(p, N, k);
      r = G.add3H(O, _, E, D), s = O | 0;
    }
    ({ h: r, l: s } = G.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: i, l: o } = G.add(this.Bh | 0, this.Bl | 0, i | 0, o | 0), { h: a, l: c } = G.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: f, l: u } = G.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0), { h: l, l: b } = G.add(this.Eh | 0, this.El | 0, l | 0, b | 0), { h, l: x } = G.add(this.Fh | 0, this.Fl | 0, h | 0, x | 0), { h: w, l: I } = G.add(this.Gh | 0, this.Gl | 0, w | 0, I | 0), { h: C, l: H } = G.add(this.Hh | 0, this.Hl | 0, C | 0, H | 0), this.set(r, s, i, o, a, c, f, u, l, b, h, x, w, I, C, H);
  }
  roundClean() {
    Ae.fill(0), Ee.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class d4 extends ys {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class g4 extends ys {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class b4 extends ys {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
We(() => new ys());
We(() => new d4());
We(() => new g4());
We(() => new b4());
function p4(t, e, n) {
  const s = Ey;
  if (C4(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Di.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var J;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(J || (J = {}));
const f0 = BigInt("0xffffffffffffffffffffffffffffffff"), x4 = BigInt(0);
BigInt("0x7fffffffffffffffffffffffffffffff");
BigInt("-170141183460469231731687303715884105728");
const u0 = (t) => {
  const e = jf(t);
  if (e < x4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > f0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${f0}`);
  return { type: J.UInt, value: e };
};
function h0(t) {
  for (const e in t)
    if (!D4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: J.Tuple, data: t };
}
const Bn = (t) => ({ type: J.StringASCII, data: t });
class w4 extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class y4 extends w4 {
  constructor(e) {
    super(e);
  }
}
function Zf(t) {
  const e = [];
  return e.push(jn(Bo(t.version, 1))), e.push(jn(t.hash160)), An(e);
}
function Xf(t) {
  const e = [], n = _o(t.content), r = n.byteLength;
  return e.push(jn(Bo(r, t.lengthPrefixBytes))), e.push(n), An(e);
}
function zt(t, e) {
  return An([t, e]);
}
function m4(t) {
  return new Uint8Array([t.type]);
}
function S4(t) {
  return t.type === J.OptionalNone ? new Uint8Array([t.type]) : zt(t.type, qn(t.value));
}
function A4(t) {
  const e = new Uint8Array(4);
  return ws(e, t.buffer.length, 0), zt(t.type, No(e, t.buffer));
}
function E4(t) {
  const e = Ff(yy(t.value, BigInt(Iy)), Rf);
  return zt(t.type, e);
}
function I4(t) {
  const e = Ff(t.value, Rf);
  return zt(t.type, e);
}
function v4(t) {
  return zt(t.type, Zf(t.address));
}
function L4(t) {
  return zt(t.type, No(Zf(t.address), Xf(t.contractName)));
}
function $4(t) {
  return zt(t.type, qn(t.value));
}
function M4(t) {
  const e = [], n = new Uint8Array(4);
  ws(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = qn(r);
    e.push(s);
  }
  return zt(t.type, An(e));
}
function B4(t) {
  const e = [], n = new Uint8Array(4);
  ws(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, i) => s.localeCompare(i));
  for (const s of r) {
    const i = p4(s);
    e.push(Xf(i));
    const o = qn(t.data[s]);
    e.push(o);
  }
  return zt(t.type, An(e));
}
function Qf(t, e) {
  const n = [], r = e == "ascii" ? Sy(t.data) : _o(t.data), s = new Uint8Array(4);
  return ws(s, r.length, 0), n.push(s), n.push(r), zt(t.type, An(n));
}
function _4(t) {
  return Qf(t, "ascii");
}
function N4(t) {
  return Qf(t, "utf8");
}
function qn(t) {
  switch (t.type) {
    case J.BoolTrue:
    case J.BoolFalse:
      return m4(t);
    case J.OptionalNone:
    case J.OptionalSome:
      return S4(t);
    case J.Buffer:
      return A4(t);
    case J.UInt:
      return I4(t);
    case J.Int:
      return E4(t);
    case J.PrincipalStandard:
      return v4(t);
    case J.PrincipalContract:
      return L4(t);
    case J.ResponseOk:
    case J.ResponseErr:
      return $4(t);
    case J.List:
      return M4(t);
    case J.Tuple:
      return B4(t);
    case J.StringASCII:
      return _4(t);
    case J.StringUTF8:
      return N4(t);
    default:
      throw new y4("Unable to serialize. Invalid Clarity Value.");
  }
}
const C4 = (t, e) => t ? _o(t).length > e : !1;
function D4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function H4(t) {
  const e = qn(t);
  return `0x${zf(e)}`;
}
const Un = (t) => {
  try {
    return us.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
}, U4 = ["store_write"], d0 = "/manifest.json", O4 = /* @__PURE__ */ new Set([4001, -31001]), T4 = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], Uo = (t) => typeof t == "string" && t.toLowerCase().includes("leather"), Wn = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), En = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, on = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, Ti = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), Oo = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((i) => Ti(i, r)) === s
  );
}, Jf = (t) => t ? Oo(En()).some(
  (e) => {
    var n;
    return e.id === t && (Wn(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, tu = () => {
  if (typeof window > "u")
    return;
  const t = En(), e = Oo(t).filter(
    (n) => {
      var r;
      return Wn(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = on(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of T4) {
    const r = on(t, n) ?? (t === window ? void 0 : on(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, eu = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = En(), n = on(e, t) ?? (e === window ? void 0 : on(window, t)) ?? ds(t);
  if (n)
    return n;
  if (Wn(t) || Jf(t))
    return tu();
}, k4 = (t) => {
  const e = En();
  if (!e)
    return [];
  const n = Oo(e), r = t.filter(
    (i) => !n.some((o) => Ti(o, i)) && !!on(e, i.id)
  );
  return n.map((i) => {
    const o = t.find((a) => Ti(i, a));
    return o != null && o.icon ? { ...i, icon: o.icon } : i;
  }).concat(r);
}, Jt = () => ({ isConnected: !1 }), P4 = ["blockstack-session", "blockstack"], nu = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of P4) {
      let e = null;
      try {
        e = window.localStorage.getItem(t);
      } catch {
        continue;
      }
      if (!e)
        continue;
      let n = !1;
      try {
        const r = JSON.parse(e);
        n = typeof (r == null ? void 0 : r.version) == "string" && r.version.length > 0;
      } catch {
        n = !1;
      }
      if (!n)
        try {
          window.localStorage.removeItem(t);
        } catch {
        }
    }
};
nu();
const j4 = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, rn = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, ki = (t, e = "mainnet") => {
  if (typeof t == "string") {
    const n = t.toLowerCase();
    if (n.includes("testnet") || n === "test")
      return "testnet";
    if (n.includes("mainnet") || n === "main")
      return "mainnet";
  }
  if (t && typeof t == "object") {
    const n = t;
    if (typeof n.network == "string")
      return ki(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return ki(r, e);
  }
  return e;
}, Pi = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return Un(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const i = Pi(s, e + 1);
      if (i)
        return i;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const n = t, r = [
    "address",
    "selectedAddress",
    "identityAddress",
    "stxAddress",
    "addresses",
    "accounts",
    "result",
    "profile",
    "authResponsePayload",
    "userData"
  ];
  for (const s of r) {
    if (!(s in n))
      continue;
    const i = Pi(n[s], e + 1);
    if (i)
      return i;
  }
  return typeof n.mainnet == "string" && Un(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Un(n.testnet) ? n.testnet.trim() : null;
}, g0 = (t) => {
  const e = rn(t);
  if (!e)
    return null;
  const n = j4(e);
  return /^[0-9a-f]{66}$/i.test(n) ? n : null;
}, ji = (t, e, n = 0) => {
  if (n > 8 || !t)
    return null;
  if (Array.isArray(t)) {
    for (const o of t) {
      const a = ji(o, e, n + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof t != "object")
    return e ? null : g0(t);
  const r = t, s = [r.address, r.stxAddress, r.selectedAddress].map((o) => rn(o)).find((o) => o && Un(o)), i = [r.publicKey, r.public_key, r.stxPublicKey].map((o) => g0(o)).find(Boolean);
  if (i && (!e || s && s === e))
    return i;
  for (const o of [
    "addresses",
    "accounts",
    "result",
    "data",
    "payload",
    "response",
    "params",
    "profile",
    "userData"
  ]) {
    if (!(o in r))
      continue;
    const a = ji(r[o], e, n + 1);
    if (a)
      return a;
  }
  return null;
}, F4 = (t) => {
  var i;
  const e = t.profile ?? {}, n = typeof e.stxAddress == "string" ? e.stxAddress : typeof ((i = e.stxAddress) == null ? void 0 : i.mainnet) == "string" ? e.stxAddress.mainnet : t.identityAddress, r = typeof n == "string" && Un(n) ? n.trim() : null;
  if (!r)
    return Jt();
  const s = zi(r);
  return s !== "mainnet" ? Jt() : {
    isConnected: !0,
    address: r,
    network: s
  };
}, z4 = (t, e = "mainnet") => {
  const n = Pi(t);
  if (!n)
    return Jt();
  const r = zi(n) ?? ki(t, e);
  if (r !== "mainnet")
    return Jt();
  const s = ji(t, n);
  return {
    isConnected: !0,
    address: n,
    network: r,
    ...s ? { publicKey: s } : {}
  };
}, To = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, ko = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && O4.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Wr = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = rn(n == null ? void 0 : n.message) ?? rn(e.message) ?? rn(e.error) ?? rn(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, ru = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Wr(e);
    if (e.status === "error")
      throw Wr(e.result ?? e);
  }
  return t;
}, Po = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return ru(r);
  } catch (r) {
    throw Wr(r);
  }
}, su = () => tu(), Yr = (t) => {
  var r, s;
  const e = Pt();
  if (Wn(e) || Jf(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = En() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === su();
}, b0 = async (t, e, n) => {
  if (!Yr(t))
    return Po(t, e, n);
  const r = su();
  if (!r)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  try {
    return ru(await r.request(e, n));
  } catch (s) {
    throw Wr(s);
  }
}, R4 = (t) => {
}, iu = (t, e = 0) => {
  if (e > 5 || t === null || typeof t > "u")
    return [];
  if (Array.isArray(t))
    return [...new Set(t.filter((r) => typeof r == "string"))];
  if (typeof t != "object")
    return [];
  const n = t;
  for (const r of ["supportedMethods", "methods", "result", "data"])
    if (r in n) {
      const s = iu(n[r], e + 1);
      if (s.length > 0)
        return s;
    }
  return [];
}, G4 = [
  "wallet_connect",
  "stx_requestAccounts",
  "connect",
  "getAddresses",
  "stx_getAddresses",
  "stx_getAccounts",
  "getAccounts",
  "wallet_getAccount",
  "requestAccounts"
], K4 = async (t) => {
  const e = Pt();
  if (Yr(t))
    return ["wallet_connect", "stx_getAccounts", "wallet_getAccount"];
  if (!Uo(e))
    return G4;
  const n = [
    "getAddresses",
    "stx_getAccounts",
    "stx_getAddresses",
    "stx_requestAccounts",
    "wallet_connect"
  ];
  try {
    const r = iu(await Po(t, "supportedMethods"));
    console.info("[wallet:connect]", {
      stage: "CAPABILITIES",
      provider: "leather",
      supportedMethods: r
    });
    const s = n.filter((i) => r.includes(i));
    return s.length > 0 ? s : n;
  } catch (r) {
    return console.info("[wallet:connect]", {
      stage: "CAPABILITIES_UNAVAILABLE",
      provider: "leather",
      message: r instanceof Error ? r.message : String(r)
    }), n;
  }
}, V4 = async (t) => {
  if (Yr(t))
    try {
      await b0(t, "wallet_disconnect");
    } catch {
    }
  const e = await K4(t);
  let n = null;
  for (const r of e)
    try {
      console.info("[wallet:connect]", { stage: "REQUEST", method: r });
      const s = await b0(t, r), i = z4(s);
      if (i.isConnected)
        return console.info("[wallet:connect]", {
          stage: "CONNECTED",
          method: r,
          hasPublicKey: !!i.publicKey
        }), Yr(t) && R4(i.address), i;
      console.info("[wallet:connect]", { stage: "EMPTY_RESPONSE", method: r });
    } catch (s) {
      n = s;
      const i = To(s);
      if ((i ? console.info : console.warn)("[wallet:connect]", {
        stage: "REQUEST_ERROR",
        method: r,
        code: s && typeof s == "object" && "code" in s ? s.code : void 0,
        message: s instanceof Error ? s.message : String(s)
      }), ko(s))
        return Jt();
      if (i)
        continue;
      throw s;
    }
  if (n)
    throw n;
  return Jt();
}, q4 = async (t, e) => {
  const n = new ts(U4, void 0, "", d0), r = new Tn({ appConfig: n });
  return new Promise((s) => {
    xy(
      {
        appDetails: {
          name: t.appName,
          icon: t.appIcon
        },
        manifestPath: d0,
        userSession: r,
        onFinish: (i) => {
          s(F4(i.userSession.loadUserData()));
        },
        onCancel: () => {
          s(Jt());
        }
      },
      e
    );
  });
}, W4 = (t, e = !0) => {
  if (t && typeof t != "string")
    return t;
  const n = typeof t == "string" ? t : Pt(), r = eu(n);
  return r ? (e && n && ql(n), r) : null;
}, Y4 = (t) => {
  if (typeof window > "u" || typeof document > "u")
    return Promise.resolve(null);
  const e = (t == null ? void 0 : t.persistSelection) ?? !0;
  return Cf(), new Promise((n) => {
    const r = document.createElement("connect-modal"), s = Pf, i = k4(s), o = document.body.style.overflow, a = () => {
      document.body.style.overflow = o, document.removeEventListener("keydown", c), r.remove();
    }, c = (f) => {
      f.key === "Escape" && (a(), n(null));
    };
    r.defaultProviders = s, r.installedProviders = i, r.persistSelection = e, r.callback = (f) => {
      const u = W4(f, e);
      console.info("[wallet:connect]", {
        stage: "PROVIDER_SELECTED",
        providerId: typeof f == "string" ? f : Pt() ?? "provider-object",
        resolved: !!u,
        requestBridge: typeof (u == null ? void 0 : u.request) == "function"
      }), a(), n(u);
    }, r.cancelCallback = () => {
      a(), n(null);
    }, document.body.style.overflow = "hidden", document.addEventListener("keydown", c), document.body.appendChild(r);
  });
}, Z4 = () => Pt(), ou = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = Pt(), e = t ? eu(t) : void 0;
  if (e)
    return e;
  const n = En() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, X4 = async (t) => {
  nu();
  const e = await Y4({});
  if (!e)
    return Jt();
  if (typeof e.request == "function")
    try {
      const n = await V4(e);
      if (n.isConnected)
        return n;
    } catch (n) {
      if (ko(n))
        return Jt();
      if (!To(n))
        throw n;
    }
  return q4(t, e);
}, Q4 = () => {
  const t = Pt();
  return Uo(t) ? "leather" : Wn(t) ? "xverse" : t ? String(t) : void 0;
}, J4 = async (t) => {
  const e = Qh("wallet_connect");
  _n({ journey: e, step: "open", outcome: "start" });
  try {
    const n = await X4(t);
    return n.isConnected && n.address ? (Ri(n.address, Q4()), Gi(n.network), _n({ journey: e, step: "authorize", outcome: "success" })) : _n({ journey: e, step: "authorize", outcome: "abandon" }), n;
  } catch (n) {
    throw _n({
      journey: e,
      step: "authorize",
      outcome: "error",
      errorCode: qh(n),
      error: n
    }), n;
  }
}, t3 = async () => {
  const t = ou();
  if (t && Uo(Pt()))
    for (const e of ["stx_disconnect", "wallet_disconnect", "disconnect", "deactivate"])
      try {
        await Po(t, e);
        break;
      } catch (n) {
        if (ko(n) || To(n))
          continue;
      }
  wy(), Wl(), Ri(null), Gi(null), _n({ flow: "wallet_connect", step: "disconnect", outcome: "info" });
}, e3 = (t) => {
  const e = zh(), n = () => {
    e.clear();
  }, r = () => {
    const o = e.load();
    return o.isConnected && o.address && (Ri(o.address), Gi(o.network)), o;
  };
  return {
    connect: async () => {
      const o = r(), a = await J4({
        appName: t.appName,
        appIcon: t.appIcon
      });
      return a.isConnected ? (e.save(a), a) : o.isConnected ? o : a;
    },
    disconnect: async () => {
      await t3(), n();
    },
    getSession: r
  };
}, n3 = "xtrata.xyz/manage", r3 = "Collection studio sign-in; no spending permission", s3 = (t) => t === "mainnet" ? 1 : 2147483648, i3 = (t) => ({
  domain: h0({
    name: Bn(n3),
    version: Bn("1"),
    "chain-id": u0(s3(t.network))
  }),
  message: h0({
    purpose: Bn(r3),
    address: Bn(t.address),
    nonce: Bn(t.nonce),
    expires: u0(t.expires)
  })
}), o3 = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), p0 = (t) => H4(t).replace(/^0x/, ""), x0 = "This wallet cannot sign messages. Try Xverse or Leather.", w0 = (t) => typeof (t == null ? void 0 : t.request) == "function", y0 = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", a3 = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, c3 = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function l3(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: p0(e.message),
    domain: p0(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function f3(t, e) {
  const n = await uy({
    domain: e.domain,
    message: e.message,
    network: ry(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? o3()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function u3(t) {
  var s, i;
  const e = Z4() || "", n = /xverse/i.test(e);
  let r = ou();
  if (n && !y0(r)) {
    const o = window;
    r = ((s = o.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((i = o.xverseProviders) == null ? void 0 : i.StacksProvider);
  }
  if (y0(r))
    try {
      return await f3(r, t);
    } catch (o) {
      if (n || !w0(r) || !c3(o)) throw o;
    }
  if (!n && w0(r))
    try {
      return await l3(r, t);
    } catch (o) {
      throw a3(o) ? new Error(x0) : o;
    }
  throw new Error(x0);
}
const jo = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-v3-2-3::xtrata-inscription", h3 = "SP3JB6BCKV14CG25NF017CR7KRVSM8RAGHB52DWHX.xtrata-collection-audionauts-1-3c855746", d3 = (t) => "0x01" + BigInt(t).toString(16).padStart(32, "0"), g3 = (t) => {
  if (typeof t != "string") return null;
  const e = /^u(\d+)$/.exec(t.trim());
  if (!e) return null;
  const n = Number(e[1]);
  return Number.isSafeInteger(n) ? n : null;
}, b3 = (t) => typeof t == "string" && t.toLowerCase().startsWith("0x0a"), au = (t) => t.replace(/\/$/, "");
async function p3(t, e = {}) {
  var f;
  const n = au(e.hiroBase ?? "/hiro/mainnet"), r = e.fetchImpl ?? fetch, s = e.maxHeld ?? 1e3, i = 50, o = [];
  let a = 0, c = !1;
  for (; o.length < s; ) {
    const u = `${n}/extended/v1/tokens/nft/holdings?principal=${encodeURIComponent(t)}&asset_identifiers=${encodeURIComponent(jo)}&limit=${i}&offset=${a}`, l = await r(u, { headers: { Accept: "application/json" }, signal: e.signal });
    if (!l.ok) throw new Error(`Holdings lookup failed (HTTP ${l.status}).`);
    const b = await l.json(), h = b.results ?? [];
    for (const w of h) {
      const I = g3((f = w == null ? void 0 : w.value) == null ? void 0 : f.repr);
      I !== null && o.push(I);
    }
    const x = Number(b.total ?? h.length);
    if (a += i, h.length < i || a >= x) break;
    o.length >= s && (c = !0);
  }
  return { ids: o, truncated: c };
}
async function x3(t, e, n = {}) {
  const r = au(n.hiroBase ?? "/hiro/mainnet"), s = n.fetchImpl ?? fetch, [i, o] = h3.split("."), a = await s(
    `${r}/v2/contracts/call-read/${i}/${o}/get-token-mint-context`,
    {
      method: "POST",
      headers: { "content-type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ sender: e, arguments: [d3(t)] }),
      signal: n.signal
    }
  );
  if (!a.ok) throw new Error(`Collection lookup failed (HTTP ${a.status}).`);
  const c = await a.json();
  if (c.okay === !1) throw new Error("Collection lookup was rejected.");
  return b3(c.result);
}
const w3 = 111, y3 = jo.split("::")[0], m3 = (t) => {
  if (typeof t != "string") return null;
  const e = /data-edition\s*=\s*["'](\d{1,3})["']/i.exec(t) ?? /<title>\s*Audionaut\s+(\d{1,3})\s*<\/title>/i.exec(t);
  if (!e) return null;
  const n = Number(e[1]);
  return Number.isInteger(n) && n >= 1 && n <= w3 ? n : null;
}, m0 = /* @__PURE__ */ new Map();
async function cu(t, e = {}) {
  const n = m0.get(t);
  if (n !== void 0) return n;
  try {
    const s = await (e.fetchImpl ?? fetch)(`/i/${t}?contractId=${encodeURIComponent(y3)}&network=mainnet`, {
      headers: { Accept: "text/html" },
      signal: e.signal
    });
    if (!s.ok) return null;
    const i = m3(await s.text());
    return i !== null && m0.set(t, i), i;
  } catch {
    return null;
  }
}
async function S3(t, e = {}) {
  try {
    const { ids: n } = await p3(t, e), r = Math.max(1, e.concurrency ?? 8), s = [];
    for (let o = 0; o < n.length; o += r) {
      const a = n.slice(o, o + r), c = await Promise.all(a.map((f) => x3(f, t, e)));
      a.forEach((f, u) => c[u] && s.push(f));
    }
    if (!s.length) return null;
    const i = await Promise.all(
      s.map(async (o) => ({ tokenId: o, edition: await cu(o, e) }))
    );
    return i.sort((o, a) => (o.edition ?? 1 / 0) - (a.edition ?? 1 / 0) || o.tokenId - a.tokenId), i[0];
  } catch {
    return null;
  }
}
const lu = ["ion", "flare", "luna", "genesis", "synthwave", "prism", "neon", "voyager", "ranger", "sentinel"], A3 = { ion: !1, flare: !1, luna: !1, genesis: !0, synthwave: !0, prism: !0, neon: !0, voyager: !1, ranger: !1, sentinel: !1 }, E3 = ["", "sepia(.28) contrast(.95) brightness(.88)", "saturate(.6) brightness(1.22)", "saturate(1.2) contrast(1.1)", "saturate(1.65) contrast(1.15)", "saturate(.65) contrast(.86) brightness(.9)", "saturate(.4) contrast(1.4) brightness(1.18)"], I3 = { voyager: [[0.4825, 84e-4], [0.5367, 0.01], [0.5797, 0.0171], [0.5905, 0.0239], [0.5997, 0.0435], [0.6148, 0.0466], [0.6571, 0.0634], [0.7017, 0.0873], [0.7337, 0.1089], [0.7978, 0.181], [0.825, 0.2201], [0.8417, 0.2512], [0.8573, 0.2548], [0.8704, 0.2647], [0.8824, 0.2855], [0.8888, 0.3102], [0.9131, 0.3146], [0.9282, 0.3218], [0.939, 0.3349], [0.9438, 0.3469], [0.9581, 0.3573], [0.9653, 0.3692], [0.9701, 0.3836], [0.9765, 0.429], [0.9749, 0.4992], [0.9701, 0.5247], [0.9621, 0.5447], [0.9537, 0.5546], [0.943, 0.5606], [0.9342, 0.5782], [0.9242, 0.5873], [0.9091, 0.5929], [0.8884, 0.5953], [0.8724, 0.6017], [0.8561, 0.6395], [0.864, 0.6451], [0.868, 0.6539], [0.8732, 0.6567], [0.8808, 0.6659], [0.8848, 0.6794], [0.8856, 0.6986], [0.8832, 0.7129], [0.8784, 0.7241], [0.8644, 0.7428], [0.8509, 0.75], [0.8274, 0.752], [0.825, 0.7648], [0.8353, 0.7751], [0.8409, 0.7847], [0.8449, 0.8166], [0.8441, 0.8413], [0.8409, 0.8573], [0.8282, 0.8788], [0.8086, 0.8975], [0.7823, 0.9151], [0.7376, 0.9366], [0.6986, 0.9502], [0.6547, 0.9613], [0.6013, 0.9701], [0.5454, 0.9749], [0.5132, 0.9753], [0.4713, 0.9757], [0.4043, 0.9709], [0.3644, 0.9653], [0.3086, 0.9526], [0.2592, 0.9358], [0.2297, 0.9223], [0.1954, 0.9015], [0.1766, 0.886], [0.1655, 0.8732], [0.1583, 0.8605], [0.1551, 0.8493], [0.1535, 0.8325], [0.1551, 0.7943], [0.1607, 0.7783], [0.1726, 0.7648], [0.1711, 0.7528], [0.1459, 0.75], [0.134, 0.7436], [0.1216, 0.7297], [0.1168, 0.7209], [0.112, 0.7049], [0.1112, 0.689], [0.1152, 0.6699], [0.1192, 0.6627], [0.1304, 0.6539], [0.1336, 0.6459], [0.1423, 0.6403], [0.1416, 0.6372], [0.1252, 0.6009], [0.11, 0.5953], [0.0861, 0.5921], [0.0742, 0.5873], [0.061, 0.5742], [0.0554, 0.5606], [0.0462, 0.5554], [0.0387, 0.5478], [0.0323, 0.5367], [0.0283, 0.5247], [0.0219, 0.4825], [0.0211, 0.4569], [0.0235, 0.4123], [0.0275, 0.3876], [0.0371, 0.362], [0.0462, 0.3521], [0.0546, 0.3469], [0.0594, 0.3349], [0.071, 0.321], [0.0853, 0.3146], [0.1096, 0.3102], [0.1144, 0.2895], [0.1272, 0.2656], [0.1364, 0.2572], [0.1567, 0.2496], [0.1726, 0.2185], [0.1886, 0.1946], [0.2548, 0.118], [0.2735, 0.1017], [0.3142, 0.0762], [0.3644, 0.053], [0.3987, 0.0435], [0.4071, 0.0255], [0.4163, 0.0179], [0.449, 0.0116], [0.4825, 84e-4]], ranger: [[0.4864, 0.0108], [0.5136, 0.0108], [0.5375, 0.014], [0.5435, 0.0191], [0.5486, 0.0283], [0.5734, 0.0347], [0.6029, 0.0466], [0.6196, 0.0586], [0.6627, 0.0794], [0.7049, 0.1057], [0.7408, 0.1336], [0.7675, 0.1595], [0.7883, 0.1842], [0.8417, 0.2376], [0.8561, 0.2584], [0.8589, 0.2651], [0.8648, 0.2568], [0.8648, 0.248], [0.868, 0.2368], [0.8624, 0.1547], [0.8553, 0.1459], [0.8521, 0.138], [0.8481, 0.0893], [0.8489, 0.0742], [0.8545, 0.063], [0.862, 0.0562], [0.8724, 0.0522], [0.8828, 0.0522], [0.89, 0.0546], [0.9007, 0.0638], [0.9063, 0.0766], [0.9103, 0.138], [0.9039, 0.1507], [0.9039, 0.1643], [0.9095, 0.236], [0.9127, 0.2416], [0.9135, 0.248], [0.9214, 0.2536], [0.9326, 0.2759], [0.943, 0.3126], [0.9462, 0.3357], [0.9462, 0.3541], [0.9422, 0.3724], [0.9374, 0.382], [0.9238, 0.3923], [0.9238, 0.3963], [0.9246, 0.4027], [0.9462, 0.4195], [0.9534, 0.4354], [0.9573, 0.4506], [0.9621, 0.4928], [0.9621, 0.5287], [0.9581, 0.563], [0.9542, 0.5782], [0.9478, 0.5893], [0.9438, 0.6029], [0.933, 0.616], [0.9191, 0.6268], [0.9159, 0.6427], [0.9031, 0.6675], [0.8848, 0.6914], [0.8648, 0.7113], [0.8624, 0.7321], [0.8553, 0.7504], [0.8381, 0.7699], [0.8266, 0.7783], [0.817, 0.807], [0.8066, 0.8254], [0.7939, 0.8405], [0.7671, 0.8664], [0.736, 0.892], [0.701, 0.9167], [0.6475, 0.9478], [0.5861, 0.9765], [0.5598, 0.9845], [0.5191, 0.99], [0.4705, 0.9892], [0.4266, 0.9813], [0.3979, 0.9701], [0.3485, 0.9462], [0.3118, 0.9254], [0.264, 0.8927], [0.2265, 0.8616], [0.1966, 0.8309], [0.1838, 0.8102], [0.1726, 0.7783], [0.1627, 0.7715], [0.1495, 0.7584], [0.1423, 0.748], [0.1368, 0.7321], [0.1344, 0.7113], [0.1096, 0.6858], [0.0961, 0.6675], [0.0841, 0.6451], [0.0801, 0.6268], [0.0686, 0.6184], [0.0562, 0.6045], [0.0427, 0.5702], [0.0379, 0.5407], [0.0371, 0.4896], [0.0395, 0.4633], [0.0443, 0.4402], [0.053, 0.4195], [0.0746, 0.4027], [0.077, 0.3844], [0.0857, 0.3652], [0.1001, 0.3421], [0.1176, 0.3206], [0.128, 0.2751], [0.1376, 0.2592], [0.1543, 0.2392], [0.2125, 0.1826], [0.2317, 0.1595], [0.2488, 0.1423], [0.2943, 0.1057], [0.3254, 0.0857], [0.3796, 0.0586], [0.3891, 0.0506], [0.4035, 0.0435], [0.4314, 0.0331], [0.4514, 0.0283], [0.4557, 0.0199], [0.4625, 0.014], [0.4864, 0.0108]], sentinel: [[0.4115, 92e-4], [0.5766, 92e-4], [0.6045, 0.0108], [0.6085, 0.0124], [0.6308, 0.0347], [0.6738, 0.0506], [0.7321, 0.0777], [0.8269, 0.1663], [0.8429, 0.1679], [0.8481, 0.1722], [0.8951, 0.2464], [0.9135, 0.2791], [0.9167, 0.319], [0.9386, 0.3337], [0.9454, 0.3477], [0.9589, 0.3604], [0.9629, 0.3692], [0.9781, 0.3916], [0.9829, 0.4107], [0.9868, 0.4458], [0.9876, 0.4904], [0.9852, 0.5207], [0.9805, 0.5494], [0.9749, 0.5654], [0.9661, 0.575], [0.9557, 0.5909], [0.9454, 0.6005], [0.939, 0.626], [0.9206, 0.642], [0.9095, 0.7185], [0.8497, 0.7966], [0.8461, 0.8002], [0.8341, 0.8042], [0.8313, 0.807], [0.8154, 0.8389], [0.8062, 0.8473], [0.685, 0.9382], [0.6818, 0.9398], [0.6691, 0.9382], [0.6085, 0.9741], [0.5869, 0.9757], [0.5, 0.9773], [0.3923, 0.9749], [0.3293, 0.9382], [0.315, 0.939], [0.252, 0.8927], [0.183, 0.8389], [0.1671, 0.8062], [0.1495, 0.7974], [0.0897, 0.7193], [0.0825, 0.6802], [0.0785, 0.642], [0.0594, 0.626], [0.053, 0.5997], [0.0427, 0.5901], [0.0339, 0.5766], [0.0251, 0.567], [0.0179, 0.5471], [0.0116, 0.4952], [0.0116, 0.4466], [0.0155, 0.4123], [0.0211, 0.3907], [0.0299, 0.3788], [0.0403, 0.3597], [0.0478, 0.3513], [0.053, 0.3485], [0.0578, 0.3365], [0.0817, 0.319], [0.0849, 0.2799], [0.1049, 0.244], [0.1511, 0.1714], [0.1579, 0.1671], [0.1714, 0.1663], [0.2687, 0.0762], [0.327, 0.0498], [0.3676, 0.0347], [0.3931, 0.0108], [0.4115, 92e-4]] }, v3 = [
  [0, 0, 0, "Ion"],
  [1, 0, 0, "Ember"],
  [2, 0, 0, "Luna"],
  [3, 0, 0, "Genesis"],
  [4, 0, 0, "Mirage"],
  [5, 0, 0, "Prism"],
  [0, 325, 0, "Echo"],
  [2, 0, 0, "Vesper"],
  [1, 170, 0, "Nova"],
  [6, 215, 0, "Circuit"],
  [0, 205, 0, "Sol"],
  [2, 0, 0, "Drift"],
  [1, 171, 1, "Altair"],
  [7, 46, 2, "Andromeda"],
  [4, 234, 3, "Aphelion"],
  [6, 178, 4, "Apollo"],
  [8, 195, 2, "Aquila"],
  [0, 211, 5, "Arcturus"],
  [5, 183, 3, "Ariel"],
  [3, 52, 2, "Artemis"],
  [2, 195, 3, "Astra"],
  [9, 46, 2, "Atlas"],
  [1, 0, 3, "Aurora"],
  [7, 286, 5, "Axiom"],
  [4, 323, 2, "Beacon"],
  [6, 116, 2, "Bellatrix"],
  [8, 24, 6, "Borealis"],
  [0, 91, 1, "Caelum"],
  [5, 272, 2, "Callisto"],
  [3, 350, 4, "Calypso"],
  [2, 24, 4, "Capella"],
  [9, 286, 4, "Cassiopeia"],
  [1, 195, 3, "Castor"],
  [7, 337, 5, "Celeste"],
  [4, 290, 2, "Ceres"],
  [6, 244, 5, "Charon"],
  [8, 219, 4, "Comet"],
  [0, 142, 6, "Cosmo"],
  [5, 239, 2, "Cygnus"],
  [3, 118, 4, "Delta"],
  [2, 219, 6, "Deneb"],
  [9, 337, 2, "Dione"],
  [1, 22, 4, "Eclipse"],
  [7, 160, 6, "Electra"],
  [4, 172, 1, "Elara"],
  [6, 275, 3, "Enceladus"],
  [8, 46, 4, "Equinox"],
  [0, 325, 3, "Eris"],
  [5, 121, 1, "Europa"],
  [3, 149, 4, "Eventide"],
  [2, 46, 4, "Faraday"],
  [9, 160, 6, "Fathom"],
  [1, 262, 5, "Flux"],
  [7, 249, 6, "Gemini"],
  [4, 110, 2, "Halley"],
  [6, 104, 6, "Helios"],
  [8, 286, 2, "Horizon"],
  [0, 54, 3, "Hyperion"],
  [5, 59, 3, "Iapetus"],
  [3, 338, 4, "Indra"],
  [2, 286, 6, "Io"],
  [9, 249, 1, "Iris"],
  [1, 313, 4, "Juno"],
  [7, 216, 2, "Kepler"],
  [4, 238, 5, "Lyra"],
  [6, 299, 2, "Magnetar"],
  [8, 337, 3, "Maia"],
  [0, 21, 2, "Meridian"],
  [5, 187, 2, "Meteor"],
  [3, 173, 4, "Mira"],
  [2, 337, 1, "Nebula"],
  [9, 216, 1, "Neptune"],
  [1, 136, 6, "Nix"],
  [7, 98, 4, "Oberon"],
  [4, 269, 1, "Odyssey"],
  [6, 126, 5, "Orion"],
  [8, 160, 2, "Osiris"],
  [0, 263, 2, "Parallax"],
  [5, 218, 5, "Pegasus"],
  [3, 0, 2, "Perseus"],
  [2, 160, 5, "Phobos"],
  [9, 98, 4, "Phoenix"],
  [1, 225, 2, "Pioneer"],
  [7, 36, 2, "Polaris"],
  [4, 98, 4, "Pollux"],
  [6, 6, 4, "Proteus"],
  [8, 249, 2, "Pulsar"],
  [0, 201, 4, "Quantum"],
  [5, 47, 1, "Quasar"],
  [3, 240, 6, "Rhea"],
  [2, 249, 3, "Rigel"],
  [9, 36, 5, "Sagan"],
  [1, 192, 5, "Selene"],
  [7, 164, 2, "Sirius"],
  [4, 293, 5, "Solstice"],
  [6, 57, 6, "Sonar"],
  [8, 216, 5, "Sputnik"],
  [0, 329, 4, "Stratos"],
  [5, 242, 2, "Talos"],
  [3, 291, 6, "Tethys"],
  [2, 216, 2, "Titan"],
  [9, 164, 2, "Triton"],
  [1, 74, 3, "Umbra"],
  [7, 195, 3, "Vega"],
  [4, 120, 2, "Vector"],
  [6, 240, 4, "Vega-Prime"],
  [8, 98, 1, "Vela"],
  [0, 0, 6, "Venus"],
  [5, 69, 3, "Vertex"],
  [3, 114, 6, "Zenith"],
  [2, 98, 1, "Zephyr"]
], L3 = jo.split("::")[0], $3 = 3059, M3 = `/i/${$3}?contractId=${encodeURIComponent(L3)}&network=mainnet`, ei = '<script type="application/json" id="audionauts-helmets-v1">', B3 = (t) => {
  if (typeof t != "string") return null;
  const e = t.indexOf(ei);
  if (e < 0) return null;
  const n = t.indexOf("<\/script>", e + ei.length);
  if (n < 0) return null;
  try {
    const r = JSON.parse(t.slice(e + ei.length, n));
    if (r.format !== "audionauts-helmets-v1" || !r.assets) return null;
    const s = {};
    for (const i of lu) {
      const o = r.assets[`${i}.webp`];
      if (!o || o.mime !== "image/webp" || typeof o.base64 != "string") return null;
      s[i] = `data:image/webp;base64,${o.base64}`;
    }
    return s;
  } catch {
    return null;
  }
};
function fu(t) {
  const e = Number.isInteger(t) ? v3[t - 1] : void 0;
  if (!e) return null;
  const [n, r, s, i] = e, o = lu[n], a = E3[s] ?? "", c = I3[o];
  return {
    asset: o,
    name: i,
    filter: `hue-rotate(${r}deg)${a ? ` ${a}` : ""}`,
    clipPath: c ? `polygon(${c.map(([f, u]) => `${+(f * 100).toFixed(2)}% ${+(u * 100).toFixed(2)}%`).join(",")})` : void 0,
    pixel: !!A3[o]
  };
}
let vr;
function _3(t) {
  return vr || (vr = (t.fetchImpl ?? fetch)(M3, { headers: { Accept: "text/html" }, signal: t.signal }).then(async (n) => n.ok ? B3(await n.text()) : null).catch(() => null).then((n) => (n || (vr = void 0), n))), vr;
}
async function N3(t, e = {}) {
  const n = fu(t);
  if (!n) return null;
  const r = await _3(e), s = r == null ? void 0 : r[n.asset];
  if (!s) return null;
  const { asset: i, ...o } = n;
  return { ...o, src: s };
}
function C3({ isEnabled: t, reducedMotion: e }) {
  let n, r, s, i, o, a, c = !1;
  const f = (g) => 440 * Math.pow(2, (g - 69) / 12);
  function u(g, A) {
    const y = n.sampleRate, B = Math.ceil(y * g), L = n.createBuffer(2, B, y);
    for (let $ = 0; $ < 2; $++) {
      const _ = L.getChannelData($);
      let p = 0;
      for (let E = 0; E < B; E++)
        p += (Math.random() * 2 - 1 - p) * 0.45, _[E] = p * Math.pow(1 - E / B, A);
    }
    return L;
  }
  function l() {
    if (!t()) return !1;
    try {
      if (!c) {
        const g = window.AudioContext || window.webkitAudioContext;
        if (!g) return !1;
        n = new g(), r = n.createGain(), r.gain.value = 0.8;
        const A = n.createDynamicsCompressor();
        A.threshold.value = -16, A.knee.value = 12, A.ratio.value = 6, A.attack.value = 4e-3, A.release.value = 0.22, r.connect(A), A.connect(n.destination), i = n.createGain(), i.connect(r), o = n.createGain();
        const y = n.createConvolver();
        y.buffer = u(2.6, 2.4);
        const B = n.createGain();
        B.gain.value = 0.6, o.connect(y), y.connect(B), B.connect(r), a = n.createGain();
        const L = n.createDelay(1);
        L.delayTime.value = 0.3;
        const $ = n.createGain();
        $.gain.value = 0.42;
        const _ = n.createBiquadFilter();
        _.type = "lowpass", _.frequency.value = 2600;
        const p = n.createGain();
        p.gain.value = 0.5, a.connect(L), L.connect(_), _.connect($), $.connect(L), _.connect(p), p.connect(r), s = n.createBuffer(1, Math.ceil(n.sampleRate * 2), n.sampleRate);
        const E = s.getChannelData(0);
        for (let N = 0; N < E.length; N++) E[N] = Math.random() * 2 - 1;
        c = !0;
      }
      return n.state === "suspended" && n.resume().catch(() => {
      }), !0;
    } catch {
      return !1;
    }
  }
  function b(g, A = 0.2, y = 0) {
    if (g.connect(i), A) {
      const B = n.createGain();
      B.gain.value = A, g.connect(B), B.connect(o);
    }
    if (y) {
      const B = n.createGain();
      B.gain.value = y, g.connect(B), B.connect(a);
    }
  }
  function h(g, ...A) {
    g.onended = () => {
      try {
        g.disconnect();
      } catch {
      }
      for (const y of A)
        try {
          y.disconnect();
        } catch {
        }
    };
  }
  function x(g, A, y, B, L = {}) {
    const { type: $ = "sawtooth", voices: _ = 3, spread: p = 12, cut0: E = 600, cut1: N = 3e3, q: D = 3, attack: k = 0.012, release: O = 0.18, reverb: rt = 0.25, echo: Bt = 0, glide: Rt = 0 } = L, m = n.createBiquadFilter();
    m.type = "lowpass", m.Q.value = D, m.frequency.setValueAtTime(E, g), m.frequency.exponentialRampToValueAtTime(Math.max(40, N), g + y);
    const M = n.createGain();
    M.gain.setValueAtTime(1e-4, g), M.gain.linearRampToValueAtTime(B, g + k), M.gain.setValueAtTime(B, g + Math.max(k, y - 0.02)), M.gain.exponentialRampToValueAtTime(1e-4, g + y + O), m.connect(M), b(M, rt, Bt);
    let Y;
    for (let Z = 0; Z < _; Z++) {
      const K = n.createOscillator();
      K.type = $, K.detune.value = (Z - (_ - 1) / 2) * p, K.frequency.setValueAtTime(A, g), Rt && K.frequency.exponentialRampToValueAtTime(Math.max(20, A * Rt), g + y);
      const tt = n.createGain();
      tt.gain.value = 1 / _, K.connect(tt), tt.connect(m), K.start(g), K.stop(g + y + O + 0.05), Y = K;
    }
    Y && h(Y, m, M);
  }
  function w(g, A, y, B, L, $ = {}) {
    const { type: _ = "sawtooth", reverb: p = 0.3, echo: E = 0.25, q: N = 6, cut: D = 3500 } = $, k = n.createOscillator(), O = n.createBiquadFilter(), rt = n.createGain();
    k.type = _, k.frequency.setValueAtTime(A, g), k.frequency.exponentialRampToValueAtTime(Math.max(20, y), g + B), O.type = "lowpass", O.Q.value = N, O.frequency.setValueAtTime(D, g), O.frequency.exponentialRampToValueAtTime(Math.max(120, D * 0.15), g + B), rt.gain.setValueAtTime(1e-4, g), rt.gain.linearRampToValueAtTime(L, g + 4e-3), rt.gain.exponentialRampToValueAtTime(1e-4, g + B), k.connect(O), O.connect(rt), b(rt, p, E), k.start(g), k.stop(g + B + 0.03), h(k, O, rt);
  }
  function I(g, A, y, B, L) {
    const $ = n.createOscillator(), _ = n.createGain();
    $.type = "sine", $.frequency.setValueAtTime(A, g), $.frequency.exponentialRampToValueAtTime(Math.max(18, y), g + B), _.gain.setValueAtTime(1e-4, g), _.gain.linearRampToValueAtTime(L, g + 0.01), _.gain.exponentialRampToValueAtTime(1e-4, g + B), $.connect(_), b(_, 0.04, 0), $.start(g), $.stop(g + B + 0.03), h($, _);
  }
  function C(g, A, y, B, L, $ = "bandpass", _ = 0.9, p = 0.3) {
    const E = n.createBufferSource(), N = n.createBiquadFilter(), D = n.createGain();
    E.buffer = s, E.loop = !0, N.type = $, N.Q.value = _, N.frequency.setValueAtTime(B, g), N.frequency.exponentialRampToValueAtTime(Math.max(40, L), g + A), D.gain.setValueAtTime(1e-4, g), D.gain.linearRampToValueAtTime(y, g + Math.min(0.12, A * 0.25)), D.gain.exponentialRampToValueAtTime(1e-4, g + A), E.connect(N), N.connect(D), b(D, p, 0), E.start(g), E.stop(g + A + 0.03), h(E, N, D);
  }
  function H(g, A, y, B, L = {}) {
    A.forEach(
      ($, _) => x(g + _ * y, f($), y * 0.9, B, { cut0: 3400, cut1: 600, q: 6, spread: 10, release: 0.1, reverb: 0.3, echo: 0.4, ...L })
    );
  }
  return {
    resume: l,
    mute(g) {
      c && (r.gain.cancelScheduledValues(n.currentTime), r.gain.setTargetAtTime(g ? 0 : 0.8, n.currentTime, 0.025));
    },
    // Sound switched on: a quick power-up arpeggio.
    powerOn() {
      if (!l()) return;
      const g = n.currentTime;
      H(g, [57, 64, 69, 76], 0.07, 0.07, { echo: 0.5 }), w(g + 0.28, 600, 2800, 0.22, 0.05);
    },
    // Light changes colour: one short, distinct voice per colour.
    lamp(g) {
      if (!l()) return;
      const A = n.currentTime;
      g === "red" ? (w(A, 190, 150, 0.09, 0.08, { type: "square", cut: 1400, echo: 0.1 }), w(A + 0.13, 190, 140, 0.1, 0.08, { type: "square", cut: 1400, echo: 0.1 }), I(A, 70, 40, 0.25, 0.3)) : g === "amber" ? w(A, 520, 700, 0.09, 0.28, { type: "triangle", cut: 4200, echo: 0.3 }) : (w(A, 880, 1320, 0.1, 0.2, { type: "triangle", cut: 6e3, echo: 0.4 }), w(A + 0.1, 1320, 1760, 0.14, 0.18, { type: "triangle", cut: 6e3, echo: 0.4 }));
    },
    // Scanner data blip (called once per scan stage).
    beep(g = 880, A = 0.08, y = 0.08) {
      l() && w(n.currentTime, g * 1.3, g * 2.4, A, y * 3.4, { type: "square", cut: 5200, q: 3, echo: 0.35 });
    },
    // Orange: identity check. Pulsing minor arpeggio over a throbbing bass, with a rising shimmer.
    scan() {
      if (!l()) return;
      const g = n.currentTime, A = [57, 60, 64, 69, 64, 60, 57, 64];
      for (let y = 0; y < 16; y++)
        x(g + 0.05 + y * 0.11, f(A[y % 8] + (y >= 8 ? 12 : 0)), 0.1, 0.055 + y * 3e-3, { cut0: 3300, cut1: 500, q: 7, spread: 9, release: 0.1, reverb: 0.3, echo: 0.4 });
      for (let y = 0; y < 4; y++)
        x(g + y * 0.44, f(33), 0.3, 0.14, { voices: 2, spread: 6, cut0: 420, cut1: 130, q: 2, reverb: 0.1, release: 0.12 }), I(g + y * 0.44, 55, 41, 0.3, 0.22);
      C(g, 1.7, 0.05, 700, 6500, "bandpass", 2, 0.3);
    },
    // Green: access granted.
    success() {
      if (!l()) return;
      const g = n.currentTime;
      [60, 64, 67, 71].forEach((A) => x(g, f(A), 0.55, 0.065, { voices: 4, spread: 16, cut0: 900, cut1: 5200, q: 2, attack: 0.015, release: 0.7, reverb: 0.5, echo: 0.3 })), x(g, f(36), 0.6, 0.15, { voices: 2, spread: 5, cut0: 300, cut1: 200, q: 1, reverb: 0.1, release: 0.2 }), I(g, 65, 42, 0.5, 0.28), H(g + 0.1, [72, 76, 79, 84], 0.085, 0.07, { cut0: 4200, cut1: 1200, q: 4, echo: 0.5 }), w(g, 900, 5200, 0.3, 0.035, { cut: 9e3, q: 2 });
    },
    // Red fault.
    deny() {
      if (!l()) return;
      const g = n.currentTime;
      w(g, 520, 90, 0.45, 0.12, { cut: 2600, q: 8, echo: 0.1 }), w(g + 0.14, 400, 70, 0.4, 0.09, { type: "square", cut: 1800, q: 6, echo: 0.1 }), I(g, 72, 34, 0.55, 0.32);
    },
    // Orange: handwheel servo whine + ratchet clicks.
    wheel() {
      if (!l() || e()) return;
      const g = n.currentTime;
      w(g, 110, 520, 1, 0.055, { type: "triangle", cut: 2800, q: 10, reverb: 0.3, echo: 0.2 }), w(g + 0.05, 220, 1040, 0.95, 0.022, { type: "square", cut: 3200, q: 8, reverb: 0.3, echo: 0.3 }), C(g, 1, 0.1, 500, 2400, "bandpass", 1.4, 0.25);
      for (let A = 0; A < 18; A++) {
        const y = A / 18;
        C(g + 0.025 + 0.93 * y * y, 0.04, 0.09, 2300 + A * 40, 2300 + A * 40, "highpass", 0.7, 0.12);
      }
      I(g, 72, 46, 1, 0.18);
    },
    // Steam vent: air + a short falling zap.
    hiss() {
      if (!l() || e()) return;
      const g = n.currentTime;
      C(g, 1.2, 0.2, 1800, 7e3, "bandpass", 0.9, 0.35), w(g, 2600, 320, 0.9, 0.018, { type: "sawtooth", cut: 5e3, q: 2 });
    },
    // Mechanical thunk: sub + noise + relay blip.
    clunk(g = 1) {
      if (!l()) return;
      const A = n.currentTime;
      I(A, 95, 36, 0.35, 0.5 * g), C(A, 0.18, 0.32 * g, 1500, 300, "lowpass", 0.8, 0.25), w(A, 1200, 300, 0.07, 0.08 * g, { type: "square", cut: 4e3, echo: 0.15, reverb: 0.2 });
    },
    // Green: fully unlocked.
    portal() {
      if (!l()) return;
      const g = n.currentTime;
      [53, 57, 60, 64].forEach((A) => x(g, f(A), 1.4, 0.055, { voices: 4, spread: 18, cut0: 500, cut1: 4200, q: 2, attack: 0.05, release: 1.2, reverb: 0.6, echo: 0.25 })), x(g, f(29), 1, 0.18, { voices: 2, spread: 5, cut0: 420, cut1: 140, q: 2, reverb: 0.15, release: 0.3 }), I(g, 43.7, 40, 1, 0.28), H(g + 0.12, [69, 72, 77, 81, 84, 81, 77, 72], 0.08, 0.05, { cut0: 3800, cut1: 900, q: 5, echo: 0.5, reverb: 0.45 }), w(g, 300, 3800, 0.6, 0.028, { cut: 8e3, q: 3 });
    }
  };
}
const D3 = {
  sealed: ["red", "steady", "LOCKED", "A–07 · sealed"],
  scanning: ["amber", "slow", "SCANNING", "A–07 · verifying"],
  granted: ["green", "blink", "GRANTED", "A–07 · cleared"],
  unlocking: ["amber", "fast", "RELEASE", "A–07 · cycling"],
  unlocked: ["green", "steady", "UNLOCKED", "A–07 · open"],
  relocking: ["amber", "slow", "SEALING", "A–07 · cycling"],
  denied: ["red", "flash", "DENIED", "A–07 · fault"]
}, H3 = 45e3, S0 = "CONNECT WALLET", uu = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, $t = (t) => new Promise((e) => setTimeout(e, uu() ? 15 : t));
function U3() {
  const t = (L) => document.getElementById(L), e = t("stage"), n = [...e.querySelectorAll(".lock")], r = t("action");
  let s = "sealed", i = "red", o = !1, a = !1;
  const c = C3({ isEnabled: () => o, reducedMotion: uu });
  function f(L, $) {
    e.dataset.light = L, e.dataset.pulse = $, L !== i && (i = L, c.lamp(L));
  }
  function u(L, $, _) {
    s = L, e.dataset.state = L, e.dataset.signin = "0";
    const [p, E, N, D] = D3[L];
    f(p, E), t("phase").textContent = N, t("caption").textContent = D, $ && (t("statusText").textContent = $), _ && (t("actionLabel").textContent = _);
  }
  function l(L, $, _, p, E) {
    t("headline").textContent = L, t("detail").textContent = $, t("meter").style.width = _ + "%", p && (e.dataset.mode = p), E !== void 0 && (t("idText").textContent = E);
  }
  function b(L) {
    r.disabled = L, e.setAttribute("aria-busy", String(L));
  }
  function h(L) {
    a = L, e.dataset.fault = L ? "1" : "0";
  }
  function x() {
    for (const L of n) L.classList.remove("released", "working");
  }
  function w() {
    x(), h(!1), l("Awaiting identity", "Present Audionaut credential", 0, "idle", "ID --"), u("sealed", "SEALED · AWAITING AUDIONAUT", S0);
  }
  function I(L = "Approve the wallet prompt", $ = "WAITING FOR WALLET") {
    x(), h(!1), l("Awaiting identity", L, 0, "idle", "ID --"), u("sealed", $, S0), b(!0);
  }
  function C(L, $ = "One step left: sign in") {
    x(), h(!1), l($, L, 50, "idle", "ID --"), u("sealed", "WALLET CONNECTED · SIGN IN TO ENTER", "SIGN IN"), f("amber", "slow"), e.dataset.signin = "1", b(!1);
  }
  function H() {
    w(), b(!1);
  }
  function g(L = "No Audionaut in wallet") {
    x(), h(!1), l("Access denied", L, 100, "denied", "ID NONE"), u("denied", "ACCESS DENIED · NOTHING UNLOCKED", "CHECK AGAIN"), c.deny(), b(!1);
  }
  function A(L) {
    x(), h(!0), l("Signal lost", L, 100, "denied", "ID ERROR"), u("denied", "FAULT · READY TO RETRY", "TRY AGAIN"), c.deny(), b(!1);
  }
  async function y(L, $ = {}) {
    var p;
    c.resume(), b(!0);
    let _;
    try {
      x(), h(!1);
      const E = Promise.race([
        L,
        new Promise((D) => {
          _ = setTimeout(() => D({ kind: "fault", message: "The registry did not answer. Try again." }), H3);
        })
      ]).catch((D) => ({ kind: "fault", message: (D == null ? void 0 : D.message) || "Something went wrong." }));
      u("scanning", "CHECKING FOR AUDIONAUTS · HOLD POSITION", "SCANNING"), l("Checking for Audionauts", "Contacting Xtrata registry", 18, "scan", "ID --"), c.clunk(0.12), c.scan(), c.beep(790, 0.07, 0.08), await $t(460), l("Checking for Audionauts", "Matching wallet signature", 47), c.beep(860, 0.07, 0.08), await $t(620), l("Checking for Audionauts", "Verifying on-chain profile", 74), c.beep(930, 0.07, 0.08), await $t(680);
      const N = await E;
      if (N.kind === "denied")
        return g(N.reason), "denied";
      if (N.kind === "fault")
        return A(N.message), "fault";
      l("Audionaut found", "Clearance granted", 100, "found", "ID " + N.idText), u("granted", "AUDIONAUT VERIFIED · CLEARANCE GRANTED", "AUTHORISED"), c.clunk(0.25), c.success(), (p = $.onGranted) == null || p.call($, N), await $t(900), u("unlocking", "RELEASING LOCKS · STAND CLEAR", "UNLOCKING"), l("Releasing locks", "Disengaging seal 0 / 4", 0, "found"), c.wheel();
      for (let D = 0; D < n.length; D++)
        n[D].classList.add("working"), await $t(300), n[D].classList.remove("working"), n[D].classList.add("released"), c.clunk(0.35 + D * 0.1), l("Releasing locks", `Disengaging seal ${D + 1} / 4`, (D + 1) * 25), await $t(120);
      return c.hiss(), await $t(420), l("Access granted", "Airlock unlocked · welcome aboard", 100, "found"), u("unlocked", "AUDIONAUT VERIFIED · AIRLOCK UNLOCKED", "ENTERING"), c.portal(), "unlocked";
    } catch (E) {
      return A((E == null ? void 0 : E.message) || "Unlock sequence interrupted."), "fault";
    } finally {
      clearTimeout(_), s !== "unlocked" && b(!1);
    }
  }
  async function B() {
    if (s === "sealed") {
      b(!1);
      return;
    }
    c.resume(), b(!0);
    try {
      if (s === "unlocked") {
        u("relocking", "ENGAGING LOCKS · SEALING", "SEALING"), l("Engaging locks", "Sealing chamber", 100, "scan");
        for (let L = n.length - 1; L >= 0; L--)
          n[L].classList.remove("released"), n[L].classList.add("working"), await $t(170), n[L].classList.remove("working"), c.clunk(0.3), t("meter").style.width = L * 25 + "%";
        await $t(200);
      }
      w();
    } finally {
      b(!1);
    }
  }
  return t("sound").addEventListener("click", () => {
    o = !o;
    const L = t("sound");
    L.setAttribute("aria-pressed", String(o)), L.setAttribute("aria-label", o ? "Disable sound effects" : "Enable sound effects"), t("soundLabel").textContent = o ? "SOUND ON" : "SOUND OFF", c.resume(), c.mute(!o), o && c.powerOn();
  }), {
    get state() {
      return s;
    },
    get fault() {
      return a;
    },
    setBusy: b,
    waitingForWallet: I,
    sealed: H,
    scan: y,
    relock: B,
    showDenied: g,
    needsSignIn: C,
    showFault: A
  };
}
const ni = (document.body.dataset.dawSrc || "").trim(), O3 = 60 * 1e3, T3 = 1300, In = e3({ appName: "Audionaut Sequencer", appIcon: location.origin + "/favicon.ico" }), dt = U3(), nt = (t) => document.getElementById(t);
let St = !1, Zr, ms = !1;
const Fe = (t) => t.slice(0, 6) + "…" + t.slice(-5);
function k3(t, e, n) {
  if (e === void 0) return Fe(t);
  const r = `Xtrata ID #${e}`;
  return `${Fe(t)} · ${n ? `Audionaut #${n} · ${r}` : r}`;
}
let Fo, Fi = 0;
function P3() {
  Fi++, Fo = void 0;
  const t = nt("granted-thumb");
  t.replaceChildren(), t.hidden = !0, nt("granted-name").textContent = "";
}
async function j3(t, e) {
  var u;
  const n = ++Fi;
  Fo = t;
  const r = nt("granted-who"), s = nt("granted-thumb"), i = () => n === Fi && ms, o = nt("granted-name");
  r.textContent = Fe(t), o.textContent = "", s.replaceChildren(), s.hidden = !0;
  let a = await S3(t);
  if (!a && e !== void 0 && (a = { tokenId: e, edition: await cu(e) }), !i() || !a || (r.textContent = k3(t, a.tokenId, a.edition), !a.edition)) return;
  o.textContent = ((u = fu(a.edition)) == null ? void 0 : u.name) ?? "", s.hidden = !1;
  const c = await N3(a.edition);
  if (!i()) return;
  if (!c) {
    s.hidden = !0;
    return;
  }
  const f = document.createElement("img");
  f.src = c.src, f.alt = "", f.draggable = !1, f.style.filter = c.filter, c.clipPath && (f.style.clipPath = c.clipPath), c.pixel && (f.style.imageRendering = "pixelated"), s.replaceChildren(f);
}
function F3(t, e) {
  var s;
  (s = document.getElementById("pro-export-current")) == null || s.remove(), ms = !0, Fo !== t && j3(t, e);
  const n = nt("daw"), r = nt("daw-soon");
  nt("state-granted").hidden = !1, ni ? (n.getAttribute("src") !== ni && n.setAttribute("src", ni), n.hidden = !1, r.hidden = !0) : (n.hidden = !0, r.hidden = !1);
}
function hu() {
  ms = !1;
  const t = nt("daw");
  t.removeAttribute("src"), t.hidden = !0, nt("state-granted").hidden = !0, P3();
}
async function Xr(t) {
  const e = await fetch("/api/audionaut-beta-pro/session", { method: t ? "POST" : "GET", credentials: "same-origin", cache: "no-store", headers: t ? { "content-type": "application/json" } : {}, ...t ? { body: JSON.stringify(t) } : {} }), n = await e.json();
  if (!e.ok) throw new Error(n.error || "Xtrata sign-in is unavailable.");
  return n;
}
const z3 = "Press SIGN IN, then approve the message your wallet shows (it may be called “Collection studio sign-in”). It is free: no transaction, nothing is spent. You stay signed in for 7 days.";
async function Ss(t) {
  try {
    const e = await Xr();
    return !!e.signedIn && e.address === t;
  } catch {
    return null;
  }
}
async function du(t) {
  try {
    const e = await Xr();
    return !e.signedIn || e.address !== t ? { kind: "fault", message: "Sign-in needed. Press TRY AGAIN, then approve the message in your wallet. It is free: no transaction, nothing is spent." } : e.allowed ? { kind: "found", idText: "XTRATA #" + e.tokenId, tokenId: e.tokenId } : { kind: "denied", reason: e.error || "No Audionaut in wallet" };
  } catch (e) {
    return { kind: "fault", message: e.message || "Could not verify access." };
  }
}
let Fn = "";
function zo(t, e = "") {
  Fn = t, nt("denied-who").textContent = Fe(t), dt.needsSignIn(`${e ? e + " " : ""}Wallet ${Fe(t)} is connected. ${z3}`);
}
async function gu(t) {
  Fn = "", dt.waitingForWallet("Your wallet is asking you to sign a message. Approve it to enter: it is free, nothing is spent.", "SIGN THE MESSAGE IN YOUR WALLET");
  let e, n;
  try {
    ({ challenge: n } = await Xr({ action: "challenge", address: t })), e = await u3({
      ...i3(n),
      network: "mainnet",
      stxAddress: t,
      appDetails: { name: "Xtrata sign-in for AudioNaut Pro", icon: location.origin + "/favicon.ico" }
    });
  } catch (r) {
    zo(t, `Nothing was signed (${r.message || "the wallet closed"}).`);
    return;
  }
  try {
    await Xr({ action: "verify", id: n.id, signature: e });
  } catch (r) {
    const s = r.message || "Sign-in failed.";
    /does not (currently )?hold an Audionaut/i.test(s) ? dt.showDenied("No Audionaut in this wallet") : dt.showFault(s);
    return;
  }
  await As(t);
}
function R3() {
  Zr || (Zr = setInterval(() => void G3(), O3));
}
function bu() {
  clearInterval(Zr), Zr = void 0;
}
async function As(t) {
  if (nt("denied-who").textContent = Fe(t), await dt.scan(du(t), {
    onGranted: (n) => F3(t, n.tokenId)
  }) !== "unlocked") {
    ms || hu();
    return;
  }
  dt.setBusy(!0), await $t(T3), document.body.dataset.view = "seq", R3();
}
async function G3() {
  var n, r;
  const t = In.getSession();
  if (!t.isConnected || !t.address || St || document.body.dataset.view !== "seq") return;
  const e = await du(t.address);
  if (e.kind !== "found" && ((n = nt("daw").contentWindow) == null || n.postMessage({ type: "audionaut-pro-access-expired" }, location.origin), bu(), document.body.dataset.view = "gate", nt("denied-who").textContent = Fe(t.address), e.kind === "fault" && await Ss(t.address) === !1 ? zo(t.address, "Your sign-in has run out (it lasts 7 days). Your project is still open.") : dt.showFault(e.kind === "fault" ? e.message : "Audionaut access needs renewal. Your loaded project has been kept in memory."), !document.getElementById("pro-export-current"))) {
    const s = document.createElement("button");
    s.id = "pro-export-current", s.className = "action", s.textContent = "Download open project", s.addEventListener("click", () => {
      var i;
      return (i = nt("daw").contentWindow) == null ? void 0 : i.postMessage({ type: "audionaut-pro-export-project" }, location.origin);
    }), (r = document.querySelector(".controls")) == null || r.append(s);
  }
}
async function Qr() {
  if (!St) {
    St = !0, Fn = "";
    try {
      dt.waitingForWallet();
      const t = await In.connect();
      if (!t.isConnected || !t.address) {
        dt.sealed();
        return;
      }
      if (t.network && t.network !== "mainnet") {
        dt.showFault("Switch your wallet to Stacks mainnet and try again.");
        return;
      }
      await Ss(t.address) === !1 ? await gu(t.address) : await As(t.address);
    } catch (t) {
      dt.showFault(t.message || "Could not connect the wallet.");
    } finally {
      St = !1;
    }
  }
}
async function A0() {
  const t = In.getSession();
  if (!t.isConnected || !t.address) return Qr();
  if (!St) {
    St = !0;
    try {
      await Ss(t.address) === !1 ? await gu(t.address) : await As(t.address);
    } finally {
      St = !1;
    }
  }
}
async function K3() {
  if (!St) {
    St = !0;
    try {
      try {
        await fetch("/api/audionaut-beta-pro/session", { method: "DELETE", credentials: "same-origin" }), await In.disconnect();
      } catch {
      }
      bu(), document.body.dataset.view = "gate", nt("denied-who").textContent = "", await $t(500), hu(), await dt.relock();
    } finally {
      St = !1;
    }
  }
}
nt("action").addEventListener("click", () => {
  const t = In.getSession(), e = t.isConnected && !!t.address;
  dt.state === "sealed" ? Fn && e && t.address === Fn ? A0() : Qr() : dt.state === "denied" && (e ? A0() : Qr());
});
nt("switch").addEventListener("click", () => void Qr());
for (const t of ["leave", "leave-denied"]) nt(t).addEventListener("click", () => void K3());
{
  const t = In.getSession();
  t.isConnected && t.address && (!t.network || t.network === "mainnet") && (St = !0, (async () => {
    await Ss(t.address) === !1 ? zo(t.address) : await As(t.address);
  })().finally(() => {
    St = !1;
  }));
}
const V3 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", q3 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), i = /CriOS/.exec(e.userAgent), o = e.userAgent.includes("Mobile");
  return i ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && o === !1;
}, W3 = () => q3() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, Y3 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, Z3 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', pu = class {
  constructor(t) {
    Vw(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && ql(t), this.callback(ds(t));
  }
  handleCloseModal() {
    this.cancelCallback();
  }
  // todo: nice to have:
  // getComment(provider: WebBTCProvider, browser: string, isMobile?: string) {
  //   if (!provider) return null;
  //   const hasExtension = this.getBrowserUrl(provider);
  //   const hasMobile = this.getMobileUrl(provider);
  //   if (isMobile && hasExtension && !hasMobile) return 'Extension Only';
  //   if (!isMobile && !hasExtension && hasMobile) return 'Mobile Only';
  //   if (!isMobile && !browser) return 'Current browser not supported';
  //   return null;
  // }
  getBrowserUrl(t) {
    var e;
    return (e = t.chromeWebStoreUrl) !== null && e !== void 0 ? e : t.mozillaAddOnsUrl;
  }
  getMobileUrl(t) {
    var e;
    return (e = t.iOSAppStoreUrl) !== null && e !== void 0 ? e : t.googlePlayStoreUrl;
  }
  getInstallUrl(t, e, n) {
    var r, s, i, o, a, c, f, u, l, b;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (o = (i = t.chromeWebStoreUrl) !== null && i !== void 0 ? i : this.getMobileUrl(t)) !== null && o !== void 0 ? o : t.webUrl : e === "Firefox" ? (c = (a = t.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(t)) !== null && c !== void 0 ? c : t.webUrl : n === "Android" ? (u = (f = t.googlePlayStoreUrl) !== null && f !== void 0 ? f : this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl : (b = (l = this.getBrowserUrl(t)) !== null && l !== void 0 ? l : t.webUrl) !== null && b !== void 0 ? b : this.getMobileUrl(t);
  }
  render() {
    const t = W3(), e = Y3(), n = this.defaultProviders.filter(
      (i) => this.installedProviders.findIndex((o) => o.id === i.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return P("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, P("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), P("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, P("div", { class: "flex flex-col space-y-[10px]" }, P("div", { class: "flex items-center" }, P("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), P("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, P("span", { class: "sr-only" }, "Close popup"), P("img", { src: V3 }))), r ? P("p", null, "Select the wallet you want to connect to.") : P("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && P("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && P("div", { class: "mt-6" }, P("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), P("ul", { class: "space-y-3" }, this.installedProviders.map((i) => P("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, P("div", { class: "aspect-square basis-9 overflow-hidden" }, P("img", { src: i.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), P("div", { class: "flex-1" }, P("div", { class: "text-sm font-medium text-[#242629]" }, i.name), i.webUrl && P("a", { href: i.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(i.webUrl).hostname)), P("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(i.id) }, "Connect"))))), s && P("div", { class: "mt-6" }, r ? P("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : P("div", { class: "mb-5 flex justify-between" }, P("p", { class: "text-sm font-medium" }, "Recommended wallets"), P("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, P("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, P("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), P("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), P("p", null, "What is a wallet? ", P("span", { class: "align-text-bottom text-[9px]" }, "↗")))), P("ul", { class: "space-y-3" }, n.map((i) => P("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, P("div", { class: "aspect-square basis-9 overflow-hidden" }, P("img", { src: i.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), P("div", { class: "flex-1" }, P("div", { class: "text-sm font-medium text-[#242629]" }, i.name), i.webUrl && P("a", { href: i.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(i.webUrl).hostname)), this.getInstallUrl(i, t, e) && P("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(i, t, e), rel: "noopener noreferrer", target: "_blank" }, i.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return $w(this);
  }
};
pu.style = Z3;
const X3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: pu
}, Symbol.toStringTag, { value: "Module" }));
