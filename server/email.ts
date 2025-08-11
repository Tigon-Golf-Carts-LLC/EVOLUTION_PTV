import nodemailer from 'nodemailer';

// Create SMTP transporter
const createTransporter = () => {
  // Default configuration for common email providers
  const emailConfig = {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER, // Your email
      pass: process.env.SMTP_PASS, // Your email password or app password
    },
  };

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP_USER and SMTP_PASS environment variables not set");
    return null;
  }

  return nodemailer.createTransporter(emailConfig);
};

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject?: string;
}

interface VehicleInquiryData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  vehicleName: string;
  vehiclePrice: string;
}

interface DealershipApplicationData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  experience: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  try {
    const transporter = createTransporter();
    if (!transporter) {
      console.error('Email transporter not configured');
      return false;
    }

    const mailOptions = {
      from: `"EVOLUTION NEV Website" <${process.env.SMTP_USER}>`,
      to: 'sales@tigongolfcarts.com',
      replyTo: data.email,
      subject: data.subject || `Contact Form Submission from ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1a5b3f; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">EVOLUTION NEV Contact Form</h1>
          </div>
          <div style="padding: 20px; background-color: #f9f9f9;">
            <h2 style="color: #1a5b3f;">New Contact Form Submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Name:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="mailto:${data.email}">${data.email}</a></td>
              </tr>
              ${data.phone ? `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="tel:${data.phone}">${data.phone}</a></td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Message:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.message.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background-color: #e8f5e8; border-left: 4px solid #1a5b3f;">
              <p style="margin: 0; color: #1a5b3f;"><strong>Sent from:</strong> EVOLUTION NEV Website Contact Form</p>
              <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">Please respond directly to ${data.email}</p>
            </div>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission - EVOLUTION NEV

Name: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ''}

Message:
${data.message}

Sent from: EVOLUTION NEV Website Contact Form
Please respond directly to ${data.email}
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending error:', error);
    return false;
  }
}

export async function sendVehicleInquiryEmail(data: VehicleInquiryData): Promise<boolean> {
  try {
    const transporter = createTransporter();
    if (!transporter) {
      console.error('Email transporter not configured');
      return false;
    }

    const mailOptions = {
      from: `"EVOLUTION NEV Website" <${process.env.SMTP_USER}>`,
      to: 'sales@tigongolfcarts.com',
      replyTo: data.email,
      subject: `Vehicle Inquiry: ${data.vehicleName} - ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1a5b3f; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">EVOLUTION NEV Vehicle Inquiry</h1>
          </div>
          <div style="padding: 20px; background-color: #f9f9f9;">
            <h2 style="color: #1a5b3f;">Vehicle Inquiry: ${data.vehicleName}</h2>
            <div style="background-color: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1a5b3f; margin: 0 0 10px 0;">Vehicle Details</h3>
              <p style="margin: 5px 0;"><strong>Model:</strong> ${data.vehicleName}</p>
              <p style="margin: 5px 0;"><strong>Price:</strong> ${data.vehiclePrice}</p>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Customer Name:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="mailto:${data.email}">${data.email}</a></td>
              </tr>
              ${data.phone ? `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="tel:${data.phone}">${data.phone}</a></td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Inquiry:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.message.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background-color: #e8f5e8; border-left: 4px solid #1a5b3f;">
              <p style="margin: 0; color: #1a5b3f;"><strong>Sent from:</strong> EVOLUTION NEV Vehicle Detail Page</p>
              <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">Please respond directly to ${data.email}</p>
            </div>
          </div>
        </div>
      `,
      text: `
Vehicle Inquiry - EVolution NEV

Vehicle: ${data.vehicleName}
Price: ${data.vehiclePrice}

Customer Information:
Name: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ''}

Inquiry:
${data.message}

Sent from: EVOLUTION NEV Vehicle Detail Page
Please respond directly to ${data.email}
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending error:', error);
    return false;
  }
}

export async function sendDealershipApplicationEmail(data: DealershipApplicationData): Promise<boolean> {
  try {
    const transporter = createTransporter();
    if (!transporter) {
      console.error('Email transporter not configured');
      return false;
    }

    const mailOptions = {
      from: `"EVOLUTION NEV Website" <${process.env.SMTP_USER}>`,
      to: 'sales@tigongolfcarts.com',
      replyTo: data.email,
      subject: `Dealership Application: ${data.businessName} - ${data.city}, ${data.state}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1a5b3f; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">EVOLUTION NEV Dealership Application</h1>
          </div>
          <div style="padding: 20px; background-color: #f9f9f9;">
            <h2 style="color: #1a5b3f;">New Dealership Application</h2>
            <div style="background-color: white; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1a5b3f; margin: 0 0 10px 0;">Business Information</h3>
              <p style="margin: 5px 0;"><strong>Business Name:</strong> ${data.businessName}</p>
              <p style="margin: 5px 0;"><strong>Location:</strong> ${data.city}, ${data.state} ${data.zipCode}</p>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Contact Name:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Business Name:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.businessName}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="mailto:${data.email}">${data.email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="tel:${data.phone}">${data.phone}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Address:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.address}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">City:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.city}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">State:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.state}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">ZIP Code:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.zipCode}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Experience:</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${data.experience.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background-color: #e8f5e8; border-left: 4px solid #1a5b3f;">
              <p style="margin: 0; color: #1a5b3f;"><strong>Sent from:</strong> EVolution NEV Dealership Application Form</p>
              <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">Please respond directly to ${data.email}</p>
            </div>
          </div>
        </div>
      `,
      text: `
Dealership Application - EVolution NEV

Business Information:
Business Name: ${data.businessName}
Contact Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

Address:
${data.address}
${data.city}, ${data.state} ${data.zipCode}

Experience:
${data.experience}

Sent from: EVolution NEV Dealership Application Form
Please respond directly to ${data.email}
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending error:', error);
    return false;
  }
}