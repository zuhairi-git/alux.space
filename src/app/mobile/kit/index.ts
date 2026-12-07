// Device kit: the platform primitives every prototype app is written against.
// One interface, an iOS and an Android implementation behind each.
// See device.css for the type scales, palettes and metrics.
export { DeviceApp, DeviceScreen, DevicePresentationContext, Glyph, Spark, useDevice } from './DeviceApp';
export type { DeviceOS, DevicePresentation, DevicePalette, DeviceAccent, ToastOptions, ToastTone } from './DeviceApp';
export { PlatformHeader } from './PlatformHeader';
export type { HeaderAction } from './PlatformHeader';
export { PlatformTabBar, tabId, tabPanelId } from './PlatformTabBar';
export type { PlatformTab } from './PlatformTabBar';
export { PlatformSheet } from './PlatformSheet';
export { PlatformList, PlatformListRow } from './PlatformList';
export {
  PlatformButton,
  PlatformSegmented,
  PlatformChip,
  PlatformField,
  PlatformSearch,
  PlatformSwitch,
} from './PlatformControl';
export { DeviceEmpty, DeviceSkeleton, useStagedLoad } from './DeviceState';
export { DeviceDisplaySettings } from './DeviceDisplaySettings';
export { DeviceTour, replayTour, REPLAY_TOUR_EVENT } from './DeviceTour';
export type { DeviceTourContent } from './DeviceTour';
export {
  useDeviceParam,
  useDeviceScheme,
  useDeviceTextSize,
  writeDeviceParams,
  currentDeviceQuery,
  DEVICE_SCHEMES,
  DEVICE_TEXT_SIZES,
} from './state';
export type { DeviceScheme, DeviceTextSize } from './state';
