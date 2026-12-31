# Consuming the Design System from zoldoria-platform

`zoldoria-platform` is a pnpm workspace with Next.js 16, React 19, Tailwind CSS 4 and shadcn/ui. This guide shows the intended path. Nothing in `zoldoria-platform` has been changed by this repository.

## 1. Install

Add this repository as a workspace package or a git dependency so the generated files are available:

```bash
pnpm add -D git+https://github.com/Zoldoria/zoldoria-design.git#main
```

or, in a monorepo checkout, reference it as `@zoldoria/design: workspace:*` by placing it under `packages/` or linking it in `pnpm-workspace.yaml`. The package exports `dist/tokens.css`, `dist/tailwind.css` and `dist/tokens.json`; `dist/` is generated, so run `pnpm build` in the package after install (add it as a `prepare` script or a Turborepo `build` dependency).

## 2. Import the tokens

In `apps/web/app/globals.css`:

```css
@import 'tailwindcss';
@import '@zoldoria/design/dist/tokens.css';
@import '@zoldoria/design/dist/tailwind.css';
```

`tokens.css` defines `--zld-*` custom properties for light on `:root` and dark on `[data-theme="dark"]`. `tailwind.css` maps them to Tailwind utilities (`bg-canvas`, `text-ink`, `border-line-strong`, `bg-primary`, `shadow-overlay`, `rounded-md`) and to the shadcn/ui variables (`--background`, `--primary`, `--border`, `--input`, `--ring`, `--radius`, …) so shadcn components adopt Zoldoria tokens without changes.

## 3. Set the theme before first paint

In `apps/web/app/layout.tsx`, add an inline script before the stylesheet links (or use `next-themes` with `attribute="data-theme"`):

```tsx
<script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('zld-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}` }} />
```

## 4. Build components against semantic tokens

```tsx
<button className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
  Apply resize
</button>
```

or with plain CSS variables:

```css
.export-button {
  height: var(--zld-control-height-md);
  padding-inline: var(--zld-control-padding-x-md);
  border-radius: var(--zld-control-radius);
  background: var(--zld-color-action-primary-bg);
  color: var(--zld-color-action-primary-text);
}
.export-button:hover { background: var(--zld-color-action-primary-hover); }
```

Rules:

- Use semantic roles (`--zld-color-text-muted`), never scale steps (`--zld-color-teal-700` are not even exported to `tokens.css`; they live in `primitives.css` for theme authoring only).
- Scales for space, radius, size, type and motion may be used directly (`--zld-space-16`, `--zld-radius-lg`, `--zld-motion-duration-fast`).
- Use the depth tokens for every layer (`--zld-depth-modal`) instead of literal z-index values.
- Follow the component specifications in `components/`; the reference CSS in `showcase/assets/showcase.css` shows every state.

## 5. Implement the shared UI package

`packages/ui` should implement the components in `components/*.md` as React components (shadcn/ui is a suitable base: Radix primitives provide the dialog, popover, tabs, slider and switch behavior the specifications require). Keep `packages/design-tokens` as a thin re-export of `dist/tokens.css` and `dist/tailwind.css`, or point `globals.css` directly at `@zoldoria/design`.

## 6. Keep in sync

- Pin a commit or tag of this repository and upgrade deliberately.
- When a token you consume changes value, re-run your visual checks; when a role is renamed, follow the migration note in the change's ADR under `docs/decisions/`.
- Product-specific roles go in your own theme file under `tokens/semantic/` and are documented in `foundations/color.md`.
