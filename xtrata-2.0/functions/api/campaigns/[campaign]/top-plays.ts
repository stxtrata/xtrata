import {handleTopPlays} from '../../../lib/campaign-top-plays';
import type {StatsEnv} from '../../../lib/music-stats';

// GET /api/campaigns/<campaign>/top-plays — public top-plays leaderboard for a partner campaign
// (first: /api/campaigns/zeroauth/top-plays for the Zero Authority DAO music bounty). CORS-open.
export async function onRequest(context: {request: Request; env: StatsEnv; params: {campaign?: string | string[]}; waitUntil?: (promise: Promise<unknown>) => void}) {
  // Call waitUntil through the context: detached from it the runtime refuses ("Illegal invocation").
  const waitUntil = context.waitUntil ? (promise: Promise<unknown>) => context.waitUntil!(promise) : undefined;
  const campaign = String([context.params.campaign].flat()[0] ?? '');
  return handleTopPlays(context.request, context.env, campaign, {waitUntil});
}
