'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { fadeInUp, staggerContainer } from '../lib/animations'
import SubmitGameForm from './SubmitGameForm'

export default function CTA() {
	const [isSubmitOpen, setIsSubmitOpen] = useState(false)

	return (
		<section className="w-full">
			<motion.div 
				className="w-full flex flex-col justify-center items-center relative overflow-hidden"
				style={{
					padding: '80px 10px',
					gap: '48px',
					width: '100%',
					height: '800px',
					backgroundImage: 'url(/assets/figma/hifi/imgFrame1000012217.jpg)',
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
					borderRadius: '30px 30px 0px 0px',
				}}
				variants={staggerContainer}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: '-100px' }}
			>
				{/* Frame 1000012230 - Inner container */}
				<motion.div 
					className="flex flex-col items-center"
					style={{
						width: '100%',
						maxWidth: '1439px',
						padding: '0px 80px',
						gap: '48px',
						height: '400px',
					}}
					variants={staggerContainer}
				>
					{/* Powered by logo/image */}
					<ScrollReveal variants={fadeInUp}>
						<div 
							className="relative"
							style={{
								width: '139px',
								height: '84px',
							}}
						>
							<img 
								src="/assets/figma/hifi/animocalogo.png" 
								alt="Powered by"
								className="w-full h-full object-contain"
							/>
						</div>
					</ScrollReveal>

					{/* Main text */}
					<ScrollReveal variants={fadeInUp} delay={0.1}>
						<p className="text-center text-[26px] sm:text-[32px] md:text-[40px] leading-[1.3] sm:leading-[1.35] md:leading-[1.4] max-w-6xl mx-auto text-white font-sora">
							AI-powered builders launching strategy games with the <span className="text-[#2ECCF8]">$CHECK token</span> for millions of players across the <span className="text-[#2ECCF8]">Animoca + Chess.com ecosystem</span>.
						</p>
					</ScrollReveal>

					{/* Button container */}
					<ScrollReveal variants={fadeInUp} delay={0.2}>
						<motion.div
							className="flex flex-col items-center sm:items-start"
							style={{
								padding: '6px',
								gap: '8px',
								width: '270px',
								height: '68px',
								background: 'rgba(32, 59, 107, 0.3)',
								borderRadius: '100px',
							}}
						>
							<motion.button
								onClick={() => setIsSubmitOpen(true)}
								className="
									group relative flex flex-row justify-center items-center
									font-sora font-bold
								"
								style={{
									width: '258px',
									height: '56px',
									padding: '10px',
									gap: '10px',
									color: '#A4E1FF',
									background: 'radial-gradient(61.19% 571.43% at 50% 50%, #112E63 0%, #000000 100%)',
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
								<span 
									className="relative z-10"
									style={{
										fontSize: '20px',
										lineHeight: '16px',
										letterSpacing: '0px',
										textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
									}}
								>
									Start Building
								</span>
							</motion.button>
						</motion.div>
					</ScrollReveal>
				</motion.div>
			</motion.div>
			<SubmitGameForm isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
		</section>
	)
}
