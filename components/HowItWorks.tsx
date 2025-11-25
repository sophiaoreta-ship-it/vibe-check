'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { fadeInUp, staggerContainer } from '../lib/animations'
import SubmitGameForm from './SubmitGameForm'

export default function HowItWorks() {
	const [isSubmitOpen, setIsSubmitOpen] = useState(false)

	return (
		<section className="w-full">
			{/* Frame 1000012232 - Main container */}
			<motion.div 
				className="w-full flex flex-col items-center mx-auto"
				style={{
					padding: '80px 0px',
					gap: '48px',
					width: '100%',
					maxWidth: '1280px',
					height: '867px',
				}}
				variants={staggerContainer}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: '-100px' }}
			>
				{/* Frame 1000012203 - Title and description */}
				<motion.div 
					className="flex flex-col items-center"
					style={{
						width: '100%',
						maxWidth: '1280px',
						padding: '0px',
						gap: '16px',
						height: '124px',
					}}
					variants={staggerContainer}
				>
					{/* The Vibe Check Model */}
					<ScrollReveal variants={fadeInUp}>
						<h2 
							className="font-sora text-white text-center capitalize"
							style={{
								width: '100%',
								maxWidth: '1280px',
								height: '60px',
								fontSize: '40px',
								fontWeight: 600,
								lineHeight: '52px',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#FFFFFF',
								textTransform: 'capitalize',
							}}
						>
							The Vibe Check Model
						</h2>
					</ScrollReveal>

					{/* Frame 1000012233 - Description container */}
					<ScrollReveal variants={fadeInUp} delay={0.1}>
						<div 
							className="flex flex-row justify-center items-center"
							style={{
								width: '936px',
								height: '48px',
								padding: '0px',
								gap: '10px',
							}}
						>
							{/* Description text */}
							<p 
								className="font-inter text-white/70 text-center"
								style={{
									width: '936px',
									height: '48px',
									fontSize: '20px',
									fontWeight: 400,
									lineHeight: '24px',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									color: 'rgba(255, 255, 255, 0.7)',
									textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
								}}
							>
								We flip Web3 from hype-first to product-first: product → token → users → scale.
							</p>
						</div>
					</ScrollReveal>
				</motion.div>

				{/* Frame 1000012231 - Content section */}
				<motion.div 
					className="flex flex-row justify-center items-center"
					style={{
						width: '100%',
						maxWidth: '1280px',
						padding: '0px',
						height: '419px',
					}}
					variants={staggerContainer}
				>
					{/* Frame 1000012243 - Inner container */}
					<div 
						className="flex flex-row items-center"
						style={{
							width: '100%',
							maxWidth: '1280px',
							height: '419px',
							padding: '0px',
							gap: '50px',
						}}
					>
						{/* Frame 1000012242 - Cards container */}
						<div 
							className="flex flex-col items-start"
							style={{
								width: '672px',
								height: '370px',
								padding: '0px',
								gap: '48px',
							}}
						>
							{/* Frame 1000012225 - Card 1: Submit & Build */}
							<ScrollReveal variants={fadeInUp}>
								<div 
									className="flex flex-col items-start"
									style={{
										width: '672px',
										height: '118px',
										padding: '0px',
										gap: '16px',
									}}
								>
									<h3 
										className="font-sora text-white"
										style={{
											width: '672px',
											height: '30px',
											fontSize: '24px',
											fontWeight: 600,
											lineHeight: '30px',
											display: 'flex',
											alignItems: 'center',
											color: '#FFFFFF',
										}}
									>
										Submit & Build
									</h3>
									<p 
										className="font-inter text-white/70"
										style={{
											width: '672px',
											height: '72px',
											fontSize: '20px',
											fontWeight: 400,
											lineHeight: '24px',
											display: 'flex',
											alignItems: 'center',
											color: 'rgba(255, 255, 255, 0.7)',
											textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
										}}
									>
										Indie devs submit ideas and prototypes; we pick the best, fund them, and launch to our network.
									</p>
								</div>
							</ScrollReveal>

							{/* Frame 1000012226 - Card 2: Core Utility */}
							<ScrollReveal variants={fadeInUp} delay={0.1}>
								<div 
									className="flex flex-col items-start"
									style={{
										width: '672px',
										height: '94px',
										padding: '0px',
										gap: '16px',
									}}
								>
									<h3 
										className="font-sora text-white"
										style={{
											width: '672px',
											height: '30px',
											fontSize: '24px',
											fontWeight: 600,
											lineHeight: '30px',
											display: 'flex',
											alignItems: 'center',
											color: '#FFFFFF',
										}}
									>
										Core Utility
									</h3>
									<p 
										className="font-inter text-white/70"
										style={{
											width: '672px',
											height: '48px',
											fontSize: '20px',
											fontWeight: 400,
											lineHeight: '24px',
											display: 'flex',
											alignItems: 'center',
											color: 'rgba(255, 255, 255, 0.7)',
											textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
										}}
									>
										Every game uses $CHECK to publish, pay for infra, and tap AI tools. More games = stronger token demand.
									</p>
								</div>
							</ScrollReveal>

							{/* Frame 1000012227 - Card 3: Distribution */}
							<ScrollReveal variants={fadeInUp} delay={0.2}>
								<div 
									className="flex flex-col items-start"
									style={{
										width: '672px',
										height: '94px',
										padding: '0px',
										gap: '16px',
									}}
								>
									<h3 
										className="font-sora text-white"
										style={{
											width: '672px',
											height: '30px',
											fontSize: '24px',
											fontWeight: 600,
											lineHeight: '30px',
											display: 'flex',
											alignItems: 'center',
											color: '#FFFFFF',
										}}
									>
										Distribution
									</h3>
									<p 
										className="font-inter text-white/70"
										style={{
											width: '672px',
											height: '48px',
											fontSize: '20px',
											fontWeight: 400,
											lineHeight: '24px',
											display: 'flex',
											alignItems: 'center',
											color: 'rgba(255, 255, 255, 0.7)',
											textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
										}}
									>
										Your game reaches Anichess players, Chess.com, and the wider Animoca ecosystem.
									</p>
								</div>
							</ScrollReveal>
						</div>

						{/* Group 9 - Image with glow effects */}
						<ScrollReveal variants={fadeInUp} delay={0.3}>
							<div 
								className="relative flex-shrink-0"
								style={{
									width: '482.34px',
									height: '481.85px',
								}}
							>
								{/* Group 6 - Glow effects container */}
								<div 
									className="absolute"
									style={{
										width: '481.85px',
										height: '481.85px',
										left: '0px',
										top: '0px',
									}}
								>
									{/* Ellipse 16 */}
									<div 
										className="absolute rounded-full"
										style={{
											width: '481.85px',
											height: '481.85px',
											left: '0px',
											top: '0px',
											background: '#081E3C',
											filter: 'blur(149.06px)',
										}}
									/>
									{/* Ellipse 17 */}
									<div 
										className="absolute rounded-full"
										style={{
											width: '382.92px',
											height: '382.92px',
											left: '49.46px',
											top: '49.47px',
											background: '#1E4D8B',
											filter: 'blur(76.66px)',
										}}
									/>
									{/* Ellipse 18 */}
									<div 
										className="absolute rounded-full"
										style={{
											width: '185.05px',
											height: '185.05px',
											left: '148.41px',
											top: '148.41px',
											background: '#FFFFFF',
											filter: 'blur(59.62px)',
										}}
									/>
									{/* Ellipse 19 */}
									<div 
										className="absolute rounded-full"
										style={{
											width: '122.75px',
											height: '122.75px',
											left: '179.55px',
											top: '179.55px',
											background: '#FFFFFF',
											backgroundBlendMode: 'plus-lighter',
											filter: 'blur(59.62px)',
										}}
									/>
								</div>

								{/* image 30 */}
								<div 
									className="absolute z-10"
									style={{
										width: '456.15px',
										height: '472.93px',
										left: '13.1px',
										top: '0px',
									}}
								>
									<img 
										src="/assets/figma/hifi/checkworks3.png" 
										alt="How $CHECK Works"
										className="w-full h-full object-contain"
									/>
								</div>
							</div>
						</ScrollReveal>
					</div>
				</motion.div>

				{/* Hero_button/Variant3 - Button container */}
				<ScrollReveal variants={fadeInUp} delay={0.4}>
					<motion.div
						className="flex flex-col items-start"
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
								padding: '4px',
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
									width: 'fit-content',
									height: 'fit-content',
									fontSize: '20px',
									lineHeight: '16px',
									letterSpacing: '0px',
									textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								Build with $CHECK
							</span>
						</motion.button>
					</motion.div>
				</ScrollReveal>
			</motion.div>
			<SubmitGameForm isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
		</section>
	)
}
