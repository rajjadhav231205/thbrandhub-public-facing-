# Local UI architecture

## Workspace shell
- Fixed left navigation inspired by the IBM Design Language accordion pattern.
- Light and dark themes; the light theme is the initial default unless a local preference exists.
- Sidebar groups use nested child pages and active-row highlighting.
- The first screen is Home, not the Generator.

## Sidebar order
1. Philosophy (Introduction, Strategy)
2. Gallery
3. Typography (Typeface, Type basics, Type scale)
4. Color
5. Gradients (Generator, Directory, References)
6. Logo
7. Iconography
8. Illustration
9. Photography
10. Data visualization
11. Layout
12. Animation
13. Resources
14. What's new
15. Help

The previous 2x Grid item is replaced with Gradients. Infographics is intentionally omitted.

## Home search
- Centered responsive search with a subtle Hosteller-yellow glow.
- Results filter immediately as the user types.
- Quick access links are shown when the field is focused and empty.
- `Command + Space` on macOS and `Control + Space` on Windows/Linux open the global quick-search palette.
- The palette supports arrow-key navigation, Enter to open and Escape to close.

Note: macOS may reserve `Command + Space` for Spotlight. If the browser does not receive the event, change the Spotlight shortcut in System Settings → Keyboard → Keyboard Shortcuts → Spotlight.

## Brand previews
The Generator, Use Cases and Motion Studio remain separate from app-shell themes. Hosteller artwork continues to use the six approved solid colours.
