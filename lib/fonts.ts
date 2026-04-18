// Bu dosya scaffolder v2 tarafından üretildi — elle düzenleme.
// Typography preset: type-modern

import { DM_Sans } from 'next/font/google';

export const presetDmSans = DM_Sans({
  subsets: ["latin","latin-ext"],
  variable: '--font-dm-sans',
  weight: ["400","500","600","700"],
  display: 'swap',
});

export const presetFonts = [presetDmSans];

// Legacy compat — scaffolder v1 dosyalarındaki headingFont/bodyFont
// referansları preset font'larına alias'lanır.
export const headingFont = presetDmSans;
export const bodyFont = presetDmSans;
