import {
  cleanCloudServiceOrigin,
  localCloudServiceUrl
} from '../../../shared/network/cloud-service-url'

export function resolvePushGatewayOrigin(env: NodeJS.ProcessEnv, packaged: boolean): string | null {
  return packaged
    ? null
    : cleanCloudServiceOrigin(localCloudServiceUrl(env.ORCA_PUSH_GATEWAY_URL) ?? undefined, true)
}
