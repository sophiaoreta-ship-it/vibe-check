'use client'

import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { fadeInUp, staggerContainer } from '../lib/animations'

export default function About() {
	return (
		<section id="build" className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-[80px]">
			<motion.div
				className="mx-auto max-w-screen-xl flex flex-col items-center gap-3 sm:gap-4 text-center"
				variants={staggerContainer}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: '-100px' }}
			>
				<ScrollReveal variants={fadeInUp}>
					<h2 className="font-sora font-bold text-white text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-none">What Builders Get</h2>
				</ScrollReveal>
				<ScrollReveal variants={fadeInUp} delay={0.1}>
					<p className="font-inter text-base sm:text-lg md:text-[20px] text-white/70 max-w-3xl px-2">
						We help builders ship faster with AI, raise global capital, and get hands-on support.
					</p>
				</ScrollReveal>
				<motion.div
					className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full"
					variants={staggerContainer}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, margin: '-50px' }}
				>
					{/* Card 1 */}
					<motion.div
						className="relative flex flex-col justify-center items-center cursor-pointer overflow-hidden group"
						style={{
							width: '380px',
							height: '459px',
							padding: '0px 16px',
							gap: '10px',
							background: 'radial-gradient(82.46% 82.46% at 42% 22%, #030C1C 47.48%, #103882 100%), radial-gradient(circle, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
							backgroundSize: '100% 100%, 24px 24px',
							backgroundPosition: '0 0, 0 0',
							border: '1px solid rgba(255, 255, 255, 0.3)',
							borderRadius: '16px',
							boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)',
						}}
						variants={fadeInUp}
						transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
					>
						{/* Dark overlay on hover */}
						<div
							className="absolute inset-0 rounded-[16px] pointer-events-none transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-100"
							style={{
								background: 'rgba(0, 0, 0, 0.3)',
								borderRadius: '16px',
								zIndex: 1,
							}}
						/>
						<div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
							{/* Group 2 - Image container - centered */}
							<div className="relative flex-shrink-0 flex items-center justify-center" style={{ width: '267px', height: '267px', order: 0, margin: '0 auto' }}>
								{/* Ellipse 11 - Background glow */}
								<div
									className="absolute rounded-full"
									style={{
										width: '208px',
										height: '189px',
										left: '50%',
										top: '50%',
										transform: 'translate(-50%, -50%)',
										background: 'radial-gradient(50% 50% at 50% 50%, rgba(217, 217, 217, 0.8) 0%, rgba(69, 172, 235, 0.48) 48.56%, rgba(9, 4, 37, 0) 100%)',
									}}
								/>
								{/* Group 1 - Main image */}
								<div className="relative z-10 flex items-center justify-center" style={{ width: '267px', height: '267px' }}>
									<img
										src="/assets/figma/hifi/img2_image30.png"
										alt="Get Funded"
										className="w-full h-full object-contain"
									/>
								</div>
								{/* Ellipse 12 - Overlay glow */}
								<div
									className="absolute rounded-full z-20"
									style={{
										width: '113px',
										height: '113px',
										left: '50%',
										top: '50%',
										transform: 'translate(-50%, -50%)',
										background: 'radial-gradient(50% 50% at 50% 50%, rgba(217, 217, 217, 0.6) 0%, rgba(69, 172, 235, 0.36) 48.56%, rgba(9, 4, 37, 0) 100%)',
									}}
								/>
							</div>

							{/* Frame 1000012167 - Text container */}
							<div
								className="flex flex-col items-start flex-shrink-0"
								style={{
									width: '366px',
									height: '102px',
									padding: '0px',
									gap: '4px',
									order: 1,
								}}
							>
								{/* Title */}
								<h3
									className="font-sora text-white capitalize text-left"
									style={{
										width: '366px',
										height: '30px',
										fontSize: '24px',
										fontWeight: 400,
										lineHeight: '30px',
										letterSpacing: '-0.32px',
										padding: '8px 16px',
										color: '#FFFFFF',
									}}
								>
									AI-Powered Creation
								</h3>

								{/* Description */}
								<p
									className="font-inter text-left"
									style={{
										width: '366px',
										height: '68px',
										fontSize: '14px',
										fontWeight: 400,
										lineHeight: '17px',
										padding: '8px 16px',
										color: 'rgba(255, 255, 255, 0.7)',
									}}
								>
									Ship in days, not months with AI coders, RAG-connected docs, and templates that 10x your team.
								</p>
							</div>
						</div>
					</motion.div>
					{/* Card 2 */}
					<motion.div
						className="relative flex flex-col justify-center items-center cursor-pointer overflow-hidden group"
						style={{
							width: '380px',
							height: '459px',
							padding: '0px 16px',
							gap: '10px',
							background: 'radial-gradient(82.46% 82.46% at 42% 22%, #030C1C 47.48%, #103882 100%), radial-gradient(circle, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
							backgroundSize: '100% 100%, 24px 24px',
							backgroundPosition: '0 0, 0 0',
							border: '1px solid rgba(255, 255, 255, 0.3)',
							borderRadius: '16px',
							boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)',
						}}
						variants={fadeInUp}
						transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
					>
						{/* Dark overlay on hover */}
						<div
							className="absolute inset-0 rounded-[16px] pointer-events-none transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-100"
							style={{
								background: 'rgba(0, 0, 0, 0.3)',
								borderRadius: '16px',
								zIndex: 1,
							}}
						/>
						<div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
							{/* Icon/Image container - centered */}
							<div className="relative flex-shrink-0 flex items-center justify-center mb-6">
								<div className="relative flex items-center justify-center" style={{ width: '240px', height: '240px' }}>
									{/* Ellipse 11 - Background glow */}
									<div
										className="absolute rounded-full"
										style={{
											width: '190px',
											height: '200px',
											left: '50%',
											top: '50%',
											transform: 'translate(-50%, -50%)',
											background: 'radial-gradient(50% 50% at 50% 50%, #D9D9D9 0%, rgba(69, 172, 235, 0.6) 48.56%, rgba(9, 4, 37, 0) 100%)',
										}}
									/>
									{/* Group 1 - Main image */}
									<div className="relative z-10" style={{ width: '230px', height: '230px' }}>
										<img
											src="/assets/figma/hifi/buildsmart.png"
											alt="Build Smart & Fast"
											className="w-full h-full object-contain"
										/>
									</div>
									{/* Ellipse 12 - Overlay glow */}
									<div
										className="absolute rounded-full z-20"
										style={{
											width: '105px',
											height: '105px',
											left: '50%',
											top: '50%',
											transform: 'translate(-50%, -50%)',
											background: 'radial-gradient(50% 50% at 50% 50%, rgba(217, 217, 217, 0.35) 0%, rgba(69, 172, 235, 0.21) 48.56%, rgba(9, 4, 37, 0) 100%)',
										}}
									/>
								</div>
							</div>

							{/* Frame 1000012167 - Text container */}
							<div
								className="flex flex-col items-start flex-shrink-0"
								style={{
									width: '366px',
									height: '102px',
									padding: '0px',
									gap: '4px',
									order: 1,
								}}
							>
								{/* Title */}
								<h3
									className="font-sora text-white capitalize text-left"
									style={{
										width: '366px',
										height: '30px',
										fontSize: '24px',
										fontWeight: 400,
										lineHeight: '30px',
										letterSpacing: '-0.32px',
										padding: '8px 16px',
										color: '#FFFFFF',
									}}
								>
									Fair Launch & Funding
								</h3>

								{/* Description */}
								<p
									className="font-inter text-left"
									style={{
										width: '366px',
										height: '68px',
										fontSize: '14px',
										fontWeight: 400,
										lineHeight: '17px',
										padding: '8px 16px',
										color: 'rgba(255, 255, 255, 0.7)',
									}}
								>
									Tap global capital with tokenomics, listings, and fair launch frameworks — your token becomes the engine.
								</p>
							</div>
						</div>
					</motion.div>
					{/* Card 3 */}
					<motion.div
						className="relative flex flex-col justify-center items-center cursor-pointer overflow-hidden group"
						style={{
							width: '380px',
							height: '459px',
							padding: '0px 16px',
							gap: '10px',
							background: 'radial-gradient(82.46% 82.46% at 42% 22%, #030C1C 47.48%, #103882 100%), radial-gradient(circle, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
							backgroundSize: '100% 100%, 24px 24px',
							backgroundPosition: '0 0, 0 0',
							border: '1px solid rgba(255, 255, 255, 0.3)',
							borderRadius: '16px',
							boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25), inset 0px 8px 24px 16px rgba(255, 255, 255, 0.25)',
						}}
						variants={fadeInUp}
						transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
					>
						{/* Dark overlay on hover */}
						<div
							className="absolute inset-0 rounded-[16px] pointer-events-none transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-100"
							style={{
								background: 'rgba(0, 0, 0, 0.3)',
								borderRadius: '16px',
								zIndex: 1,
							}}
						/>
						<div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
							{/* Icon/Image container - centered */}
							<div className="relative flex-shrink-0 flex items-center justify-center mb-6">
								<div className="relative flex items-center justify-center" style={{ width: '240px', height: '240px' }}>
									{/* Ellipse 11 - Background glow */}
									<div
										className="absolute rounded-full"
										style={{
											width: '190px',
											height: '200px',
											left: '50%',
											top: '50%',
											transform: 'translate(-50%, -50%)',
											background: 'radial-gradient(50% 50% at 50% 50%, #D9D9D9 0%, rgba(69, 172, 235, 0.6) 48.56%, rgba(9, 4, 37, 0) 100%)',
										}}
									/>
									{/* Ellipse 12 - Overlay glow */}
									<div
										className="absolute rounded-full z-20"
										style={{
											width: '105px',
											height: '105px',
											left: '50%',
											top: '50%',
											transform: 'translate(-50%, -50%)',
											background: 'radial-gradient(50% 50% at 50% 50%, rgba(217, 217, 217, 0.35) 0%, rgba(69, 172, 235, 0.21) 48.56%, rgba(9, 4, 37, 0) 100%)',
										}}
									/>
									{/* Group 1 - Main image */}
									<div className="relative z-10" style={{ width: '230px', height: '230px' }}>
										<img
											src="/assets/figma/hifi/reach2.png"
											alt="Reach Players"
											className="w-full h-full object-contain"
										/>
									</div>
								</div>
							</div>

							{/* Frame 1000012167 - Text container */}
							<div
								className="flex flex-col items-start flex-shrink-0"
								style={{
									width: '366px',
									height: '102px',
									padding: '0px',
									gap: '4px',
									order: 1,
								}}
							>
								{/* Title */}
								<h3
									className="font-sora text-white capitalize text-left"
									style={{
										width: '366px',
										height: '30px',
										fontSize: '24px',
										fontWeight: 400,
										lineHeight: '30px',
										letterSpacing: '-0.32px',
										padding: '8px 16px',
										color: '#FFFFFF',
									}}
								>
									Unmatched Network
								</h3>

								{/* Description */}
								<p
									className="font-inter text-left"
									style={{
										width: '366px',
										height: '68px',
										fontSize: '14px',
										fontWeight: 400,
										lineHeight: '17px',
										padding: '8px 16px',
										color: 'rgba(255, 255, 255, 0.7)',
									}}
								>
									Access Animoca Brands, Chess.com distribution, and 1M+ gamers — a built-in growth engine.
								</p>
							</div>
						</div>
					</motion.div>
				</motion.div>
			</motion.div>
		</section>
	)
}


