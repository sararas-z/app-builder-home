import type { HTMLAttributes } from 'react'
import { Icon } from './Icon'

// Filled 20px nav glyphs from the Zendesk icon set, used for the product rail.
import homeFill from '@zendesk-ui/assets/icons/20px/home-fill.svg?raw'
import inboxFill from '@zendesk-ui/assets/icons/20px/inbox-fill.svg?raw'
import buildingFill from '@zendesk-ui/assets/icons/20px/building-fill.svg?raw'
import peopleFill from '@zendesk-ui/assets/icons/20px/people-fill.svg?raw'
import shapesFill from '@zendesk-ui/assets/icons/20px/shapes-fill.svg?raw'
import paperPlaneFill from '@zendesk-ui/assets/icons/20px/paper-plane-fill.svg?raw'
import sparkleAltFill from '@zendesk-ui/assets/icons/20px/sparkle-alt-fill.svg?raw'
import monitorFill from '@zendesk-ui/assets/icons/20px/monitor-fill.svg?raw'
import flowFill from '@zendesk-ui/assets/icons/20px/flow-fill.svg?raw'
import laptopPhoneFill from '@zendesk-ui/assets/icons/20px/laptop-phone-fill.svg?raw'
import keyFill from '@zendesk-ui/assets/icons/20px/key-fill.svg?raw'
import squareGridCircleFill from '@zendesk-ui/assets/icons/20px/square-grid-circle-fill.svg?raw'
import rocketFill from '@zendesk-ui/assets/icons/20px/rocket-fill.svg?raw'

// Header utility glyphs.
import rescueRingFill from '@zendesk-ui/assets/icons/20px/rescue-ring-fill.svg?raw'
import bellFill from '@zendesk-ui/assets/icons/20px/bell-fill.svg?raw'
import sparkleFill from '@zendesk-ui/assets/icons/20px/sparkle-fill.svg?raw'
import magnifyingGlass from '@zendesk-ui/assets/icons/20px/magnifying-glass.svg?raw'
import plus from '@zendesk-ui/assets/icons/20px/plus.svg?raw'

type IconProps = HTMLAttributes<HTMLSpanElement>

const makeIcon =
  (svg: string) =>
  (props: IconProps) =>
    <Icon svg={svg} {...props} />

export const HomeIcon = makeIcon(homeFill)
export const InboxIcon = makeIcon(inboxFill)
export const BuildingIcon = makeIcon(buildingFill)
export const PeopleIcon = makeIcon(peopleFill)
export const ShapesIcon = makeIcon(shapesFill)
export const PaperPlaneIcon = makeIcon(paperPlaneFill)
export const SparkleAltIcon = makeIcon(sparkleAltFill)
export const MonitorIcon = makeIcon(monitorFill)
export const FlowIcon = makeIcon(flowFill)
export const LaptopPhoneIcon = makeIcon(laptopPhoneFill)
export const KeyIcon = makeIcon(keyFill)
export const AppsIntegrationsIcon = makeIcon(squareGridCircleFill)
export const RocketIcon = makeIcon(rocketFill)

export const RescueRingIcon = makeIcon(rescueRingFill)
export const BellIcon = makeIcon(bellFill)
export const SearchIcon = makeIcon(magnifyingGlass)
export const PlusIcon = makeIcon(plus)

// AI Copilot glyph: the sparkle silhouette is used as a mask so the purple→blue
// brand gradient shows through, matching the Figma spec.
const AI_COPILOT_GRADIENT = 'linear-gradient(135deg, #8d59b1 30%, #406cc4 100%)'
const sparkleMask = `url("data:image/svg+xml,${encodeURIComponent(sparkleFill)}")`

export const AiCopilotIcon = ({ style, ...props }: IconProps) => (
  <span
    aria-hidden="true"
    {...props}
    style={{
      display: 'inline-block',
      width: 20,
      height: 20,
      flexShrink: 0,
      background: AI_COPILOT_GRADIENT,
      WebkitMaskImage: sparkleMask,
      maskImage: sparkleMask,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      ...style,
    }}
  />
)
