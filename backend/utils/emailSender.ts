import nodemailer from 'nodemailer';

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

export async function sendEmail({
  to,
  subject,
  html,
  attachments
}: {
  to: string;
  subject: string;
  html: string;
  attachments?: any[];
}): Promise<boolean> {
  console.log(`\n========================================`);
  console.log(`📧 SIMULATED OUTGOING EMAIL`);
  console.log(`TO:      ${to}`);
  console.log(`SUBJECT: ${subject}`);
  console.log(`BODY SIZE: ${html.length} chars`);
  if (attachments && attachments.length > 0) {
    console.log(`ATTACHMENTS: ${attachments.map(a => a.filename).join(', ')}`);
  }
  console.log(`========================================\n`);

  // If credentials are not set, return simulated success
  if (!EMAIL_USER || !EMAIL_PASS || EMAIL_USER.includes('your_email') || EMAIL_PASS.includes('your_app_password')) {
    console.log(`ℹ️ Email credentials not set or placeholder. Simulating successful send.`);
    return true;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      }
    });

    const info = await transporter.sendMail({
      from: `"devrobayad Service" <${EMAIL_USER}>`,
      to,
      subject,
      html,
      attachments
    });

    console.log(`✔️ Email dispatched successfully. Message ID: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to deliver email via Nodemailer:`, error);
    // Do not throw, keep executing gracefully so the client requests don't fail
    return false;
  }
}
