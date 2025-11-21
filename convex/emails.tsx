import { Resend } from '@convex-dev/resend'
import { render } from '@react-email/components'
import React from 'react'
import { components } from './_generated/api'
import { ActionCtx } from './_generated/server'

export const resend: Resend = new Resend(components.resend, {
  testMode: false,
})

const sendEmail = async (
  ctx: ActionCtx,
  {
    to,
    subject,
    html,
  }: {
    to: string
    subject: string
    html: string
  },
) => {
  await resend.sendEmail(ctx, {
    from: 'Acme <onboarding@resend.dev>',
    to,
    subject,
    html,
  })
}

