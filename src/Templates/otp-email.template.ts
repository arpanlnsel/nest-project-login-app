export function otpEmailTemplate(
  userName: string,
  otp: string,
  expiryMinutes: number,
) {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f9fafb; color: #333;">
      <div style="max-width: 500px; margin: auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
        <div style="background-color: #4f46e5; color: white; padding: 16px; text-align: center; font-size: 20px;">
          Password Reset OTP
        </div>
        <div style="padding: 20px; text-align: center;">
          <p style="font-size: 16px;">Hello <strong>${userName}</strong>,</p>
          <p style="font-size: 16px;">Your OTP for password reset is:</p>
          <p style="font-size: 28px; font-weight: bold; color: #4f46e5; letter-spacing: 4px; margin: 20px 0;">
            ${otp}
          </p>
          <p style="font-size: 14px; color: #555;">
            This OTP will expire in <strong>${expiryMinutes} minutes</strong>.
          </p>
        </div>
        <div style="background-color: #f3f4f6; padding: 12px; text-align: center; font-size: 12px; color: #6b7280;">
          If you did not request a password reset, please ignore this email.
        </div>
      </div>
    </div>
  `;
}
