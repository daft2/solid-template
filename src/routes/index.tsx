import { For } from "solid-js";
import { items } from "~/data/items";

export default function Home() {
  return (
    <main class="min-h-screen p-8 font-sans">
      <div class="mx-auto max-w-4xl space-y-8">

        <header>
          <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">
            solid-template
          </h1>
          <p class="mt-1 text-slate-500 dark:text-slate-400">
            SolidStart · Kobalte · Tailwind · Plus Jakarta Sans
          </p>
        </header>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <For each={items}>
            {(item) => (
              <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <div class="mb-2 flex items-start justify-between gap-3">
                  <h2 class="text-base font-semibold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </h2>
                  <span class="shrink-0 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                    {item.category}
                  </span>
                </div>
                <p class="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            )}
          </For>
        </div>

      </div>
    </main>
  );
}
