# GSS Mail Backend (Dual Setup)

- **On Vercel (current live hosting at https://gss-demo.vercel.app/):**
  Uses **`api/contact.ts`** (Vercel Serverless Function powered by `nodemailer` over Gmail SMTP port `465` SSL/TLS).
  Set encrypted Environment Variables in Vercel: `SMTP_USER`, `SMTP_PASS`, `SMTP_TO`.
- **On cPanel / Apache / PHP hosting:**
  This folder contains the official **PHPMailer v6.9.3** library (`php-backend/PHPMailer/`) and a hardened **`php-backend/contact.php`** endpoint.
  Copy `.env.example` → `.env`, fill in your Gmail App Password, and point the frontend form endpoint to `/php-backend/contact.php` (never put `.php` files inside `public/` on Vercel).
