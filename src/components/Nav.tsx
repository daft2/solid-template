import { useLocation } from "@solidjs/router";
import ThemeToggle from "~/components/ThemeToggle";

export default function Nav() {
  const location = useLocation();
  const active = (path: string) =>
    path == location.pathname
      ? "border-sky-400 dark:border-sky-400"
      : "border-transparent hover:border-sky-400 dark:hover:border-sky-400";
  return (
    <nav class="bg-sky-800 dark:bg-slate-900 transition-colors duration-300">
      <ul class="container flex items-center p-3 text-gray-200">
        <li class={`border-b-2 ${active("/")} mx-1.5 sm:mx-6`}>
          <a href="/">Home</a>
        </li>
        <li class={`border-b-2 ${active("/about")} mx-1.5 sm:mx-6`}>
          <a href="/about">About</a>
        </li>
        <li class="ml-auto">
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}
