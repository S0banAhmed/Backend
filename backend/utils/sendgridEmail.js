import sgMail from '@sendgrid/mail';

class SendgridEmail {
  static initialize() {
    if (!this.initialized) {
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
      this.initialized = true;
    }
  }

  /**
   * Send an email using SendGrid
   * @param {Object} options
   * @param {string} options.to - Recipient email address
   * @param {string} options.subject - Email subject
   * @param {string} options.text - Plain text content
   * @param {string} options.html - HTML content
   * @returns {Promise<void>}
   */
  static async sendEmail({ to, subject, text, html }) {
    this.initialize();
    const msg = { to, from:process.env.SENDGRID_FROM_EMAIL, subject, text, html };
    try {
      await sgMail.send(msg);
      console.log('Email sent');
    } catch (error) {
      console.error('SendGrid Email Error:', error);
      if (error.response && error.response.body) {
        console.error('SendGrid Response Body:', error.response.body);
      }
      throw error;
    }
  }
}

export default SendgridEmail; 