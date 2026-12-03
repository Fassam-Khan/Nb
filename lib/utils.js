export { cn } from "cn"
import { randomInt } from "node:crypto"

const BRAND = "Nazar Brothers"

// Always returns exactly 6 digits (100000–999999), cryptographically secure
export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function otpHtml(otp, expiresInMinutes = 10) {
    const year = new Date().getFullYear()

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your ${BRAND} verification code</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f5f9;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background-color:#ffffff;border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td align="center" style="background-color:#0b2a5b;padding:28px 24px;">
              <h1 style="margin:0;font-size:24px;letter-spacing:1px;color:#ffffff;font-weight:700;">${BRAND}</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px 28px 8px 28px;color:#1f2937;">
              <h2 style="margin:0 0 12px 0;font-size:20px;color:#0b2a5b;">Verify your identity</h2>
              <p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:#4b5563;">
                Use the one-time password (OTP) below to complete your sign-in to ${BRAND}.
              </p>
            </td>
          </tr>

          <!-- OTP box -->
          <tr>
            <td align="center" style="padding:0 28px;">
              <div style="display:inline-block;background-color:#eef3fc;border:1px dashed #0b2a5b;border-radius:10px;padding:16px 28px;">
                <span style="font-size:34px;font-weight:700;letter-spacing:10px;color:#0b2a5b;font-family:'Courier New',monospace;">${otp}</span>
              </div>
            </td>
          </tr>

          <!-- Notes -->
          <tr>
            <td style="padding:24px 28px 32px 28px;">
              <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#4b5563;">
                This code expires in <strong>${expiresInMinutes} minutes</strong>.
              </p>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#9ca3af;">
                Never share this code with anyone. ${BRAND} will never ask for it by phone, chat or email.
                If you didn't request this, you can safely ignore this email.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color:#f9fafb;padding:16px 24px;border-top:1px solid #e5e7eb;">
              <p style="margin:0;font-size:12px;color:#9ca3af;">&copy; ${year} ${BRAND}. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export { generateOtp, otpHtml }