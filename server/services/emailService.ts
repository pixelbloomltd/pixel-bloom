import nodemailer from 'nodemailer';
import { db } from '../db';
import { siteSettings } from '../db/schema';
import { eq } from 'drizzle-orm';

// Email configuration
const EMAIL_CONFIG = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
};

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter(EMAIL_CONFIG);
};

// Get notification email from settings
async function getNotificationEmail(): Promise<string | null> {
  try {
    const setting = await db.select()
      .from(siteSettings)
      .where(eq(siteSettings.settingKey, 'booking_notification_email'))
      .get();

    return setting?.settingValue || null;
  } catch (error) {
    console.error('Error fetching notification email:', error);
    return null;
  }
}

// Send booking notification email
export async function sendBookingNotification(bookingData: {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  packageName: string;
  serviceType: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: string;
  amountPaid: number;
  currency: string;
  notes?: string;
  paymentReference?: string;
}) {
  try {
    const notificationEmail = await getNotificationEmail();

    if (!notificationEmail) {
      console.warn('No notification email configured. Skipping email notification.');
      return { success: false, message: 'No notification email configured' };
    }

    if (!EMAIL_CONFIG.auth.user || !EMAIL_CONFIG.auth.pass) {
      console.warn('SMTP credentials not configured. Skipping email notification.');
      return { success: false, message: 'SMTP not configured' };
    }

    const transporter = createTransporter();

    // Email HTML template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 8px 8px 0 0;
          }
          .content {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 8px 8px;
          }
          .booking-details {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #eee;
          }
          .detail-label {
            font-weight: bold;
            color: #666;
          }
          .detail-value {
            color: #333;
          }
          .amount {
            font-size: 24px;
            font-weight: bold;
            color: #667eea;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            color: #666;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 New Booking Received!</h1>
            <p>Booking #${bookingData.id}</p>
          </div>
          
          <div class="content">
            <h2>Booking Details</h2>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Service:</span>
                <span class="detail-value">${bookingData.packageName}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Category:</span>
                <span class="detail-value">${bookingData.serviceType}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${bookingData.appointmentDate}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Time:</span>
                <span class="detail-value">${bookingData.appointmentTime} (${bookingData.duration})</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Amount Paid:</span>
                <span class="detail-value amount">${bookingData.currency} ${bookingData.amountPaid.toLocaleString()}</span>
              </div>
              
              ${bookingData.paymentReference ? `
              <div class="detail-row">
                <span class="detail-label">Payment Reference:</span>
                <span class="detail-value">${bookingData.paymentReference}</span>
              </div>
              ` : ''}
            </div>
            
            <h2>Customer Information</h2>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${bookingData.customerName}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${bookingData.customerEmail}</span>
              </div>
              
              ${bookingData.customerPhone ? `
              <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${bookingData.customerPhone}</span>
              </div>
              ` : ''}
              
              ${bookingData.notes ? `
              <div class="detail-row">
                <span class="detail-label">Notes:</span>
                <span class="detail-value">${bookingData.notes}</span>
              </div>
              ` : ''}
            </div>
            
            <p style="margin-top: 20px;">
              <strong>Action Required:</strong> Please review this booking in your admin panel and contact the customer to confirm the details.
            </p>
          </div>
          
          <div class="footer">
            <p>This is an automated notification from Pixel Bloom Studios</p>
            <p>© ${new Date().getFullYear()} Pixel Bloom. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email
    const info = await transporter.sendMail({
      from: `"Pixel Bloom Bookings" <${EMAIL_CONFIG.auth.user}>`,
      to: notificationEmail,
      subject: `New Booking #${bookingData.id} - ${bookingData.packageName}`,
      html: htmlContent,
    });

    console.log('Booking notification email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending booking notification email:', error);
    return { success: false, error: error };
  }
}

// Send booking confirmation email to customer
export async function sendBookingConfirmation(bookingData: {
  customerName: string;
  customerEmail: string;
  packageName: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: string;
  amountPaid: number;
  currency: string;
  paymentReference?: string;
}) {
  try {
    if (!EMAIL_CONFIG.auth.user || !EMAIL_CONFIG.auth.pass) {
      console.warn('SMTP credentials not configured. Skipping confirmation email.');
      return { success: false, message: 'SMTP not configured' };
    }

    const transporter = createTransporter();

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 8px 8px 0 0;
          }
          .content {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 8px 8px;
          }
          .booking-details {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .detail-row {
            padding: 10px 0;
            border-bottom: 1px solid #eee;
          }
          .detail-label {
            font-weight: bold;
            color: #666;
            display: block;
            margin-bottom: 5px;
          }
          .detail-value {
            color: #333;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            color: #666;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Booking Confirmed!</h1>
            <p>Thank you for choosing Pixel Bloom Studios</p>
          </div>
          
          <div class="content">
            <p>Hi ${bookingData.customerName},</p>
            
            <p>Your booking has been successfully confirmed! We're excited to work with you.</p>
            
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">Service:</span>
                <span class="detail-value">${bookingData.packageName}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Date & Time:</span>
                <span class="detail-value">${bookingData.appointmentDate} at ${bookingData.appointmentTime}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Duration:</span>
                <span class="detail-value">${bookingData.duration}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label">Amount Paid:</span>
                <span class="detail-value">${bookingData.currency} ${bookingData.amountPaid.toLocaleString()}</span>
              </div>
              
              ${bookingData.paymentReference ? `
              <div class="detail-row">
                <span class="detail-label">Payment Reference:</span>
                <span class="detail-value">${bookingData.paymentReference}</span>
              </div>
              ` : ''}
            </div>
            
            <p><strong>What's Next?</strong></p>
            <ul>
              <li>Our team will contact you shortly to confirm final details</li>
              <li>Please arrive 10 minutes before your scheduled time</li>
              <li>If you need to reschedule, contact us at least 24 hours in advance</li>
            </ul>
            
            <p>If you have any questions, feel free to reply to this email.</p>
            
            <p>Looking forward to seeing you!</p>
            <p><strong>The Pixel Bloom Team</strong></p>
          </div>
          
          <div class="footer">
            <p>Pixel Bloom Studios | Accra, Ghana</p>
            <p>© ${new Date().getFullYear()} Pixel Bloom. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const info = await transporter.sendMail({
      from: `"Pixel Bloom Studios" <${EMAIL_CONFIG.auth.user}>`,
      to: bookingData.customerEmail,
      subject: `Booking Confirmed - ${bookingData.packageName}`,
      html: htmlContent,
    });

    console.log('Booking confirmation email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending booking confirmation email:', error);
    return { success: false, error: error };
  }
}
