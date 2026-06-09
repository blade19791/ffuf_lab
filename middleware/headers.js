module.exports = (req, res, next) => {
  req.xDebugEnabled = req.headers['x-debug'] === 'true';
  req.xAdminEnabled = req.headers['x-admin'] === 'true';
  req.xTestValue = req.headers['x-test'];
  next();
};
