import nodemailer from 'nodemailer';

interface ContactEmailData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  vehicleName: string;
}

export async function sendContactEmail(data: ContactEmailData) {
  // For development/demo - log to console if no email credentials
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('📧 EMAIL WOULD BE SENT TO: sales@tigongolfcarts.com');
    console.log('📋 Contact Form Submission:', {
      customer: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      vehicleInterest: data.vehicleName,
      timestamp: new Date().toISOString()
    });
    return { success: true, messageId: 'dev-mode-' + Date.now() };
  }

  // Create a transporter using SMTP
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // Use Gmail SMTP
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASS // Your Gmail app password
    },
    tls: {
      rejectUnauthorized: false
    }
  });

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1e40af, #059669); padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0;">EVolution NEV - Vehicle Inquiry</h1>
      </div>
      
      <div style="padding: 20px; background-color: #f9fafb;">
        <h2 style="color: #1e40af; margin-bottom: 20px;">New Vehicle Information Request</h2>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #059669; margin-top: 0;">Customer Information</h3>
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
          <p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px;">
          <h3 style="color: #059669; margin-top: 0;">Vehicle Interest</h3>
          <p><strong>Vehicle:</strong> ${data.vehicleName}</p>
          <p>The customer has requested more information about this vehicle through the EVolution NEV website.</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #e0f2fe; border-radius: 8px;">
          <p style="margin: 0; font-size: 14px; color: #0277bd;">
            <strong>Next Steps:</strong> Please contact this customer within 24 hours to provide detailed information about the ${data.vehicleName}.
          </p>
        </div>
      </div>
      
      <div style="background: #374151; color: white; padding: 15px; text-align: center; font-size: 12px;">
        <p style="margin: 0;">This email was sent from EVolution Neighborhood Electric Vehicles website contact form.</p>
        <p style="margin: 5px 0 0;">Visit us at evolutionnev.com | Call 1-844-844-6638</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"EVolution NEV Contact Form" <${process.env.EMAIL_USER || 'noreply@evolutionnev.com'}>`,
    to: 'sales@tigongolfcarts.com',
    subject: `Vehicle Inquiry: ${data.vehicleName} - ${data.firstName} ${data.lastName}`,
    html: htmlContent,
    text: `
New Vehicle Information Request

Customer Information:
- Name: ${data.firstName} ${data.lastName}
- Email: ${data.email}
- Phone: ${data.phone}

Vehicle Interest: ${data.vehicleName}

The customer has requested more information about this vehicle through the EVolution NEV website.
Please contact them within 24 hours to provide detailed information.
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send email');
  }
}