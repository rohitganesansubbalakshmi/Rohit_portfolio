// ---------------------------------------------------------------------------
// EMAIL DELIVERY SETTINGS
//
// The contact form sends mail through EmailJS, which works from a plain
// React site with no backend server. Fill in the three values below and
// the form starts delivering to rohitganesansubbalakshmi@gmail.com.
//
// Setup (about 5 minutes, free tier is fine):
//   1. Create an account at https://www.emailjs.com
//   2. Email Services → Add New Service → connect your Gmail. Copy the
//      Service ID into SERVICE_ID below.
//   3. Email Templates → Create New Template. In the template body use
//      these variable names: {{from_name}}, {{from_email}}, {{subject}},
//      {{message}}. Set the template's "To email" to your own address.
//      Copy the Template ID into TEMPLATE_ID below.
//   4. Account → General → copy your Public Key into PUBLIC_KEY below.
//
// Until these are filled in, the form automatically falls back to opening
// the visitor's email client with the message pre-written — so the contact
// section is never broken, even before setup.
//
// Note: the public key is safe to expose in frontend code; that's how
// EmailJS is designed to work. Set a domain restriction in your EmailJS
// dashboard to stop others using your quota.
// ---------------------------------------------------------------------------

export const EMAILJS_SERVICE_ID = 'PLACEHOLDER_SERVICE_ID'
export const EMAILJS_TEMPLATE_ID = 'PLACEHOLDER_TEMPLATE_ID'
export const EMAILJS_PUBLIC_KEY = 'PLACEHOLDER_PUBLIC_KEY'

export const isEmailConfigured = () =>
  ![EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY].some((v) =>
    v.startsWith('PLACEHOLDER_'),
  )
