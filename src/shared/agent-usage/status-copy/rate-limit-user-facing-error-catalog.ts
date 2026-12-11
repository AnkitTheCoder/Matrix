import { KNOWN_RATE_LIMIT_ERRORS_A } from './rate-limit-user-facing-error-catalog-a'
import { KNOWN_RATE_LIMIT_ERRORS_B } from './rate-limit-user-facing-error-catalog-b'
import type { RateLimitKnownError } from './rate-limit-user-facing-error-types'

const catalog: RateLimitKnownError[] = [...KNOWN_RATE_LIMIT_ERRORS_A, ...KNOWN_RATE_LIMIT_ERRORS_B]

// A paired Orca host can return the original English error. Both spellings use the same translation.
export const KNOWN_RATE_LIMIT_ERRORS = catalog.flatMap((entry) =>
  typeof entry.test === 'string' && entry.test.includes('Matrix')
    ? [entry, { ...entry, test: entry.test.replaceAll('Matrix', 'Orca') }]
    : [entry]
)
