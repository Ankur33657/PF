'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import {Moon,Sun} from "lucide-react"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Wait until mounted on client to avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted">
        ...
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className=" p-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      aria-label="Toggle theme"
    >
      {isDark ?  <Sun/> : <Moon/>}
    </button>
  );
}