export function cleanCloudServiceUrl(
  value: string | undefined,
  allowLoopbackHttp: boolean
): string | null {
  const trimmed = value?.trim()
  if (!trimmed) {
    return null
  }
  try {
    const parsed = new URL(trimmed)
    const loopbackHost =
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '[::1]'
    if (
      parsed.protocol !== 'https:' &&
      !(parsed.protocol === 'http:' && loopbackHost && allowLoopbackHttp)
    ) {
      return null
    }
    return parsed.toString().replace(/\/$/, '')
  } catch {
    return null
  }
}

export function cleanCloudServiceOrigin(
  value: string | undefined,
  allowLoopbackHttp: boolean
): string | null {
  const cleaned = cleanCloudServiceUrl(value, allowLoopbackHttp)
  if (!cleaned) {
    return null
  }
  const parsed = new URL(cleaned)
  return parsed.pathname === '/' && !parsed.search && !parsed.hash ? parsed.origin : null
}

/** Matrix permits local cloud-service development without sending data to a hosted service. */
export function localCloudServiceUrl(value: string | undefined): string | null {
  const url = cleanCloudServiceUrl(value, true)
  if (!url) {
    return null
  }
  const parsed = new URL(url)
  return !parsed.username &&
    !parsed.password &&
    ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname)
    ? url
    : null
}

/** Saved upstream Relay routes may survive a Matrix upgrade. Check before opening the transport. */
export function requireLocalRelayEndpoint(value: string): void {
  const url = new URL(value)
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.username || url.password) {
    throw new Error('Hosted Relay is disabled in Matrix. Use direct pairing.')
  }
}
