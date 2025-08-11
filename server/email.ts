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
        <h2 style="color: #fbbf24; margin: 10px 0 0 0; font-size: 18px;">🚗 ${data.vehicleName}</h2>
      </div>
      
      <div style="padding: 20px; background-color: #f9fafb;">
        <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin-bottom: 20px; border-radius: 4px;">
          <h2 style="color: #92400e; margin: 0 0 10px 0; font-size: 20px;">🎯 VEHICLE OF INTEREST</h2>
          <p style="margin: 0; font-size: 18px; font-weight: bold; color: #92400e;">${data.vehicleName}</p>
          <p style="margin: 5px 0 0 0; font-size: 14px; color: #92400e;">Customer is specifically interested in this model</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #059669; margin-top: 0;">👤 Customer Information</h3>
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
          <p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
          <p><strong>Submission Time:</strong> ${new Date().toLocaleString('en-US', { 
            timeZone: 'America/New_York',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })} EST</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #059669; margin-top: 0;">📝 Inquiry Details</h3>
          <p><strong>Requested Vehicle:</strong> ${data.vehicleName}</p>
          <p><strong>Source:</strong> EVolution NEV Website Vehicle Detail Page</p>
          <p><strong>Customer Action:</strong> Completed "Get More Information" form</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #dcfce7; border-radius: 8px; border-left: 4px solid #16a34a;">
          <p style="margin: 0; font-size: 14px; color: #15803d;">
            <strong>🚀 ACTION REQUIRED:</strong> Please contact ${data.firstName} ${data.lastName} within 24 hours to provide detailed information about the <strong>${data.vehicleName}</strong> including pricing, availability, features, and financing options.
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
🚗 VEHICLE INQUIRY: ${data.vehicleName}

=== VEHICLE OF INTEREST ===
${data.vehicleName}

=== CUSTOMER INFORMATION ===
- Name: ${data.firstName} ${data.lastName}
- Email: ${data.email}
- Phone: ${data.phone}
- Inquiry Time: ${new Date().toLocaleString('en-US', { 
  timeZone: 'America/New_York',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})} EST

=== INQUIRY DETAILS ===
- Requested Vehicle: ${data.vehicleName}
- Source: EVolution NEV Website Vehicle Detail Page
- Customer Action: Completed "Get More Information" form

=== ACTION REQUIRED ===
Please contact ${data.firstName} ${data.lastName} within 24 hours to provide detailed information about the ${data.vehicleName} including pricing, availability, features, and financing options.

This email was sent from EVolution Neighborhood Electric Vehicles website contact form.
Visit us at evolutionnev.com | Call 1-844-844-6638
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