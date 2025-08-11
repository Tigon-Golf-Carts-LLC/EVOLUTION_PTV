# Self-Hosted Email Configuration for EVolution NEV

## Overview
The EVolution NEV website uses a self-hosted email system with nodemailer to send form submissions directly to sales@tigongolfcarts.com. This gives you complete control over email delivery.

## Required Environment Variables

Add these to your Replit Secrets:

### SMTP_HOST
Your email server hostname
- **Gmail**: `smtp.gmail.com`
- **Outlook/Office365**: `smtp.office365.com`
- **Custom Domain**: `mail.yourdomain.com`

### SMTP_PORT
Email server port
- **TLS (recommended)**: `587`
- **SSL**: `465`

### SMTP_USER
The email address that will send emails from the website
- Example: `noreply@tigongolfcarts.com`
- Or your Gmail: `yourname@gmail.com`

### SMTP_PASS
Password for the email account
- **Gmail**: Use App-Specific Password (not your regular password)
- **Business Email**: Your email password

### SMTP_SECURE (Optional)
Set to `true` only if using SSL port 465, otherwise leave unset

## Email Forms Configured

### 1. Contact Form (`/contact`)
- Sends to: sales@tigongolfcarts.com
- Includes: Name, email, phone, message, subject
- Reply-to: Customer's email

### 2. Vehicle Inquiry Forms
- Sends to: sales@tigongolfcarts.com
- Includes: Vehicle details, customer info, inquiry message
- Reply-to: Customer's email

### 3. Dealership Application Form
- Sends to: sales@tigongolfcarts.com
- Includes: Business information, contact details, experience
- Reply-to: Applicant's email

## Gmail Setup (If Using Gmail)

1. Go to your Google Account settings
2. Navigate to Security > 2-Step Verification
3. At the bottom, click "App passwords"
4. Generate a new app password for "Mail"
5. Use this 16-character password as SMTP_PASS

## Business Email Setup

If you have your own domain email (recommended):
1. Contact your hosting provider for SMTP settings
2. Typical settings: Host: `mail.yourdomain.com`, Port: `587`
3. Use your email and password

## Testing

Once configured, test by:
1. Submitting the contact form on /contact
2. Requesting vehicle information on any vehicle page
3. Applying for dealership on /add-dealership

All emails will be professionally formatted with:
- EVolution NEV branding
- HTML and text versions
- Proper reply-to headers
- Clear sender identification

## Security Notes

- Never share your SMTP credentials
- Use app-specific passwords when available
- Consider using a dedicated email for website forms
- Monitor your email sending limits