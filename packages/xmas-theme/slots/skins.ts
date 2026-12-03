/**
 * The theme's skins. `noel` is the default and needs no attribute; the
 * others are switched by `data-skin` on `<html>`, which nothing in the
 * framework renders yet, so the skin picker sets it in the Public UI.
 */
export const SKINS = ['noel', 'neve', 'dourado'] as const;
export type Skin = (typeof SKINS)[number];
export const DEFAULT_SKIN: Skin = 'noel';

/** The skins' names that people read, in the theme's skin list. */
export const SKIN_TITLES: Record<Skin, string> = {
  noel: 'Noel',
  neve: 'Neve',
  dourado: 'Dourado',
};

const STORAGE_KEY = 'xmas-theme-skin';

export function applySkin(skin: Skin) {
  const root = document.documentElement;
  if (skin === DEFAULT_SKIN) {
    delete root.dataset.skin;
  } else {
    root.dataset.skin = skin;
  }
  storeSkin(skin);
}

/** Remembers the skin for the visitor's next page loads. */
export function storeSkin(skin: Skin) {
  try {
    localStorage.setItem(STORAGE_KEY, skin);
  } catch {
    // Storage blocked: the skin lasts until the page reloads.
  }
}

/** The skin the visitor chose before, if any. */
export function storedSkin(): Skin | undefined {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return SKINS.find((skin) => skin === value);
  } catch {
    return undefined;
  }
}

/** The skin on the page now, from `data-skin` on `<html>`. */
export function currentSkin(): Skin {
  const value = document.documentElement.dataset.skin;
  return SKINS.find((skin) => skin === value) ?? DEFAULT_SKIN;
}
