/**
 * Documented crawler policy for Heavenward Place.
 *
 * Search/answer-engine retrieval crawlers are explicitly allowed the same
 * public content as `*` (with the private `/book` flow and query-string
 * variants excluded). Training-only crawlers are opted out by default to
 * respect the business owner's content ownership and privacy posture.
 *
 * User-agent names follow published platform documentation:
 *   - Googlebot, Bingbot — traditional search indexing
 *   - OAI-SearchBot — OpenAI search indexing; ChatGPT-User — user-initiated fetch
 *   - PerplexityBot — Perplexity index; Perplexity-User — user-initiated fetch
 *   - Claude-SearchBot / Claude-User — Anthropic search / user-initiated fetch
 *   - GPTBot, Google-Extended, ClaudeBot, anthropic-ai, CCBot, Bytespider,
 *     Applebot-Extended — AI model training / dataset collection
 *
 * Allowing a crawler does not guarantee inclusion in its search product.
 * Adjust `TRAINING_CRAWLERS` only with the business owner's explicit consent.
 * Verify current user-agent names against each platform's documentation when
 * reviewing this policy.
 */

export const DISALLOWED_PATHS = ['/book', '/book/', '/*?*'] as const;

export const SEARCH_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
] as const;

export const TRAINING_CRAWLERS = [
  'GPTBot',
  'Google-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'Bytespider',
  'Applebot-Extended',
] as const;
