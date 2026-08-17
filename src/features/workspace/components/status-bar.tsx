"use client";

import { Shuffle } from "lucide-react";

export function StatusBar() {
  return (
    <footer className="pointer-events-none absolute bottom-0 right-0 flex h-8 items-center gap-4 rounded-tl-lg bg-obsidian-muted px-3 text-[13px] font-semibold text-obsidian-faint">
      <span>2 条反向链接</span>
      <span>1,946 个词</span>
      <span>3,502 个字符</span>
      <Shuffle className="h-4 w-4 text-red-500" />
    </footer>
  );
}
