# Project Rules

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Context + Hooks
- **Data Persistence**: localStorage (Mock Data initially)
- **Icons**: react-icons
- **Charts**: recharts

## Code Style
- **Functional Components**: Use `const Component = () => {}` syntax
- **Exports**: Named exports preferred over default exports
- **Types**: Define interfaces/types in `lib/types.ts` or co-located if specific
- **Tailwind**: Use utility classes, minimal custom CSS
- **Imports**: Use absolute imports `@/` where possible

## Project Structure
- `app/`: App router pages and layouts
- `components/`: Reusable UI components
  - `components/ui/`: Generic UI elements (Buttons, Inputs, Cards)
  - `components/layout/`: Layout specific (Sidebar, Header)
  - `components/feature/`: Feature specific (projects, blog, etc.)
- `lib/`: Utilities, types, data
- `context/`: React context providers

## Naming Conventions
- **Files**: PascalCase for components (`Button.tsx`), camelCase for utilities (`formatDate.ts`)
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE

## Context Engineering
- Always check `examples/` for patterns before implementing complex features.
- Update `CLAUDE.md` if new conventions are established.
