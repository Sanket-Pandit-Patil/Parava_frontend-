"use client"

import React from "react"
import { motion } from "framer-motion"

export const BackgroundBlobs = () => {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
            {/* 
                Refined pill-highlight pattern.
                Thicker bars and higher blur for absolute fidelity with the 414 reference.
                Dark mode variants added for a subtle glow.
            */}

            {/* LEFT stack pills - Light blue (#e7efff) */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 0.7, x: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute left-[-180px] top-[240px] w-[500px] h-[120px] rounded-full bg-[#e7efff] dark:bg-indigo-900/20 blur-[70px]"
            />
            <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 0.6, x: 0 }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                className="absolute left-[-100px] top-[340px] w-[620px] h-[120px] rounded-full bg-[#e7efff] dark:bg-indigo-900/20 blur-[80px]"
            />
            <motion.div
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
                className="absolute left-[-120px] top-[440px] w-[540px] h-[120px] rounded-full bg-[#e7efff] dark:bg-indigo-900/20 blur-[70px]"
            />

            {/* RIGHT stack pills - Light blue (#e7efff) */}
            <motion.div
                initial={{ opacity: 0, x: 120 }}
                animate={{ opacity: 0.7, x: 0 }}
                transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }}
                className="absolute right-[-200px] top-[120px] w-[720px] h-[140px] rounded-full bg-[#e7efff] dark:bg-blue-900/20 blur-[90px]"
            />
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 0.6, x: 0 }}
                transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
                className="absolute right-[-160px] top-[240px] w-[620px] h-[140px] rounded-full bg-[#e7efff] dark:bg-blue-900/20 blur-[90px]"
            />
            <motion.div
                initial={{ opacity: 0, x: 120 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 1.8, delay: 0.7, ease: "easeOut" }}
                className="absolute right-[-200px] top-[360px] w-[720px] h-[140px] rounded-full bg-[#e7efff] dark:bg-blue-900/20 blur-[90px]"
            />

            {/* Overall center brightness wash */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />
        </div>
    )
}