export type Item = {
  id: string;
  name: string;
  category: string;
  description: string;
};

export const items: Item[] = [
  {
    id: "1",
    name: "Quick Start Guide",
    category: "Getting Started",
    description:
      "Clone the repo, install dependencies, and run the dev server in seconds. A minimal setup with sensible defaults gets you moving fast.",
  },
  {
    id: "2",
    name: "File-Based Routing",
    category: "Getting Started",
    description:
      "Pages live in src/routes/. Add a file, get a route. Nested layouts, dynamic segments, and catch-all routes are all supported out of the box.",
  },
  {
    id: "3",
    name: "Kobalte UI Primitives",
    category: "Components",
    description:
      "Accessible, unstyled UI components powered by Kobalte. Dialogs, selects, tooltips, and more — fully composable and keyboard-navigable.",
  },
  {
    id: "4",
    name: "Dark Mode Toggle",
    category: "Components",
    description:
      "A theme toggle in the nav switches between Light, Dark, and System modes. Preference is persisted in localStorage via a custom signal utility.",
  },
  {
    id: "5",
    name: "createStorageSignal",
    category: "Utilities",
    description:
      "A thin wrapper around SolidJS createSignal that syncs state to localStorage. Drop-in replacement for persistent client-side state.",
  },
  {
    id: "6",
    name: "Tailwind v4 + CSS Variables",
    category: "Utilities",
    description:
      "Styling is handled with Tailwind v4. Dark mode uses CSS custom properties so theme switches apply instantly without a flash of unstyled content.",
  },
  {
    id: "7",
    name: "Type-Safe Data Layer",
    category: "Data",
    description:
      "Define your data shapes with TypeScript interfaces and co-locate sample data in src/data/. Easy to swap for a real API or Convex backend.",
  },
  {
    id: "8",
    name: "Plus Jakarta Sans",
    category: "Data",
    description:
      "The template ships with Plus Jakarta Sans loaded via @fontsource. Clean, modern, and variable-weight — no external font network requests needed.",
  },
];
