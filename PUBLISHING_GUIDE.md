# Publishing Guide

Step-by-step guide to publish the TapTap Design System to GitHub and NPM.

## Prerequisites

1. **Node.js and npm** installed (v18+ recommended)
2. **npm account** ([signup here](https://www.npmjs.com/signup))
3. **GitHub account** and repository created
4. **Git** installed locally

## Step 1: Prepare the Package

### Install Dependencies

```bash
cd taptap-design-system
npm install
```

### Build the Package

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Generate type definitions (.d.ts files)
- Output everything to the `dist/` folder

### Verify Build

```bash
# Check that dist folder was created
ls -la dist/

# You should see:
# - index.js
# - index.d.ts
# - config/
# - components/
```

## Step 2: Test Locally

Before publishing, test the package locally:

```bash
# In the design system folder
npm link

# In a test project
cd /path/to/test-project
npm link @taptap/design-system

# Try importing
import { Button } from '@taptap/design-system';
```

## Step 3: Publish to GitHub

### Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: TapTap Design System v1.0.0"
```

### Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create repository: `taptap_demo`
3. Don't initialize with README (we already have one)

### Push to GitHub

```bash
git remote add origin https://github.com/ahmedtaaw/taptap_demo.git
git branch -M main
git push -u origin main
```

### Create a Release Tag

```bash
git tag v1.0.0
git push origin v1.0.0
```

## Step 4: Publish to NPM

### Login to NPM

```bash
npm login
# Enter your npm username, password, and email
```

### Verify Package Name

Make sure the package name is available:

```bash
npm search @taptap/design-system
```

If taken, update the `name` field in `package.json` to something else:

```json
{
  "name": "@yourorg/design-system"
}
```

### Publish (Dry Run First)

```bash
# Test what will be published
npm publish --dry-run

# Review the output - make sure only dist/ and necessary files are included
```

### Publish for Real

```bash
# The package.json already includes publishConfig with "access": "public"
# So you can publish directly:
npm publish
```

### Verify Publication

```bash
# Check if it's live
npm view @taptap/design-system

# Try installing in a test project
npm install @taptap/design-system
```

## Step 5: Post-Publication

### Update README on NPM

The README.md is automatically used as the package page on npmjs.com.

### Create GitHub Release

1. Go to your GitHub repo
2. Click "Releases" → "Create a new release"
3. Tag: `v1.0.0`
4. Title: `v1.0.0 - Initial Release`
5. Description: Copy from CHANGELOG.md
6. Publish release

### Test Installation

In a fresh project:

```bash
npm install @taptap/design-system
```

Create a test file:

```tsx
import { Button, colors } from '@taptap/design-system';

console.log(colors.primary[600]); // #15C5CE

export default function App() {
  return <Button variant="primary">Test</Button>;
}
```

## Updating the Package

When making changes:

### 1. Update Version

```bash
# Patch: 1.0.0 → 1.0.1 (bug fixes)
npm version patch

# Minor: 1.0.0 → 1.1.0 (new features)
npm version minor

# Major: 1.0.0 → 2.0.0 (breaking changes)
npm version major
```

### 2. Update CHANGELOG.md

Add new version section with changes.

### 3. Build and Publish

```bash
npm run build
git push
git push --tags
npm publish
```

## Troubleshooting

### "Package name already exists"

Change the `name` in package.json or use a scope:
```json
{
  "name": "@yourcompany/design-system"
}
```

### "No access to publish"

Make sure you're logged in:
```bash
npm whoami
npm login
```

For scoped packages, use:
```bash
npm publish
# publishConfig is already set in package.json
```

### "Files missing in published package"

Check `.npmignore` and `package.json` "files" field.

### Build Errors

Make sure all peer dependencies are installed:
```bash
npm install react tailwindcss typescript
```

## Maintenance Checklist

- [ ] Code is built (`npm run build`)
- [ ] Version is updated (`npm version ...`)
- [ ] CHANGELOG.md is updated
- [ ] Git changes are committed
- [ ] Git tags are created and pushed
- [ ] Package is published to npm
- [ ] GitHub release is created
- [ ] Installation is tested in a fresh project

## Security

### NPM 2FA (Recommended)

Enable two-factor authentication:
```bash
npm profile enable-2fa
```

### Publish Confirmation

The package already includes the correct publishConfig in package.json:
```json
{
  "publishConfig": {
    "access": "public"
  }
}
```

This ensures scoped packages are publicly accessible.

## Additional Resources

- [npm Documentation](https://docs.npmjs.com/)
- [Semantic Versioning](https://semver.org/)
- [Keep a Changelog](https://keepachangelog.com/)
- [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github)

---

**Ready to publish?** Follow the steps above and you'll have your design system live in minutes!
