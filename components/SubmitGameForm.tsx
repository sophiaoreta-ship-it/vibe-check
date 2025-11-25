'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type SubmitGameFormProps = {
	isOpen: boolean
	onClose: () => void
}

export default function SubmitGameForm({ isOpen, onClose }: SubmitGameFormProps) {
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [isSubmitted, setIsSubmitted] = useState(false)

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		if (isSubmitting) return

		setIsSubmitting(true)

		const form = e.currentTarget
		const formData = new FormData(form)
		const payload = {
			name: formData.get('name')?.toString().trim() || '',
			contact: formData.get('contact')?.toString().trim() || '',
			projectName: formData.get('projectName')?.toString().trim() || '',
			repo: formData.get('repo')?.toString().trim() || '',
			playable: formData.get('playable')?.toString().trim() || '',
			stage: formData.get('stage')?.toString().trim() || '',
			pitch: formData.get('pitch')?.toString().trim() || '',
			tokenPlan: formData.get('tokenPlan')?.toString().trim() || '',
		}

		try {
			const res = await fetch('/api/submit-game', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(payload),
			})

			if (!res.ok) {
				console.error('Submit failed', await res.text())
				setIsSubmitting(false)
				return
			}

			setIsSubmitting(false)
			setIsSubmitted(true)
			form.reset()
		} catch (err) {
			console.error('Submit error', err)
			setIsSubmitting(false)
		}
	}

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
				>
					{/* Backdrop */}
					<motion.div
						className="absolute inset-0 bg-black/70 backdrop-blur-xl"
						onClick={onClose}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>

					{/* Dialog */}
					<motion.div
						className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-gradient-to-b from-[#020617]/90 via-[#020617]/95 to-black/95 shadow-[0_0_40px_rgba(0,0,0,0.8)]"
						initial={{ opacity: 0, y: 24, scale: 0.96 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 16, scale: 0.96 }}
						transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
						onClick={(e) => e.stopPropagation()}
					>
						<div className="absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(46,217,248,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.25),_transparent_55%)] pointer-events-none" />

						<div className="relative p-5 sm:p-7 md:p-8 space-y-6">
							{/* Header */}
							<div className="flex items-start justify-between gap-4">
								<div>
									<h2 className="font-sora text-xl sm:text-2xl md:text-3xl text-white">
										Submit Your Game
									</h2>
									<p className="mt-2 text-xs sm:text-sm text-white/60 max-w-md font-inter">
										Share your AI-native game or product. We&apos;ll review for funding, support, and launch into the
										Animoca + Chess.com ecosystem.
									</p>
								</div>

								<button
									type="button"
									onClick={onClose}
									className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/70 hover:text-white hover:border-white/40 transition"
									aria-label="Close"
								>
									<span className="text-lg leading-none">×</span>
								</button>
							</div>

							{/* Body / Form */}
							{isSubmitted ? (
								<div className="rounded-xl border border-emerald-400/40 bg-emerald-950/40 px-4 py-5 sm:px-5 sm:py-6">
									<p className="font-sora text-lg text-emerald-200">
										Thanks for submitting your game.
									</p>
									<p className="mt-2 text-sm text-emerald-100/80 font-inter">
										We&apos;ll review your project and reach out if it&apos;s a fit for the next Vibe Check cohort.
									</p>
									<button
										type="button"
										onClick={onClose}
										className="mt-4 inline-flex items-center justify-center rounded-full border border-emerald-300/60 bg-gradient-to-r from-emerald-500/10 to-cyan-400/10 px-4 py-2 text-sm font-inter text-emerald-100 hover:border-emerald-200 hover:from-emerald-500/20 hover:to-cyan-400/20 transition"
									>
										Close
									</button>
								</div>
							) : (
								<form onSubmit={handleSubmit} className="space-y-5">
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												Your name
											</label>
											<input
												required
												name="name"
												placeholder="Alex Founder"
												className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
											/>
										</div>
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												Contact (email or Discord)
											</label>
											<input
												required
												name="contact"
												placeholder="you@example.com or @handle"
												className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
											/>
										</div>
									</div>

									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												Game / project name
											</label>
											<input
												required
												name="projectName"
												placeholder="Working title is fine"
												className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
											/>
										</div>
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												GitHub or repo link
											</label>
											<input
												required
												name="repo"
												type="url"
												placeholder="https://github.com/you/your-game"
												className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
											/>
										</div>
									</div>

									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												Playable link (optional)
											</label>
											<input
												name="playable"
												type="url"
												placeholder="Demo, itch.io, web build, etc."
												className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
											/>
										</div>
										<div className="space-y-1.5">
											<label className="block text-xs font-inter text-white/70">
												Stage
											</label>
											<select
												name="stage"
												className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50"
												defaultValue="idea"
											>
												<option value="idea">Idea / concept</option>
												<option value="prototype">Prototype</option>
												<option value="alpha">Alpha / closed testing</option>
												<option value="live">Live game / product</option>
											</select>
										</div>
									</div>

									<div className="space-y-1.5">
										<label className="block text-xs font-inter text-white/70">
											Short pitch
										</label>
										<textarea
											required
											name="pitch"
											rows={3}
											placeholder="What are you building? Who is it for? Why does it win?"
											className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50 resize-none"
										/>
									</div>

									<div className="space-y-1.5">
										<label className="block text-xs font-inter text-white/70">
											How do you want to use $CHECK? (tokenomics, sinks, grants)
										</label>
										<textarea
											name="tokenPlan"
											rows={3}
											placeholder="e.g. entry fees, tournaments, infra, rewards, etc."
											className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/70 focus:ring-1 focus:ring-cyan-300/50 resize-none"
										/>
									</div>

									<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
										<p className="text-[11px] sm:text-xs text-white/40 font-inter max-w-xs">
											We&apos;ll only use this info to review your game and contact you about Vibe Check programs.
										</p>

										<button
											type="submit"
											disabled={isSubmitting}
											className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-sora font-semibold text-[#A4E1FF] bg-[radial-gradient(61.19%_571.43%_at_50%_50%,#112E63_0%,#000_100%)] border border-white/30 shadow-[0_0_10px_#A8B6FF,0_16px_32px_-16px_rgba(0,0,0,0.8)] hover:text-white hover:shadow-[0_0_14px_#A8B6FF,0_20px_40px_-20px_rgba(0,0,0,1)] disabled:opacity-60 disabled:cursor-not-allowed transition"
										>
											{isSubmitting ? 'Submitting…' : 'Submit Game'}
										</button>
									</div>
								</form>
							)}
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}


