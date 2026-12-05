import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import ChristmasBannerBlockInfo from './blocks/ChristmasBanner';
import SeasonGreeting from './slots/SeasonGreeting';
import { SKIN_TITLES, SKINS } from './slots/skins';

/**
 * A theme on top of Agave, with three skins. Its styles set Agave's and the
 * contract's token values, and style its own blocks and the page frame. It
 * also registers a Plone block, a Plate block (`config/plate-*.tsx`) and a
 * slot built with Tailwind and shadcn components. Add it after Agave, which
 * the add-ons of `@plone/aurora` include.
 */
export default function install(config: ConfigType) {
  // The theme's skins replace Agave's, for the tools that switch skins, such
  // as the skin tuner of a demo site. The first, Holly, is the default.
  config.settings.skins = SKINS.map((name) => ({
    name,
    title: SKIN_TITLES[name],
  }));

  config.blocks.blocksConfig.christmasBanner =
    ChristmasBannerBlockInfo as unknown as BlockConfigBase;

  config.blocks.plateBlocksConfig.alert = {
    category: 'common',
  };

  config.registerSlotComponent({
    name: 'SeasonGreeting',
    slot: 'aboveContent',
    component: SeasonGreeting,
  });

  return config;
}
