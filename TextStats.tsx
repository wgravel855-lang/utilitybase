"use client";

// Client shell: owns the command-menu open state and global ⌘K shortcut,
// wrapping the server-rendered page content.
import { useEffect, useState, type ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { CommandMenu } from "@/components/search/CommandMenu";

export function Shell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const onOpen = () => setSearchOpen(true);
    window.addEventListener("ub:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ub:open-search", onOpen);
    };
  }, []);

  return (
    <>
      <Header onOpenSearch={() => setSearchOpen(true)} />
      {children}
      <CommandMenu open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
