const { BrevoClient } = require("@getbrevo/brevo");

const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

const sendEmail = async ({ to, templateId, params }) => {
  try {
    const response = await brevo.transactionalEmails.sendTransacEmail({
      templateId,
      to: [{ email: to }],
      params,
    });
    return response;
  } catch (error) {
    console.log("Email send failed:", error);
    throw error;
  }
};

module.exports = { sendEmail };