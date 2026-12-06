# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/volto/developer-guidelines/contributing.html#create-a-pull-request
-->

<!-- towncrier release notes start -->

## 1.0.0-alpha.4 (2026-12-06)


### Breaking

- Renamed the skins to English: `noel` is now `holly`, `neve` is now `snow`, and `dourado` is now `gold`. Set the new names in `data-skin`; a visitor's saved choice of an old name falls back to Holly, the default. @Humanaice 


### Feature

- Declared the theme's skins in `config.settings.skins`, for the tools that switch skins, such as the skin tuner. The skin buttons of the greeting now follow a skin that something else switches. @Humanaice 

## 1.0.0-alpha.3 (2026-12-03)


### Internal

- Require Plone Aurora 1.0.0-alpha.32 or later, which loads `styles/tokens.css` and installs a single copy of each `@plone/*` package: `@plone/agave` 1.0.0-alpha.13, `@plone/plate` 1.0.0-alpha.33 and `@plone/registry` 4.0.0-alpha.11. The acceptance tests now run against the released packages too. @sneridagh 

## 1.0.0-alpha.1 (2026-12-03)


### Bugfix

- Raised the contrast of the muted text in the footer, such as its message, to 4.5:1 (WCAG AA). @sneridagh 


### Internal

- Moved `@plone/xmas-theme` from the Plone Aurora repository to its own, as an example of a theme on top of Agave that projects can install. @sneridagh
