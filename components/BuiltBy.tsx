'use client'

import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { fadeInUp, staggerContainer } from '../lib/animations'

export default function BuiltBy() {
	return (
		<section className="w-full flex justify-center">
			{/* Frame 1000012216 */}
			<motion.div 
				className="flex flex-col justify-center items-center relative"
				style={{
					padding: '80px 0px',
					gap: '48px',
					width: '100%',
					maxWidth: '1460px',
					height: '907px',
				}}
				variants={staggerContainer}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: '-100px' }}
			>
				{/* Frame 1000012203 - Title and description */}
				<ScrollReveal variants={fadeInUp}>
					<div 
						className="flex flex-col items-center relative z-20"
						style={{
							width: '885px',
							height: '100px',
							padding: '0px',
							gap: '16px',
						}}
					>
						{/* built by Vibe$cHECK */}
						<h2 
							className="font-sora text-white text-center capitalize"
							style={{
								width: '885px',
								height: '60px',
								fontSize: '40px',
								fontWeight: 600,
								lineHeight: '52px',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#FFFFFF',
							}}
						>
							Why Trust Us
						</h2>
						
						{/* Description */}
						<p 
							className="font-inter text-white/70 text-center"
							style={{
								width: '885px',
								height: 'fit-content',
								minHeight: '24px',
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
							Vibe Check is backed by Animoca Brands, so you build inside a proven Web3 network.
						</p>
					</div>
				</ScrollReveal>

				{/* Frame 12 - Image container with collage background */}
				<ScrollReveal variants={fadeInUp} delay={0.1}>
					<div 
						className="relative flex flex-col justify-center items-center"
						style={{
							width: '1460px',
							height: '599px',
							padding: '0px',
							isolation: 'isolate',
						}}
					>
						{/* Collage background image */}
						<div className="relative w-full h-full flex items-center justify-center" style={{ width: '1460px', height: '599px' }}>
							<img 
								src="/assets/figma/hifi/builtby.png" 
								alt="Built by Vibe$CHECK collage"
								className="object-cover"
								style={{
									width: '90%',
									maxWidth: '1314px',
									height: '100%',
								}}
							/>
						</div>

						{/* Center coin image - positioned relative to collage center */}
						<motion.div 
							className="absolute z-10 flex items-center justify-center group cursor-pointer" 
							style={{ 
								width: '650px', 
								height: '650px',
								left: '50%',
								top: '50%',
								transform: 'translate(-50%, -50%)',
							}}
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true, margin: '-100px' }}
							transition={{ duration: 1, ease: 'easeOut' }}
						>
							{/* Main coin image */}
							<img 
								src="/assets/figma/hifi/checkglow.png" 
								alt="Built by Vibe$CHECK"
								className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-125"
							/>
						</motion.div>
					</div>
				</ScrollReveal>
			</motion.div>
		</section>
	)
}
