'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Variants } from 'framer-motion'

interface ScrollRevealProps {
	children: React.ReactNode
	variants?: Variants
	className?: string
	delay?: number
	once?: boolean
}

export default function ScrollReveal({
	children,
	variants,
	className,
	delay = 0,
	once = true,
}: ScrollRevealProps) {
	const ref = useRef(null)
	const isInView = useInView(ref, { once, margin: '-100px' })

	const defaultVariants: Variants = {
		hidden: { opacity: 0, y: 30 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.3,
				ease: [0.16, 1, 0.3, 1],
				delay,
			},
		},
	}

	return (
		<motion.div
			ref={ref}
			initial="hidden"
			animate={isInView ? 'visible' : 'hidden'}
			variants={variants || defaultVariants}
			className={className}
		>
			{children}
		</motion.div>
	)
}


