"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"

export function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="
        fixed top-6 right-6 z-50
        h-11 w-11
        rounded-full
        bg-white/90 dark:bg-[#0b1220]/80
        backdrop-blur
        shadow-[0_14px_35px_rgba(15,23,42,0.12)]
        ring-1 ring-black/5 dark:ring-white/10
        transition-all duration-300
        hover:scale-[1.03]
        active:scale-[0.98]
      "
            aria-label="Toggle theme"
        >
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                    {theme === "dark" ? (
                        <motion.div
                            key="moon"
                            initial={{ y: 10, opacity: 0, rotate: 25 }}
                            animate={{ y: 0, opacity: 1, rotate: 0 }}
                            exit={{ y: -10, opacity: 0, rotate: -25 }}
                            transition={{ duration: 0.25 }}
                        >
                            <Moon className="w-5 h-5 text-indigo-300" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="sun"
                            initial={{ y: 10, opacity: 0, rotate: 25 }}
                            animate={{ y: 0, opacity: 1, rotate: 0 }}
                            exit={{ y: -10, opacity: 0, rotate: -25 }}
                            transition={{ duration: 0.25 }}
                        >
                            <Sun className="w-5 h-5 text-amber-500" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </button>
    )
}