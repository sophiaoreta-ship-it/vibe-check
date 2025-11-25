'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { heroTitle, heroSubtitle, heroButton } from '../lib/animations'
import SubmitGameForm from './SubmitGameForm'

export default function Hero() {
    const [isSubmitOpen, setIsSubmitOpen] = useState(false)

    return (
        <section className="relative w-full overflow-hidden rounded-b-[12px] sm:rounded-b-[16px] md:rounded-b-[20px] lg:rounded-b-[24px]" style={{ minHeight: '80vh' }}>
            {/* Background images with parallax effect */}
            <motion.div
                aria-hidden
                className="absolute inset-0"
                style={{
                    backgroundImage: 'url(/assets/figma/hifi/Desktopbg.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}
            >
            </motion.div>

            <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 flex flex-col" style={{ minHeight: '80vh' }}>
                <nav className="w-full flex items-center justify-center pt-2 sm:pt-3 md:pt-4 lg:pt-6">
                    <div className="backdrop-blur-xl rounded-full px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[364px]">
                        {/* Home */}
                        <motion.a
                            className="text-white text-[10px] sm:text-xs md:text-sm lg:text-[18px] font-inter relative px-1 sm:px-1.5 py-1 rounded-md transition-all duration-300 group hover:text-[#2ECCF8] whitespace-nowrap"
                            href="#top"
                            whileTap={{ scale: 0.95 }}
                        >
                            Home
                        </motion.a>

                        <span className="bg-white/50 rounded-full w-0.5 h-0.5 sm:w-1 sm:h-1 flex-shrink-0" />

                        {/* Build */}
                        <motion.a
                            className="text-white text-[10px] sm:text-xs md:text-sm lg:text-[18px] font-inter relative px-1 sm:px-1.5 py-1 rounded-md transition-all duration-300 group hover:text-[#2ECCF8] whitespace-nowrap"
                            href="#build"
                            whileTap={{ scale: 0.95 }}
                        >
                            Build
                        </motion.a>

                        {/* Logo - centered between Build and $CHECK */}
                        <motion.a
                            href="https://checkmate.foundation"
                            target="_blank"
                            rel="noreferrer"
                            className="mx-0.5 sm:mx-1 flex items-center justify-center min-w-[40px] min-h-[40px] sm:min-w-[50px] sm:min-h-[50px] md:min-w-[60px] md:min-h-[60px] lg:min-w-[70px] lg:min-h-[70px]"
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                        >
                            <img
                                src="/assets/figma/hifi/logo2.png"
                                alt="VibeCheck Logo"
                                className="object-contain w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] lg:w-[70px] lg:h-[70px]"
                                onError={(e) => {
                                    console.error('Logo failed to load:', e.currentTarget.src);
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </motion.a>

                        {/* $CHECK */}
                        <motion.a
                            className="text-white text-[10px] sm:text-xs md:text-sm lg:text-[18px] font-inter relative px-1 sm:px-1.5 py-1 rounded-md transition-all duration-300 group hover:text-[#2ECCF8] whitespace-nowrap"
                            href="#"
                            whileTap={{ scale: 0.95 }}
                        >
                            $CHECK
                        </motion.a>

                        <span className="bg-white/50 rounded-full w-0.5 h-0.5 sm:w-1 sm:h-1 flex-shrink-0" />

                        {/* Vibe */}
                        <motion.a
                            className="text-white text-[10px] sm:text-xs md:text-sm lg:text-[18px] font-inter relative px-1 sm:px-1.5 py-1 rounded-md transition-all duration-300 group hover:text-[#2ECCF8] whitespace-nowrap"
                            href="#"
                            whileTap={{ scale: 0.95 }}
                        >
                            Vibe
                        </motion.a>
                    </div>
                </nav>

                <div className="flex-1 flex flex-col items-center justify-center pb-6 sm:pb-8">
                    <div className="text-center w-full max-w-5xl px-2 sm:px-4">
                        <motion.h1
                            className="font-sora text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-[72px] leading-[1.1] sm:leading-[1.15] tracking-[-0.02em] [text-shadow:0_1px_12px_theme(colors.brand.cyan)] px-2 sm:px-4"
                            variants={heroTitle}
                            initial="hidden"
                            animate="visible"
                        >
                            Build with AI.<br />
                            Launch with $CHECK.
                        </motion.h1>
                    <motion.p
                        className="mt-3 sm:mt-4 md:mt-6 lg:mt-8 xl:mt-[40px] text-white/70 text-sm sm:text-base md:text-lg lg:text-[20px] font-inter px-2 sm:px-4 w-full max-w-[90%] sm:max-w-[600px] md:max-w-[800px] mx-auto"
                        variants={heroSubtitle}
                        initial="hidden"
                        animate="visible"
                    >
                        AI lets anyone build.<br />
                        Crypto democratizes fundraising.<br />
                        Backed by Animoca Brands.
                    </motion.p>
                    <motion.div
                        className="mt-4 sm:mt-6 md:mt-8 lg:mt-[32px] xl:mt-[40px] inline-flex"
                        variants={heroButton}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.button
                            onClick={() => setIsSubmitOpen(true)}
                            className="
                                group relative flex flex-row justify-center items-center
                                font-sora font-bold text-base sm:text-lg md:text-[20px] leading-[16px]
                                w-[200px] sm:w-[220px] md:w-[240px] lg:w-[258px]
                                h-[48px] sm:h-[52px] md:h-[56px]
                            "
                            style={{
                                padding: '10px',
                                gap: '10px',
                                color: '#A4E1FF',
                                letterSpacing: '0px',
                                background: 'radial-gradient(38.24% 357.14% at 50% 50%, #0A1A3D 0%, #000000 100%)',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                borderRadius: '50px',
                                boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)',
                            }}
                            whileHover={{
                                color: '#FFFFFF',
                                boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)'
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div
                                className="absolute inset-0 rounded-full pointer-events-none transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-100"
                                style={{
                                    background: 'radial-gradient(61.19% 571.43% at 50% 50%, #4F73B2 0%, #0A2D4D 100%)',
                                    borderRadius: '50px',
                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                    boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px 0px #2ED9F8, inset 0px -24px 32px 0px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)',
                                }}
                            />
                            <span className="relative z-10" style={{ textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)' }}>
                                Submit Game
                            </span>
                        </motion.button>
                    </motion.div>
                    </div>
                </div>
            </div>
            {/* Submit Game modal */}
            <SubmitGameForm isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
        </section>
    )
}
