// Contact form submission controller backed by MongoDB Mongoose model
const Contact = require("../models/Contact");
const { isDatabaseConnected } = require("../config/db");

// In-memory fallback buffer (used if database connection is temporarily offline)
const fallbackSubmissions = [];

exports.submitContact = async (req, res) => {
  try {
    const { name, email, topic, message } = req.body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Full name is required.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: "A valid email address is required.",
      });
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return res.status(400).json({
        success: false,
        error: "Message must be at least 5 characters long.",
      });
    }

    const sanitizedData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      topic: topic ? String(topic).trim() : "General Inquiry",
      message: message.trim(),
      ip: req.ip || req.headers["x-forwarded-for"] || "127.0.0.1",
      userAgent: req.headers["user-agent"] || "",
    };

    if (isDatabaseConnected()) {
      const contact = await Contact.create(sanitizedData);
      console.log(`[Contact] Saved to MongoDB: ${contact.name} <${contact.email}> (_id: ${contact._id})`);

      return res.status(201).json({
        success: true,
        message: "Thank you for reaching out! Your message has been received.",
        data: {
          id: contact._id.toString(),
          name: contact.name,
          email: contact.email,
          createdAt: contact.createdAt,
        },
      });
    }

    // Fallback: save to memory if MongoDB is temporarily unavailable
    const fallbackItem = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      ...sanitizedData,
      createdAt: new Date().toISOString(),
    };
    fallbackSubmissions.push(fallbackItem);
    console.warn(`[Contact] Saved to fallback buffer (MongoDB offline): ${fallbackItem.name} <${fallbackItem.email}>`);

    return res.status(201).json({
      success: true,
      message: "Thank you for reaching out! Your message has been received.",
      data: {
        id: fallbackItem.id,
        createdAt: fallbackItem.createdAt,
      },
    });
  } catch (error) {
    console.error("[Contact] Submission error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to process contact inquiry. Please try again.",
    });
  }
};

// Admin/Review list endpoint
exports.getSubmissions = async (req, res) => {
  try {
    if (isDatabaseConnected()) {
      const submissions = await Contact.find().sort({ createdAt: -1 }).limit(100);
      return res.status(200).json({
        success: true,
        count: submissions.length,
        data: submissions,
      });
    }

    return res.status(200).json({
      success: true,
      count: fallbackSubmissions.length,
      data: fallbackSubmissions,
    });
  } catch (error) {
    console.error("[Contact] Get submissions error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to retrieve submissions.",
    });
  }
};
