import Svg, { Path } from 'react-native-svg'
import { useMobileColors } from '../../theme/use-mobile-color-scheme'

type Props = {
  size?: number
  color?: string
}

export function OrcaLogo({ size = 24, color: colorProp }: Props) {
  const colors = useMobileColors()
  const color = colorProp ?? colors.textPrimary
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path fill={color} d="M2 20V4h4v4h4v4h4V8h4V4h4v16h-4v-8h-4v4h-4v-4H6v8Z" />
    </Svg>
  )
}
