import { describe, expect, it } from 'vitest';
import { buildGuide } from '../agent-guide';
import { AGENT_CORE_CONTRACT, resolveLimits } from '../agent-wallet';

const env = (overrides: Record<string, unknown> = {}) =>
  overrides as unknown as Parameters<typeof buildGuide>[0];

describe('buildGuide', () => {
  const guide = buildGuide(env());

  it('names the live core and no superseded one', () => {
    // The two static agent docs in this repo both still say xtrata-v2-1-0. An
    // agent that believed them would strand its memory in a dead contract, so
    // this guide must never repeat that mistake.
    expect(guide).toContain(AGENT_CORE_CONTRACT);
    expect(guide).not.toContain('xtrata-v2-1-0');
    expect(guide).not.toContain('xtrata-v1-1-1');
  });

  it('explains why a contract cannot pay its own fee', () => {
    expect(guide).toMatch(/only a keypair can start a transaction/i);
  });

  it('documents every endpoint the router actually serves', () => {
    for (const route of ['/agent/guide', '/agent/whoami', '/agent/estimate',
                         '/agent/inscribe', '/agent/memory', '/agent/codec']) {
      expect(guide).toContain(route);
    }
  });

  it('distinguishes dependencies from parents', () => {
    expect(guide).toMatch(/\*\*dependencies\*\*: a content relationship/);
    expect(guide).toMatch(/\*\*parents\*\*: a lineage relationship/);
  });

  it('teaches the self-describing codec pattern', () => {
    expect(guide).toContain('get-parents');
    expect(guide).toMatch(/self-describing/i);
  });

  it('quotes no protocol fee, because that unit is admin-mutable', () => {
    // A number baked in here is a number that goes stale and then lies.
    expect(guide).toMatch(/never hardcoded anywhere/i);
  });

  it('states the configured limits rather than generic ones', () => {
    const custom = buildGuide(env({ AGENT_MAX_BYTES: '1234', AGENT_RATE_PER_HOUR: '7' }));
    const limits = resolveLimits(env({ AGENT_MAX_BYTES: '1234', AGENT_RATE_PER_HOUR: '7' }));
    expect(custom).toContain('1234');
    expect(custom).toContain(String(limits.ratePerHour));
  });

  it('contains no em-dashes, which this project does not use', () => {
    expect(guide).not.toContain('\u2014');
  });

  it('warns that a blank tokenUri aborts the mint', () => {
    // The core asserts (> (len token-uri-string) u0) and answers u107. An empty
    // string cost one real mint before this was understood: the assert fires
    // after the network fee is spent, so the agent pays for nothing. The default
    // is only "explicit" to an HTTP agent if the guide says what it is.
    expect(guide).toContain('ERR-INVALID-URI (u107)');
    expect(guide).toMatch(/shared default metadata is used/i);
  });

  it('is honest that the wallet is custodial and not crowdfunded', () => {
    expect(guide).toMatch(/custodial/i);
    expect(guide).toMatch(/no public donation address/i);
  });

  it('warns that a failed check is not a negative answer', () => {
    expect(guide).toMatch(/Do not treat the second as the first/i);
  });
});
