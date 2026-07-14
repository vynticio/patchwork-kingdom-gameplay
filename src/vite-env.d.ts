/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Dev-only era switcher (see src/utils/devMode.ts). Set to `'true'` to force the
   * floating era-jump panel on; `'false'` to force it off. When unset, it defaults
   * on under the Vite dev server (`import.meta.env.DEV`) and off in production builds.
   */
  readonly VITE_DEV_ERA_SWITCHER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
