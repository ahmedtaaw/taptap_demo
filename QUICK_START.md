# Quick Start Guide

Get up and running with the TapTap Design System in 5 minutes.

## Step 1: Install (30 seconds)

```bash
npm install @taptap/design-system react tailwindcss
```

## Step 2: Configure Tailwind (1 minute)

Create or update `tailwind.config.js`:

```js
module.exports = {
  presets: [require('@taptap/design-system/dist/config/tailwind-preset')],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@taptap/design-system/dist/**/*.js',
  ],
};
```

## Step 3: Use Components (2 minutes)

```tsx
import { Button, IconButton } from '@taptap/design-system';

function App() {
  return (
    <div className="p-4">
      {/* Basic button */}
      <Button variant="primary">
        Click Me
      </Button>

      {/* Button with icon */}
      <Button variant="outline" leftIcon={<PlusIcon />}>
        Add Item
      </Button>

      {/* Danger button */}
      <Button variant="primary" intent="danger">
        Delete
      </Button>

      {/* Icon-only button */}
      <IconButton 
        variant="ghost" 
        shape="round"
        icon={<SearchIcon />}
      />
    </div>
  );
}
```

## Step 4: Use Design Tokens (1 minute)

```tsx
import { colors } from '@taptap/design-system';

// In styled-components
const Header = styled.div`
  background: ${colors.primary[600]};
  color: ${colors.white};
`;

// In Tailwind classes
<div className="bg-primary-600 text-white rounded-md p-4">
  <h1 className="text-h1 font-medium">Hello TapTap</h1>
  <p className="text-body text-neutral-600">Design system is working!</p>
</div>
```

## Done! 🎉

You're now using the TapTap Design System. 

**Next steps:**
- Browse `USAGE_EXAMPLES.md` for more patterns
- Check `README.md` for complete documentation
- Explore available design tokens in `src/config/tokens.ts`

## Common Patterns

### Form with Buttons
```tsx
<form className="space-y-4">
  <input 
    className="w-full h-button-md px-2 border border-neutral-300 rounded-md"
    placeholder="Enter text"
  />
  <div className="flex gap-2">
    <Button type="submit" variant="primary">Submit</Button>
    <Button type="button" variant="outline">Cancel</Button>
  </div>
</form>
```

### Card Component
```tsx
<div className="bg-white border border-neutral-300 rounded-md p-4 shadow-sm">
  <h3 className="text-title font-medium text-neutral-700 mb-2">
    Card Title
  </h3>
  <p className="text-body text-neutral-600 mb-4">
    Card content goes here
  </p>
  <Button variant="ghost" size="small">Learn More</Button>
</div>
```

### Action Bar
```tsx
<div className="flex items-center justify-between bg-neutral-50 p-2 rounded-md">
  <span className="text-body text-neutral-700">3 items selected</span>
  <div className="flex gap-1">
    <IconButton 
      variant="ghost" 
      icon={<EditIcon />}
      aria-label="Edit"
    />
    <IconButton 
      variant="ghost" 
      intent="danger"
      icon={<TrashIcon />}
      aria-label="Delete"
    />
  </div>
</div>
```

## Troubleshooting

**Tailwind classes not working?**
- Make sure you've added the preset to `tailwind.config.js`
- Verify content paths include your source files
- Restart your dev server

**TypeScript errors?**
- Install `@types/react`
- Make sure TypeScript version is 5.0+

**Components not found?**
- Check that the package is installed: `npm list @taptap/design-system`
- Verify imports: `import { Button } from '@taptap/design-system'`

Need more help? Check the full README.md!
