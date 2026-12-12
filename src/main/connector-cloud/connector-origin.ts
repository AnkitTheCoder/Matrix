import {
  cleanCloudServiceOrigin,
  localCloudServiceUrl
} from '../../shared/network/cloud-service-url'

export function resolveConnectorOrigin(env: NodeJS.ProcessEnv, packaged: boolean): string | null {
  return packaged
    ? null
    : cleanCloudServiceOrigin(localCloudServiceUrl(env.ORCA_CONNECTOR_URL) ?? undefined, true)
}
