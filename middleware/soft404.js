const { SOFT_404_BODY } = require('../views/error');

module.exports = (req, res) => {
  res.status(200);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(SOFT_404_BODY);
};
