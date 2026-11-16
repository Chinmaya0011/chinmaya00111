// Contact form submission controller

// In-memory message store (can be connected to MongoDB, Nodemailer, Resend, or Webhooks)
const messageSubmissions = [];

exports.submitContact = (req, res) => {
  const { name, email, topic, message } = req.body;

  // Validation
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: "Full name is required."
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: "A valid email address is required."
    });
  }

  if (!message || typeof message !== "string" || message.trim().length < 5) {
    return res.status(400).json({
      success: false,
      error: "Message must be at least 5 characters long."
    });
  }

  const submission = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    topic: topic ? String(topic).trim() : "General Inquiry",
    message: message.trim(),
    timestamp: new Date().toISOString(),
    ip: req.ip || req.headers["x-forwarded-for"] || "127.0.0.1"
  };

  messageSubmissions.push(submission);

  console.log(`[Contact Submission] Received from ${submission.name} <${submission.email}> on topic: "${submission.topic}"`);

  return res.status(201).json({
    success: true,
    message: "Thank you for reaching out! Your message has been received.",
    data: {
      id: submission.id,
      timestamp: submission.timestamp
    }
  });
};

// Admin/Dev list endpoint
exports.getSubmissions = (req, res) => {
  res.status(200).json({
    success: true,
    count: messageSubmissions.length,
    data: messageSubmissions
  });
};
