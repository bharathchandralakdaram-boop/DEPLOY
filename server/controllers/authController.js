/**
 * Demo Login Controller for Hackathon/Testing Setup
 */

const loginUser = (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required' });
    }

    let userRole = role || (email.includes('admin') ? 'admin' : 'student');
    let userName = userRole === 'admin' ? 'Campus Admin' : 'Alex Mercer';

    res.status(200).json({
      success: true,
      user: {
        name: userName,
        email: email,
        role: userRole
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginUser
};
