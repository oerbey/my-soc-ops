# Copilot Instructions

## Design Guide: Minimalist Mono

### Philosophy
Minimalist Mono is a stripped-back, elegant aesthetic that prioritizes clarity through constraint. Avoid visual noise. Embrace negative space, precise typography, and a restricted palette.

### Color Palette
- **Primary**: `#000000` (black)
- **Secondary**: `#ffffff` (white)
- **Neutral Grays**: `#f5f5f5`, `#e5e5e5`, `#d4d4d4`, `#a8a8a8`, `#666666`
- **Accent (Interactive)**: `#1a1a1a` (subtle dark accent for focus states)

### Typography
- **System Font**: `system-ui, -apple-system, sans-serif` (native system fonts only)
- **Font Weights**: Regular (400) for body, Medium (500) for emphasis, Bold (700) for headings only
- **Hierarchy**:
  - Page titles: `text-4xl font-bold`
  - Section headings: `text-2xl font-bold`
  - Component headings: `text-lg font-bold`
  - Body text: `text-base` or `text-sm`
  - Captions: `text-xs text-gray-600`

### Spacing & Layout
- **Base unit**: 4px (Tailwind default)
- **Grid system**: Use Tailwind grid for layout structure
- **Padding**: `p-4`, `p-6`, `p-8` for major sections; `p-2`, `p-3` for components
- **Gaps**: Minimal `gap-2` or `gap-4` between elements
- **Borders**: 1px solid `#e5e5e5` or omit entirely in favor of negative space

### Components
- **Buttons**: 
  - Background: Black (`bg-black`) with white text
  - Hover: Slightly lighter (`bg-gray-900`)
  - Disabled: Gray (`bg-gray-300`)
  - Padding: `px-6 py-3` (comfortable touch target)
- **Cards**: Minimal borders, use shadow only for elevation (`shadow-sm`)
- **Inputs**: Border only (`border border-gray-300`), no background color or subtle gray (`bg-gray-50`)
- **Modals**: Full-screen overlay with centered card, no animation

### States & Interactions
- **Hover**: Subtle opacity change or border color shift (no color change)
- **Active/Focus**: `outline-2 outline-offset-2 outline-black`
- **Transitions**: `transition-all duration-150` for all interactive elements
- **Disabled**: `opacity-50` with `cursor-not-allowed`

### Rules
- No gradients, patterns, or decorative elements
- No rounded corners except `rounded-sm` or `rounded-md` where necessary
- No shadows unless explicitly needed for elevation
- No animations except CSS transitions on state changes
- Use whitespace as a design tool; don't fill empty space
- Maximize contrast for readability

### Implementation
- Use Tailwind CSS v4 with `@theme` for custom tokens
- Apply `@apply` directives for reusable component patterns
- Keep CSS minimal; leverage Tailwind utilities
- Test on light and dark backgrounds for accessibility
