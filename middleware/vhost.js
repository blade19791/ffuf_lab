const { adminVhostView, devVhostView } = require('../views/pages');

module.exports = (req, res, next) => {
  const hostHeader = req.headers.host || '';
  const hostname = hostHeader.split(':')[0].toLowerCase();

  if (hostname === 'admin.localhost') {
    return res.send(adminVhostView());
  }

  if (hostname === 'api.localhost') {
    return res.json({
      status: "online",
      message: "Welcome to the api.localhost API Gateway",
      endpoints: ["/users", "/status", "/v1"]
    });
  }

  if (hostname === 'dev.localhost') {
    return res.send(devVhostView());
  }

  next();
};
