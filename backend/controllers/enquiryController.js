const Enquiry = require('../models/Enquiry');

const submitEnquiry = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Strict validation
    if (!name || name.trim().length < 3) {
      return res.status(400).json({ success: false, message: 'Name must be at least 3 characters long' });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Valid email is required' });
    }

    const phoneRegex = /^\d{10}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\D/g, ''))) {
      return res.status(400).json({ success: false, message: 'Phone number must be exactly 10 digits' });
    }

    // Save to database
    const newEnquiry = new Enquiry({ 
      name: name.trim(), 
      email: email.trim().toLowerCase(), 
      phone: phone.replace(/\D/g, '') 
    });
    
    await newEnquiry.save();

    res.status(201).json({ success: true, message: 'Registration submitted successfully' });
  } catch (error) {
    console.error('Error saving enquiry:', error);
    res.status(500).json({ success: false, message: 'Server Error. Please try again later.' });
  }
};

module.exports = {
  submitEnquiry
};
