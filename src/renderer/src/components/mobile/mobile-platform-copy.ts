import type { Platform } from './MobileHero'
import { translate } from '@/i18n/i18n'
import type { Translate } from '@/i18n/use-translate'

export type InstallCopy = { ctaLabel: string; url: string }

export const ANDROID_INSTALL_GUIDE_URL = 'https://github.com/AnkitTheCoder/Matrix/tree/main/mobile'

export function getInstallCopy(platform: Platform, t: Translate = translate): InstallCopy {
  return {
    ctaLabel: t('auto.components.Landing.157bb5ecbb', 'Open GitHub'),
    url:
      platform === 'ios'
        ? 'https://github.com/AnkitTheCoder/Matrix/tree/main/mobile'
        : 'https://github.com/AnkitTheCoder/Matrix/releases'
  }
}
