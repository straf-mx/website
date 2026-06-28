'use server'

import { Resend } from 'resend'

const RECIPIENT = 'william.sevilla@straf.com.mx'

export type DemoRequestState = {
  success: boolean
  error: string | null
}

export async function sendDemoRequest(
  _prevState: DemoRequestState,
  formData: FormData,
): Promise<DemoRequestState> {
  const nombre = String(formData.get('nombre') ?? '').trim()
  const colegio = String(formData.get('colegio') ?? '').trim()
  const correo = String(formData.get('correo') ?? '').trim()
  const telefono = String(formData.get('telefono') ?? '').trim()

  if (!nombre || !colegio || !correo || !telefono) {
    return { success: false, error: 'Por favor completa todos los campos.' }
  }

  if (!process.env.RESEND_API_KEY) {
    return {
      success: false,
      error: 'El servicio de correo no está configurado. Intenta más tarde.',
    }
  }

  const rows: Array<[string, string]> = [
    ['Nombre', nombre],
    ['Colegio', colegio],
    ['Correo', correo],
    ['Teléfono', telefono],
  ]

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; background:#f5f7fa; padding:24px;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e9f0;border-radius:12px;overflow:hidden;">
        <div style="background:#0b1f3a;padding:20px 24px;">
          <h1 style="margin:0;color:#ffffff;font-size:18px;">Nueva solicitud de demo · STRAF</h1>
        </div>
        <div style="padding:24px;">
          <p style="margin:0 0 16px;color:#111827;font-size:14px;">
            Un visitante solicitó una demostración desde el sitio web. Estos son sus datos:
          </p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;color:#111827;">
            ${rows
              .map(
                ([label, value]) => `
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #e5e9f0;color:#6b7280;width:120px;">${label}</td>
                <td style="padding:10px 12px;border-bottom:1px solid #e5e9f0;font-weight:600;">${value}</td>
              </tr>`,
              )
              .join('')}
          </table>
        </div>
      </div>
    </div>
  `

  const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n')

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'STRAF <onboarding@resend.dev>',
      to: RECIPIENT,
      replyTo: correo,
      subject: `Nueva solicitud de demo · ${colegio}`,
      html,
      text,
    })

    if (error) {
      console.log('[v0] Resend error:', error)
      return { success: false, error: 'No se pudo enviar la solicitud. Intenta de nuevo.' }
    }

    return { success: true, error: null }
  } catch (err) {
    console.log('[v0] sendDemoRequest exception:', err)
    return { success: false, error: 'Ocurrió un error inesperado. Intenta más tarde.' }
  }
}
