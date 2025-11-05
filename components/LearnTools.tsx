'use client'

import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { fadeInUp, staggerContainer } from '../lib/animations'

export default function LearnTools() {
	return (
		<section className="w-full">
			{/* Frame 1000012190 - Main container */}
			<motion.div 
				className="w-full flex flex-col items-center mx-auto"
				style={{
					padding: '80px 0px',
					gap: '48px',
					width: '100%',
					maxWidth: '1460px',
					height: '1018px',
				}}
				variants={staggerContainer}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: '-100px' }}
			>
				{/* Frame 1000012159 - Title and description */}
				<motion.div 
					className="flex flex-col items-center"
					style={{
						width: '100%',
						maxWidth: '1460px',
						padding: '0px',
						gap: '16px',
						height: '124px',
					}}
					variants={staggerContainer}
				>
					{/* Learn The Tools You Need */}
				<ScrollReveal variants={fadeInUp}>
						<h2 
							className="font-sora text-white text-center capitalize"
							style={{
								width: 'fit-content',
								height: 'fit-content',
								fontSize: '48px',
								fontWeight: 600,
								lineHeight: '60px',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								letterSpacing: '0px',
								textTransform: 'capitalize',
								color: '#FFFFFF',
							}}
						>
							Learn The Tools You Need
						</h2>
				</ScrollReveal>

					{/* Description */}
				<ScrollReveal variants={fadeInUp} delay={0.1}>
						<p 
							className="font-inter text-white/70 text-center"
							style={{
								width: '885px',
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
						Everything you need to start creating — from coding and art generation to publishing your first playable world using $CHECK.
					</p>
				</ScrollReveal>
				</motion.div>

				{/* Frame 1000012190 - Content area */}
				<motion.div 
					className="relative flex flex-col items-center justify-center"
					style={{
						padding: '23px 127px',
						gap: '10px',
						width: '100%',
						maxWidth: '1460px',
						height: '686px',
						isolation: 'isolate',
					}}
					variants={staggerContainer}
				>
					{/* Group 3 - Background images */}
					<motion.div 
						className="absolute"
						style={{
							width: '100%',
							height: '100%',
							left: '0px',
							top: '0px',
							zIndex: 0,
							backgroundImage: 'url(/assets/figma/hifi/code.png)',
							backgroundSize: 'cover',
							backgroundPosition: 'center',
							backgroundRepeat: 'no-repeat',
						}}
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true, margin: '-100px' }}
						transition={{ 
							duration: 1.5, 
							delay: 0.5,
							ease: 'easeOut'
						}}
					/>

					{/* Group 6 - Glow effects */}
					<div 
						className="absolute"
						style={{
							width: '130.82px',
							height: '160px',
							left: '191px',
							top: '447px',
							zIndex: 1,
						}}
					>
						{/* Ellipse 16 */}
						<div 
							className="absolute rounded-full"
							style={{
								width: '130.82px',
								height: '160px',
								left: '0px',
								top: '0px',
								background: '#081E3C',
								filter: 'blur(70px)',
							}}
						/>
						{/* Ellipse 17 */}
						<div 
							className="absolute rounded-full"
							style={{
								width: '104.12px',
								height: '67.8px',
								left: '13.45px',
								top: '83.44px',
								background: '#4394FF',
								filter: 'blur(36px)',
							}}
						/>
						{/* Ellipse 18 */}
						<div 
							className="absolute rounded-full"
							style={{
								width: '50.32px',
								height: '32.76px',
								left: '40.35px',
								top: '100.96px',
								background: '#FFFFFF',
								filter: 'blur(28px)',
							}}
						/>
						{/* Ellipse 19 */}
						<div 
							className="absolute rounded-full"
							style={{
								width: '33.38px',
								height: '21.73px',
								left: '48.82px',
								top: '106.48px',
								background: '#FFFFFF',
								backgroundBlendMode: 'plus-lighter',
								filter: 'blur(28px)',
							}}
						/>
					</div>

					{/* Frame 1000012188 - Main card */}
					<div 
						className="relative flex flex-col items-start"
						style={{
							width: '1100px',
							height: '550px',
							padding: '0px',
							filter: 'drop-shadow(-16px 4px 4px rgba(0, 5, 61, 0.25))',
							zIndex: 2,
						}}
					>
						{/* Frame 1000012176 - Card container */}
						<div 
							className="flex flex-col items-start"
							style={{
								width: '1100px',
								height: '550px',
								padding: '32px',
								gap: '32px',
								background: 'linear-gradient(98.38deg, #000000 8.96%, #1B1C24 44.46%, #3769E9 91.76%)',
								boxShadow: '0px 4px 4px rgba(6, 29, 179, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25), inset 0px 4px 5.8px rgba(255, 255, 255, 0.25)',
								borderRadius: '24px',
							}}
						>
							{/* Container */}
							<div 
								className="flex flex-col items-start"
								style={{
									width: '1036px',
									height: '374px',
									padding: '0px',
									gap: '64px',
								}}
							>
								{/* Frame 1000012171 */}
								<div 
									className="flex flex-col items-start"
									style={{
										width: '330px',
										height: '82px',
										padding: '0px',
										gap: '8px',
									}}
								>
									{/* GM! let's build today. */}
									<h3 
										className="font-sora capitalize"
										style={{
											width: '392px',
											height: '45px',
											fontSize: '36px',
											fontWeight: 400,
											lineHeight: '45px',
											display: 'flex',
											alignItems: 'center',
											background: 'linear-gradient(93.72deg, rgba(0, 113, 219, 0.3) 19.87%, rgba(255, 255, 255, 0.3) 114.51%), #FFFFFF',
											WebkitBackgroundClip: 'text',
											WebkitTextFillColor: 'transparent',
											backgroundClip: 'text',
											textFillColor: 'transparent',
										}}
									>
										GM! let's build today.
									</h3>
									{/* What's your next big idea? */}
									<p 
										className="font-inter"
										style={{
											width: '330px',
											height: '29px',
											fontSize: '24px',
											fontWeight: 400,
											lineHeight: '29px',
											display: 'flex',
											alignItems: 'center',
											color: '#437B98',
										}}
									>
										What's your next big idea?
									</p>
								</div>

								{/* Frame 1000012175 */}
								<div 
									className="flex flex-col items-start"
									style={{
										width: '1036px',
										height: '228px',
										padding: '0px',
										gap: '24px',
									}}
								>
									{/* Vibecode your first game with AI — together with us. */}
									<p 
										className="font-inter"
										style={{
											width: '1036px',
											height: '24px',
											fontSize: '20px',
											fontWeight: 400,
											lineHeight: '24px',
											display: 'flex',
											alignItems: 'center',
											letterSpacing: '-0.32px',
											color: '#FFFFFF',
											textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
										}}
									>
										Vibecode your first game with AI — together with us.
									</p>

									{/* card */}
									<div 
										className="flex flex-row items-start"
										style={{
											width: '1036px',
											height: '180px',
											padding: '24px',
											gap: '10px',
											background: '#000000',
											border: '1px solid rgba(255, 255, 255, 0.6)',
											boxShadow: '0px 0px 10.3px #A8B6FF, 0px 4px 2px -8px rgba(0, 14, 38, 0.08), 0px 16px 8px -16px rgba(0, 14, 38, 0.12), 0px 36px 32px -16px #000E26, inset 0px 0px 12px #2ED9F8, inset 0px -24px 32px rgba(0, 38, 61, 0.25)',
											borderRadius: '16px',
										}}
									>
										{/* Frame 1000012181 */}
										<div 
											className="flex flex-col justify-between items-start"
											style={{
												width: '988px',
												height: '132px',
												padding: '0px',
												gap: '10px',
												flexGrow: 1,
												alignSelf: 'stretch',
											}}
										>
											{/* Frame 1000012173 */}
											<div 
												className="flex flex-row items-center"
												style={{
													width: '988px',
													height: '22px',
													padding: '0px',
													gap: '10px',
													margin: '0 auto',
													alignSelf: 'stretch',
													flexGrow: 0,
												}}
											>
												{/* "Create a runner game that speeds up with your music." */}
												<p 
													className="font-inter text-center"
													style={{
														width: 'fit-content',
														height: 'fit-content',
														fontSize: '16px',
														fontWeight: 400,
														lineHeight: '19px',
														display: 'flex',
														alignItems: 'center',
														justifyContent: 'center',
														letterSpacing: '-0.32px',
														color: 'rgba(255, 255, 255, 0.7)',
														textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														order: 0,
														flexGrow: 0,
													}}
												>
													"Create a runner game that speeds up with your music."
												</p>
												{/* Frame 1000012172 - TAB button */}
												<div 
													className="box-border flex flex-row justify-center items-center transition-all duration-300 cursor-pointer group"
													style={{
														width: '42px',
														height: '22px',
														padding: '8px',
														gap: '8px',
														border: '1px solid #437B98',
														borderRadius: '4px',
														order: 1,
														flexGrow: 0,
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.borderColor = '#FFFFFF';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#FFFFFF';
														}
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.borderColor = '#437B98';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#437B98';
														}
													}}
												>
													<span 
														className="font-inter text-center transition-colors duration-300"
														style={{
															width: '26px',
															height: '17px',
															fontSize: '14px',
															fontWeight: 400,
															lineHeight: '17px',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															letterSpacing: '0px',
															color: '#437B98',
															textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														}}
													>
														TAB
													</span>
												</div>
											</div>

											{/* Frame 1000012180 */}
											<div 
												className="flex flex-row justify-end items-center"
												style={{
													width: '988px',
													height: 'fit-content',
													padding: '0px',
													gap: '8px',
													margin: '0 auto',
													alignSelf: 'stretch',
													flexGrow: 0,
												}}
											>
												{/* Build a puzzle game */}
												<div 
													className="box-border flex flex-row justify-center items-center transition-all duration-300 cursor-pointer"
													style={{
														width: 'fit-content',
														height: '17px',
														padding: '16px',
														gap: '16px',
														border: '1px solid #437B98',
														borderRadius: '100px',
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.borderColor = '#FFFFFF';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#FFFFFF';
														}
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.borderColor = '#437B98';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#437B98';
														}
													}}
												>
													<span 
														className="font-inter text-center transition-colors duration-300"
														style={{
															width: 'fit-content',
															height: 'fit-content',
															fontSize: '14px',
															fontWeight: 400,
															lineHeight: '17px',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															letterSpacing: '0px',
															color: '#437B98',
															textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														}}
													>
														Build a puzzle game
													</span>
												</div>
												{/* Cooking game */}
												<div 
													className="box-border flex flex-row justify-center items-center transition-all duration-300 cursor-pointer"
													style={{
														width: 'fit-content',
														height: '17px',
														padding: '16px',
														gap: '16px',
														border: '1px solid #437B98',
														borderRadius: '100px',
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.borderColor = '#FFFFFF';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#FFFFFF';
														}
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.borderColor = '#437B98';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#437B98';
														}
													}}
												>
													<span 
														className="font-inter text-center transition-colors duration-300"
														style={{
															width: 'fit-content',
															height: 'fit-content',
															fontSize: '14px',
															fontWeight: 400,
															lineHeight: '17px',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															letterSpacing: '0px',
															color: '#437B98',
															textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														}}
													>
														Cooking game
													</span>
												</div>
												{/* RPG concept */}
												<div 
													className="box-border flex flex-row justify-center items-center transition-all duration-300 cursor-pointer"
													style={{
														width: 'fit-content',
														height: '17px',
														padding: '16px',
														gap: '16px',
														border: '1px solid #437B98',
														borderRadius: '100px',
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.borderColor = '#FFFFFF';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#FFFFFF';
														}
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.borderColor = '#437B98';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#437B98';
														}
													}}
												>
													<span 
														className="font-inter text-center transition-colors duration-300"
														style={{
															width: 'fit-content',
															height: 'fit-content',
															fontSize: '14px',
															fontWeight: 400,
															lineHeight: '17px',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															letterSpacing: '0px',
															color: '#437B98',
															textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														}}
													>
														RPG concept
													</span>
												</div>
												{/* FPS Shooting */}
												<div 
													className="box-border flex flex-row justify-center items-center transition-all duration-300 cursor-pointer"
													style={{
														width: 'fit-content',
														height: '17px',
														padding: '16px',
														gap: '16px',
														border: '1px solid #437B98',
														borderRadius: '100px',
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.borderColor = '#FFFFFF';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#FFFFFF';
														}
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.borderColor = '#437B98';
														const textSpan = e.currentTarget.querySelector('span');
														if (textSpan) {
															textSpan.style.color = '#437B98';
														}
													}}
												>
													<span 
														className="font-inter text-center transition-colors duration-300"
														style={{
															width: 'fit-content',
															height: 'fit-content',
															fontSize: '14px',
															fontWeight: 400,
															lineHeight: '17px',
															display: 'flex',
															alignItems: 'center',
															justifyContent: 'center',
															letterSpacing: '0px',
															color: '#437B98',
															textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
														}}
													>
														FPS Shooting
													</span>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>

							{/* Frame 1000012185 */}
							<div 
								className="flex flex-col justify-center items-center"
								style={{
									width: '1036px',
									height: '80px',
									padding: '0px',
									gap: '8px',
								}}
							>
								{/* Learn all the tools you need */}
								<p 
									className="font-inter"
									style={{
										width: '1036px',
										height: '19px',
										fontSize: '16px',
										fontWeight: 600,
										lineHeight: '19px',
										display: 'flex',
										alignItems: 'center',
										letterSpacing: '-0.32px',
										color: 'rgba(255, 255, 255, 0.7)',
										textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
									}}
								>
									Learn all the tools you need
								</p>

								{/* Frame 1000012182 - Tool icons row */}
								<div 
									className="flex flex-row items-center"
									style={{
										width: '1036px',
										height: '53px',
										padding: '0px',
										gap: '25px',
									}}
								>
									{/* Frame 1000012184 */}
									<div 
										className="flex flex-row items-center"
										style={{
											width: '1036px',
											height: '53px',
											padding: '0px 16px 0px 0px',
											gap: '25px',
											borderRadius: '8px',
										}}
									>
										{/* New workspace */}
										<div 
											className="flex flex-row items-center"
											style={{
												width: 'fit-content',
												height: 'fit-content',
												padding: '0px',
												gap: '8px',
											}}
										>
											{/* Plus icon */}
											<img 
												src="/assets/figma/hifi/+.png"
												alt="Plus icon"
												style={{
													width: '24px',
													height: '24px',
												}}
											/>
											<span 
												className="font-inter text-left"
												style={{
													width: 'fit-content',
													height: 'fit-content',
													fontSize: '16px',
													fontWeight: 400,
													lineHeight: '19px',
													display: 'flex',
													alignItems: 'center',
													letterSpacing: '-0.32px',
													color: 'rgba(255, 255, 255, 0.6)',
													whiteSpace: 'nowrap',
												}}
											>
												New Workspace
											</span>
										</div>

										{/* Import repo */}
										<div 
											className="flex flex-row items-center"
											style={{
												width: 'fit-content',
												height: 'fit-content',
												padding: '0px',
												gap: '8px',
											}}
										>
											{/* Upload icon */}
											<img 
												src="/assets/figma/hifi/upload.png"
												alt="Upload icon"
												style={{
													width: '24px',
													height: '24px',
												}}
											/>
											<span 
												className="font-inter text-left"
												style={{
													width: 'fit-content',
													height: 'fit-content',
													fontSize: '16px',
													fontWeight: 400,
													lineHeight: '19px',
													display: 'flex',
													alignItems: 'center',
													letterSpacing: '-0.32px',
													color: 'rgba(255, 255, 255, 0.6)',
													whiteSpace: 'nowrap',
												}}
											>
												Import Repo
											</span>
										</div>

										{/* Divider */}
										<div 
											style={{
												width: '0px',
												height: '26px',
												border: '1px solid rgba(255, 255, 255, 0.6)',
											}}
										/>

										{/* Tool icons */}
										<div 
											className="flex flex-row items-center"
											style={{
												width: 'fit-content',
												height: 'fit-content',
												padding: '0px',
												gap: '8px',
											}}
										>
											{/* Cursor icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/cursor.png"
													alt="Cursor"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Midjourney icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/midjourney.png"
													alt="Midjourney"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* ChatGPT icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/chatgpt.png"
													alt="ChatGPT"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Kling icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/kling.png"
													alt="Kling"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Perplex icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/perplex.png"
													alt="Perplex"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Git icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/git.png"
													alt="Git"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Replit icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/replit.png"
													alt="Replit"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* David icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/david.png"
													alt="David"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* K icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/K.png"
													alt="K"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Eleven icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/eleven.png"
													alt="Eleven"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
											{/* Vercel icon */}
											<div 
												className="flex flex-row justify-center items-center transition-all duration-300 ease-out hover:scale-[1.15] cursor-pointer group"
												style={{
													width: '50px',
													height: '50px',
													padding: '0px',
													gap: '10px',
												}}
											>
												<img 
													src="/assets/figma/hifi/vercel.png"
													alt="Vercel"
													className="w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(46,217,248,0.8)]"
													style={{
														width: '25px',
														height: '25px',
													}}
												/>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Group 3 - Right side glow */}
					<div 
						className="absolute"
						style={{
							width: '335.82px',
							height: '315.59px',
							left: '1057px',
							top: '-13px',
							zIndex: 6,
						}}
					>
						{/* Ellipse 11 */}
						<div 
							className="absolute rounded-full"
							style={{
								width: '284.48px',
								height: '312.26px',
								left: '51.34px',
								top: '0.5px',
								background: 'radial-gradient(50% 50% at 50% 50%, #D9D9D9 0%, rgba(69, 172, 235, 0.6) 48.56%, rgba(9, 4, 37, 0) 100%)',
							}}
						/>
						{/* Group 1 - Image */}
						<div 
							className="absolute"
							style={{
								width: '315.59px',
								height: '315.59px',
								left: '0px',
								top: '0px',
							}}
						>
							<img 
								src="/assets/figma/hifi/checkworks3.png" 
								alt="Tools"
								style={{
									width: '315.59px',
									height: '315.59px',
								}}
							/>
						</div>
					</div>
				</motion.div>
			</motion.div>
		</section>
	)
}
