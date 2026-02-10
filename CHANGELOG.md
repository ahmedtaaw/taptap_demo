# Changelog

All notable changes to the TapTap Design System will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-02-10

### Added
- Initial release of TapTap Design System
- Complete color palette with neutral, primary, auxiliary, and semantic colors
- Typography scale with 7 predefined sizes (H1-Caption)
- Button component with 4 variants (primary, outline, ghost, link)
- IconButton component with 3 shape options (fillet, round, square)
- Tailwind CSS preset for seamless integration
- Design tokens exported as TypeScript constants
- Full TypeScript support with type definitions
- Optimized for AI vibe-coding tools (Lovable, Cursor, v0)

### Design System Coverage
- ✅ Colors: Complete palette from Figma (100+ values)
- ✅ Typography: Font families, sizes, weights (exactly as specified)
- ⚠️ Spacing: Limited to 4 documented values (0, 4px, 8px, 40px)
- ✅ Components: Button, IconButton (all variants and states)
- ⚠️ Border Radius: Placeholder values (awaiting design specification)

### Design Contract Compliance
- ✅ Zero invented color values
- ✅ Zero extrapolated spacing beyond documented values
- ✅ All typography matches PDF specifications exactly
- ✅ Component measurements match design specs precisely
- ⚠️ Border radius uses Tailwind defaults (pending official spec)

### Package Configuration
- CommonJS module format for maximum NPM compatibility
- Publishes only `dist/` folder (src excluded per best practices)
- Full TypeScript declarations included

### Notes
This package strictly adheres to the "no invented values" principle. Only design tokens explicitly documented in the source PDFs are included. Placeholder values are clearly marked and require design team confirmation before use in production.

[1.0.0]: https://github.com/ahmedtaaw/taptap_demo/releases/tag/v1.0.0
