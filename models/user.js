const FAKE_USERS = {
  'admin': 'admin123',
  'guest': 'guest123',
  'developer': 'devpass2026'
};

const userExists = (username) => {
  return username in FAKE_USERS;
};

const verifyPassword = (username, password) => {
  return FAKE_USERS[username] === password;
};

module.exports = {
  FAKE_USERS,
  userExists,
  verifyPassword
};
