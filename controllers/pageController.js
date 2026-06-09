const {
  homeView,
  adminView,
  backupView,
  uploadsView,
  apiView,
  devView,
  secretView,
  profileView,
  adminPhpView,
  testPhpView
} = require('../views/pages');

exports.getHome = (req, res) => {
  res.send(homeView(req));
};

exports.getAdminDir = (req, res) => res.send(adminView());
exports.getBackupDir = (req, res) => res.send(backupView());
exports.getUploadsDir = (req, res) => res.send(uploadsView());
exports.getApiDir = (req, res) => res.send(apiView());
exports.getDevDir = (req, res) => res.send(devView());
exports.getSecretDir = (req, res) => res.send(secretView());

exports.getRobotsTxt = (req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.send(`User-agent: *
Disallow: /secret
Disallow: /admin
Disallow: /backup
Disallow: /dev
Disallow: /api/admin
`);
};

exports.getBackupZip = (req, res) => {
  res.setHeader('Content-Type', 'application/zip');
  const buffer = Buffer.alloc(1024, 'DUMMY_ZIP_DATA_');
  res.send(buffer);
};

exports.getConfigJson = (req, res) => {
  res.json({
    database_host: "127.0.0.1",
    database_port: 3306,
    database_user: "db_dev_user",
    database_pass: "P@ssw0rdFuzz2026!",
    debug_mode: true
  });
};

exports.getAdminPhp = (req, res) => res.send(adminPhpView());
exports.getTestPhp = (req, res) => res.send(testPhpView());

exports.getProfile = (req, res) => {
  res.send(profileView(req.query));
};
