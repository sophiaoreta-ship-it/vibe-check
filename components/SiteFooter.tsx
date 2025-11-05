'use client'

import { motion } from 'framer-motion'
import { fadeIn } from '../lib/animations'

export default function SiteFooter() {
	const socialIcons = [
		{ name: 'Discord', src: '/assets/figma/hifi/ic_outline-discord.png', alt: 'Discord' },
		{ name: 'Twitter', src: '/assets/figma/hifi/prime_twitter.png', alt: 'Twitter' },
		{ name: 'YouTube', src: '/assets/figma/hifi/mdi_youtube.png', alt: 'YouTube' },
		{ name: 'Twitch', src: '/assets/figma/hifi/basil_twitch-solid.png', alt: 'Twitch' },
		{ name: 'Facebook', src: '/assets/figma/hifi/mdi_facebook.png', alt: 'Facebook' },
	]

	return (
		<motion.footer 
			className="w-full px-4 sm:px-6 lg:px-8 border-t border-white/10 flex items-center justify-center"
			style={{ height: '80px' }}
			variants={fadeIn}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
		>
			<div className="mx-auto max-w-screen-xl flex flex-col items-center justify-center text-white/70 font-inter text-xs sm:text-sm">
				<div className="text-center flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
					<div className="flex items-center gap-3 sm:gap-4">
						{socialIcons.map((icon) => (
							<img 
								key={icon.name}
								src={icon.src} 
								alt={icon.alt}
								className="object-contain opacity-70"
								style={{ width: '20px', height: '20px' }}
							/>
						))}
					</div>
					| © 2025 Vibes$CHECK. Terms of Use and License Agreement
				</div>
			</div>
		</motion.footer>
	)
}


