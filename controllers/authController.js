const userModel = require('../models/user');

exports.postLogin = (req, res) => {
  const { username, password } = req.body;

  if (!username) {
    return res.status(400).send("Username parameter required");
  }

  if (!userModel.userExists(username)) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(401).send("<html><body><h3>Error: Invalid username or password</h3></body></html>");
  }

  if (!userModel.verifyPassword(username, password)) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(401).send(`<html><body><h3>Error: Incorrect password for user ${username}</h3></body></html>`);
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(`<html><body><h3>Welcome back, ${username}! Token: sess_jwt_token_auth_verified_ok</h3></body></html>`);
};

exports.postApiLogin = (req, res) => {
  const { username, password } = req.body;

  if (!username) {
    return res.status(400).json({ success: false, error: "Missing username field" });
  }

  if (!userModel.userExists(username)) {
    return res.status(401).json({ success: false, error: "Incorrect authentication credentials" });
  }

  if (!userModel.verifyPassword(username, password)) {
    return res.status(401).json({ success: false, error: `Password check failed for ${username}` });
  }

  return res.status(200).json({
    success: true,
    username: username,
    token: "jwt_session_token_key_123456_ok"
  });
};
