# Usage Examples

Practical examples of using the TapTap Design System.

## Button Examples

### Basic Buttons

```tsx
import { Button } from '@taptap/design-system';

// Primary button (default)
<Button>Click Me</Button>

// All sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

// All variants
<Button variant="primary">Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

### Buttons with Icons

```tsx
import { Button } from '@taptap/design-system';
import { PlusIcon, TrashIcon, ArrowRightIcon } from 'your-icon-library';

// Left icon
<Button leftIcon={<PlusIcon />}>
  Add Item
</Button>

// Right icon
<Button rightIcon={<ArrowRightIcon />}>
  Next
</Button>

// Both icons (not recommended per design system)
<Button 
  leftIcon={<PlusIcon />}
  rightIcon={<ArrowRightIcon />}
>
  Continue
</Button>
```

### Danger Buttons

```tsx
import { Button } from '@taptap/design-system';
import { TrashIcon } from 'your-icon-library';

// Danger variants
<Button intent="danger" variant="primary">
  Delete
</Button>

<Button intent="danger" variant="outline">
  Remove
</Button>

<Button intent="danger" variant="ghost" leftIcon={<TrashIcon />}>
  Delete File
</Button>

<Button intent="danger" variant="link">
  Cancel Account
</Button>
```

### Button States

```tsx
import { Button } from '@taptap/design-system';

// Disabled state
<Button disabled>Disabled</Button>

// Loading state (implement yourself)
<Button disabled>
  <LoadingSpinner /> Loading...
</Button>

// Active/pressed (automatic via CSS)
<Button>Hover/Press Me</Button>
```

## IconButton Examples

### Basic Icon Buttons

```tsx
import { IconButton } from '@taptap/design-system';
import { SearchIcon, CloseIcon, MenuIcon } from 'your-icon-library';

// Default (fillet shape)
<IconButton icon={<SearchIcon />} />

// All sizes
<IconButton icon={<SearchIcon />} size="small" />
<IconButton icon={<SearchIcon />} size="medium" />
<IconButton icon={<SearchIcon />} size="large" />

// All variants
<IconButton icon={<SearchIcon />} variant="primary" />
<IconButton icon={<SearchIcon />} variant="outline" />
<IconButton icon={<SearchIcon />} variant="ghost" />
```

### Icon Button Shapes

```tsx
import { IconButton } from '@taptap/design-system';
import { CloseIcon } from 'your-icon-library';

// Fillet (rounded corners)
<IconButton icon={<CloseIcon />} shape="fillet" />

// Round (circular)
<IconButton icon={<CloseIcon />} shape="round" />

// Square (sharp corners)
<IconButton icon={<CloseIcon />} shape="square" />
```

### Danger Icon Buttons

```tsx
import { IconButton } from '@taptap/design-system';
import { TrashIcon } from 'your-icon-library';

<IconButton 
  icon={<TrashIcon />} 
  intent="danger" 
  variant="primary"
/>

<IconButton 
  icon={<TrashIcon />} 
  intent="danger" 
  variant="ghost"
  shape="round"
/>
```

## Using Design Tokens Directly

### In TypeScript/JavaScript

```tsx
import { colors, typography, spacing } from '@taptap/design-system';

const styles = {
  container: {
    backgroundColor: colors.primary[600],
    color: colors.white,
    padding: spacing[2],
    borderRadius: '8px',
  },
  heading: {
    fontSize: typography.fontSize.h2[0],
    lineHeight: typography.fontSize.h2[1],
    fontWeight: typography.fontWeight.medium,
  },
};
```

### With Tailwind CSS

```tsx
import { Button } from '@taptap/design-system';

function Card() {
  return (
    <div className="bg-neutral-50 rounded-md p-4 border border-neutral-300">
      <h2 className="text-h2 font-medium text-neutral-700 mb-2">
        Card Title
      </h2>
      <p className="text-body text-neutral-600 mb-4">
        Card description text goes here.
      </p>
      <div className="flex gap-2">
        <Button variant="primary">Primary Action</Button>
        <Button variant="outline">Secondary</Button>
      </div>
    </div>
  );
}
```

## Form Examples

```tsx
import { Button } from '@taptap/design-system';

function LoginForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-body font-medium text-neutral-700 mb-1">
          Email
        </label>
        <input
          type="email"
          className="w-full h-button-md px-2 border border-neutral-300 rounded-md text-body focus:border-primary-600 focus:outline-none"
          placeholder="Enter your email"
        />
      </div>
      
      <div>
        <label className="block text-body font-medium text-neutral-700 mb-1">
          Password
        </label>
        <input
          type="password"
          className="w-full h-button-md px-2 border border-neutral-300 rounded-md text-body focus:border-primary-600 focus:outline-none"
          placeholder="Enter your password"
        />
      </div>
      
      <div className="flex gap-2">
        <Button type="submit" variant="primary" className="flex-1">
          Log In
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  );
}
```

## Alert/Notification Examples

```tsx
import { colors } from '@taptap/design-system';

function Alerts() {
  return (
    <div className="space-y-2">
      {/* Success */}
      <div className="bg-success-50 border border-success-600 rounded-md p-2">
        <p className="text-body text-success-700">
          ✓ Operation completed successfully
        </p>
      </div>
      
      {/* Warning */}
      <div className="bg-warning-50 border border-warning-600 rounded-md p-2">
        <p className="text-body text-warning-700">
          ⚠ Please review before continuing
        </p>
      </div>
      
      {/* Danger */}
      <div className="bg-danger-50 border border-danger-600 rounded-md p-2">
        <p className="text-body text-danger-700">
          ✗ An error occurred
        </p>
      </div>
      
      {/* Info */}
      <div className="bg-info-50 border border-info-600 rounded-md p-2">
        <p className="text-body text-info-700">
          ℹ For your information
        </p>
      </div>
    </div>
  );
}
```

## AI Prompting Examples

When using with AI coding tools, try these prompts:

```
✅ "Create a primary button with a plus icon on the left"
✅ "Add a danger outline button for delete action"
✅ "Make a round ghost icon button with close icon"
✅ "Use the primary-600 color for the header background"
✅ "Create a form with medium-sized buttons using TapTap design tokens"
✅ "Add a card with neutral-50 background and neutral-300 border"
```

These prompts work well because they reference:
- Specific component variants
- Design token names
- Size options
- Intent/semantic meanings
