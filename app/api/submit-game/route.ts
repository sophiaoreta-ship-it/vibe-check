import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: Request) {
	try {
		const body = await request.json()

		const {
			name,
			contact,
			projectName,
			repo,
			playable,
			stage,
			pitch,
			tokenPlan,
		} = body as {
			name?: string
			contact?: string
			projectName?: string
			repo?: string
			playable?: string
			stage?: string
			pitch?: string
			tokenPlan?: string
		}

		if (!name || !contact || !projectName || !repo || !pitch) {
			return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
		}

		if (!process.env.RESEND_API_KEY) {
			console.warn('RESEND_API_KEY is not set; skipping email send.')
			return NextResponse.json({ ok: true, skippedEmail: true })
		}

		const resend = new Resend(process.env.RESEND_API_KEY)

		await resend.emails.send({
			from: 'Vibe Check <no-reply@vibe-check.app>',
			to: ['tomh@animocabrands.com'],
			subject: `New Vibe Check submission – ${projectName}`,
			text: [
				`Name: ${name}`,
				`Contact: ${contact}`,
				`Stage: ${stage || 'not specified'}`,
				'',
				`Project: ${projectName}`,
				`Repo: ${repo}`,
				`Playable: ${playable || 'n/a'}`,
				'',
				'Pitch:',
				pitch,
				'',
				'$CHECK plan:',
				tokenPlan || 'n/a',
			].join('\n'),
		})

		return NextResponse.json({ ok: true })
	} catch (error) {
		console.error('Error handling submit-game request', error)
		return NextResponse.json({ error: 'Internal error' }, { status: 500 })
	}
}



