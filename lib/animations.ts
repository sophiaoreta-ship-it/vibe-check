/**
 * Animation utilities and variants for consistent motion across the app
 * Matches Figma prototype timing and easing curves
 */

import { Variants } from 'framer-motion'

// Timing constants (matching common Figma prototype values)
export const ANIMATION_DURATION = {
    fast: 0.2,
    normal: 0.3,
    slow: 0.6,
    slower: 0.8,
} as const

// Easing curves (common Figma defaults)
export const EASING = {
    easeOut: [0.16, 1, 0.3, 1], // ease-out
    easeIn: [0.4, 0, 1, 1], // ease-in
    easeInOut: [0.4, 0, 0.2, 1],
    spring: [0.68, -0.55, 0.265, 1.55],
} as const

// Scroll reveal animation variants
export const fadeInUp: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: ANIMATION_DURATION.normal,
            ease: EASING.easeOut,
        },
    },
}

export const fadeIn: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: ANIMATION_DURATION.normal,
            ease: EASING.easeOut,
        },
    },
}

export const scaleIn: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: ANIMATION_DURATION.normal,
            ease: EASING.easeOut,
        },
    },
}

// Stagger children animation
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
}

// Hero section animations
export const heroTitle: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 1.2,
            ease: EASING.easeOut,
            delay: 0.2,
        },
    },
}

export const heroSubtitle: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 1.0,
            ease: EASING.easeOut,
            delay: 0.4,
        },
    },
}

export const heroButton: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 1.0,
            ease: EASING.easeOut,
            delay: 0.6,
        },
    },
}

// Card hover animations
export const cardHover = {
    scale: 1.02,
    y: -4,
    transition: {
        duration: ANIMATION_DURATION.fast,
        ease: EASING.easeOut,
    },
}

export const cardTap = {
    scale: 0.98,
    transition: {
        duration: ANIMATION_DURATION.fast,
    },
}

// Button hover/active states
export const buttonHover = {
    scale: 1.05,
    transition: {
        duration: ANIMATION_DURATION.fast,
        ease: EASING.easeOut,
    },
}

export const buttonTap = {
    scale: 0.95,
    transition: {
        duration: ANIMATION_DURATION.fast,
    },
}

// Section reveal animation (for scroll-triggered sections)
export const sectionReveal: Variants = {
    hidden: {
        opacity: 0,
        y: 60,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: ANIMATION_DURATION.slow,
            ease: EASING.easeOut,
        },
    },
}

// Parallax variant for background elements
export const parallaxY: Variants = {
    hidden: {
        y: 0,
    },
    visible: {
        y: ['0%', '30%'],
        transition: {
            duration: ANIMATION_DURATION.slower,
            ease: EASING.easeInOut,
        },
    },
}

