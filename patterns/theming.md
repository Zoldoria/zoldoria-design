# Theming

## The attribute

The theme is a single attribute on the root element: `html[data-theme="light"]` or `html[data-theme="dark"]`. `dist/tokens.css` defines light on `:root` and dark on `[data-theme="dark"]`, each with its `color-scheme` so native controls, scrollbars and form fields follow.

## First paint

Set the attribute before the page renders to avoid a flash of the wrong theme:

```html
<script>
  try {
    var t = localStorage.getItem('zld-theme');
    if (!t) t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = t;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
</script>
```

In Next.js, place the script in the root layout before the stylesheet links, or use `next-themes` with `attribute="data-theme"` and `values={['light', 'dark']}`.

## Persistence and switching

Store the user's choice locally under `zld-theme`. The theme switch is a quiet icon button at the end of the top bar whose label names the theme it will switch to ("Switch to dark theme"). Changing the theme swaps the attribute; CSS custom properties update the whole page without component code branching on the theme.

## Rules

- Components consume semantic tokens only. A component never checks the theme.
- Both themes are tested for contrast and audited for accessibility; a role that passes in one theme and fails in the other is a defect.
- Images and media keep their own colors; do not invert or filter user content in the dark theme.
- Shadows are weaker in the dark theme; raised surfaces rely on the surface step (`bg.raised`) as much as on shadow.

## Product themes

A product may ship its own mapping of the same role names (for example a warmer canvas for an editorial product) as `tokens/semantic/<product>/theme.json`. It reuses the primitive scales, documents any new role in `foundations/color.md`, passes the contrast test, and builds to its own CSS file. It never forks components or adds hues.

## System preference without a stored choice

The default follows `prefers-color-scheme`. When no stored choice exists, listening for changes to the media query and updating the attribute keeps the product in step with the operating system until the user makes a choice.
