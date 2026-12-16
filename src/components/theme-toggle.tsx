"use client"

import { useLayoutEffect } from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  // Development remounts can drop the class set by the script in layout.tsx.
  useLayoutEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved) {
      document.documentElement.classList.toggle("dark", saved === "dark")
    }
  }, [])

  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark")
    localStorage.setItem("theme", isDark ? "dark" : "light")
  }

  return (
    <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle}>
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </Button>
  )
}
