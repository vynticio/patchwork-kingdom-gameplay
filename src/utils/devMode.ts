/**
 * Dev-only tooling flags.
 *
 * `DEV_ERA_SWITCHER_ENABLED` gates the floating era-jump panel (see
 * `components/DevEraSwitcher.tsx`), which lets you hop straight to any era's
 * intro while testing locally without playing through every dilemma.
 *
 * Resolution (env var wins):
 *   - `VITE_DEV_ERA_SWITCHER='true'`  → always on (even in a production build/preview)
 *   - `VITE_DEV_ERA_SWITCHER='false'` → always off (even under the dev server)
 *   - unset → on under the Vite dev server (`import.meta.env.DEV`), off in prod builds
 *
 * Because production builds set neither the flag nor `import.meta.env.DEV`, the
 * panel can never leak into a real deploy unless you deliberately opt in.
 */
const flag = import.meta.env.VITE_DEV_ERA_SWITCHER

export const DEV_ERA_SWITCHER_ENABLED =
  flag === 'true' ? true : flag === 'false' ? false : import.meta.env.DEV === true
