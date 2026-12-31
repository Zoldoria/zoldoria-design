# Application Shell

Every Zoldoria product is framed by one of three shells. The shells share the brand layer and leave the working area to the product, so a future tool can be nothing like Image Tools and still be unmistakably Zoldoria.

## Archetypes

### Ecosystem shell

A navigation rail with the product switcher, a top bar with breadcrumb, status, theme switch, help and account, a working area and a footer. For products that live inside a signed-in workspace with several destinations (libraries, history, settings).

```
┌────────┬──────────────────────────────────────┐
│ Zoldoria│ Zoldoria › Image Tools › Overview   │
│         │                            ◐ ? (SA) │
│ Products├──────────────────────────────────────┤
│ ● Image │  Page title               [Primary]  │
│   Tools │  Working area (product-owned)        │
│ Libraries                                     │
│ Account │                                      │
│ ─────── │──────────────────────────────────────│
│ v0.1    │ Privacy · Terms · Status             │
└────────┴──────────────────────────────────────┘
```

### Focused tool shell

A single top bar (lockup, status, theme, optional account) and a working area that leads. The Image Tools default: there is nowhere else to go, so the task is the interface. Settings panels may sit beside the working area from the xl breakpoint.

### Documentation shell

Top navigation plus a local table of contents and a reading column. For help centers and guides; this showcase uses it.

## What every shell shares

| Element | Rule |
| --- | --- |
| Brand | The glyph (or the emblem at larger sizes) with the wordmark in Bricolage Grotesque 700 and the product name in Hanken Grotesk regular |
| Rail | `bg.rail` (teal 950) in both themes, 256px expanded and 72px collapsed, the lantern marker on the current item |
| Theme switch | Icon button at the end of the top bar; its label names the theme it will switch to; the choice persists and honors the system preference by default |
| Typography | `heading.1` for the page title, `heading.2` for sections, `text.body.md` default |
| Focus | The system focus ring everywhere |
| Privacy line | Where files or personal data are handled, a plain sentence in the footer or near the action: "Files are processed on your device and never uploaded" |

## What products customize

- Whether a rail exists and which items it holds; the navigation model of the working area.
- Whether accounts exist; anonymous products show a processing status where the avatar would be.
- Default theme, density, page layout and the footer's presence.
- Product-specific semantic roles in their own theme file when a genuine need exists (documented in `foundations/color.md`).

Products do not change typefaces, radii, motion, the focus ring or the rail color, and do not add visual effects.

## Responsive behavior

- **Phone:** no rail. A menu button opens the rail as a drawer (a dialog with scrim and focus trap). Primary actions sit at the bottom of the working area. The top bar keeps the lockup and the theme switch; optional items (status text, badges) hide.
- **Tablet:** top bar with breadcrumb; tabs scroll; panels stack below the working area.
- **Laptop and up:** rail from lg (icons) and xl (expanded); settings panels become sticky; tables gain columns.

## Navigation extensions

A product may add a command menu (Ctrl/Cmd+K), recent items or a product-specific switcher inside the rail or top bar. These keep the depth layers (`depth.dropdown` for menus), the focus behavior of popovers and the system's type roles.
