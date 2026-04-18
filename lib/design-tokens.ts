// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#6366F1",
    "secondary": "#1E293B",
    "accent": "#F59E0B",
    "background": "#FAFAFA",
    "foreground": "#0F172A",
    "muted": "#64748B",
    "border": "#E2E8F0"
  },
  "typography": {
    "headingFont": "DM Sans",
    "bodyFont": "Inter",
    "headingWeight": 600,
    "bodyWeight": 400,
    "scale": "normal"
  },
  "layout": {
    "style": "minimal",
    "radius": "md",
    "density": "normal",
    "containerWidth": "normal"
  },
  "mood": [
    "modern",
    "trustworthy",
    "refined",
    "approachable"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
