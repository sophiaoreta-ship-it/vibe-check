'use client'

import { motion } from 'framer-motion'
import { fadeIn } from '../lib/animations'

export default function SiteFooter() {
	const socialIcons = [
		{ name: 'X', src: '/assets/figma/hifi/prime_twitter.png', alt: 'X (Checkmate Foundation)', href: 'https://x.com/CheckmateFDN' },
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
							<a
								key={icon.name}
								href={icon.href}
								target="_blank"
								rel="noreferrer"
								className="inline-flex"
							>
								<img 
									src={icon.src} 
									alt={icon.alt}
									className="object-contain opacity-70 hover:opacity-100 transition"
									style={{ width: '20px', height: '20px' }}
								/>
							</a>
						))}
					</div>
					| © 2025{' '}
					<a
						href="https://checkmate.foundation"
						target="_blank"
						rel="noreferrer"
						className="underline-offset-2 hover:underline text-white/80"
					>
						Checkmate Foundation
					</a>
					. Terms of Use and License Agreement
				</div>
			</div>
		</motion.footer>
	)
}


