require('dotenv').config();
const nodemailer = require('nodemailer');

/**
 * Builds a transporter. If EMAIL_USER/EMAIL_PASS are set (a real Gmail
 * address + an App Password — see README.md), it uses real Gmail SMTP.
 * Otherwise it falls back to a disposable Ethereal test account, so
 * `node email-sender.js` still runs end to end with zero setup — nothing
 * sent that way leaves Ethereal's sandbox, it's not a real inbox.
 */
async function buildTransporter() {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (EMAIL_USER && EMAIL_PASS) {
    return {
      transporter: nodemailer.createTransport({
        service: 'gmail',
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      }),
      from: EMAIL_USER,
      isTestAccount: false,
    };
  }

  console.log('EMAIL_USER/EMAIL_PASS not set — using a temporary Ethereal test account instead.');
  console.log('See README.md to configure real Gmail sending.\n');

  const testAccount = await nodemailer.createTestAccount();
  return {
    transporter: nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    }),
    from: testAccount.user,
    isTestAccount: true,
  };
}

async function main() {
  const { transporter, from, isTestAccount } = await buildTransporter();

  // "Send yourself an email" — to defaults to the same address as from.
  const mailOptions = {
    from,
    to: process.env.EMAIL_TO || from,
    subject: 'Hello from Node.js',
    text: 'This email was sent by email-sender.js from the Node.js checkpoint.',
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully. Message ID:', info.messageId);
    if (isTestAccount) {
      console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
    }
  } catch (err) {
    console.error('Failed to send email:', err.message);
  }
}

main();
