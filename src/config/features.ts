// Features that exist in the design but ship in a later phase.
export const features = {
  consultations: false, // live video/voice/chat room
  nurses: false, // nurses module
  darkMode: true,
} as const;

export type FeatureKey = keyof typeof features;
export const isEnabled = (key: FeatureKey) => features[key];
