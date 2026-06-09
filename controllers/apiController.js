exports.getUsers = (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: "Admin User", role: "administrator" },
      { id: 2, name: "Guest User", role: "visitor" },
      { id: 3, name: "Developer Account", role: "developer" }
    ]
  });
};

exports.getAdmin = (req, res) => {
  res.status(403).json({
    error: "Forbidden",
    message: "Endpoint access restricted to authenticated network nodes."
  });
};

exports.getDebug = (req, res) => {
  res.json({
    uptime: process.uptime(),
    memory: process.memoryUsage().rss,
    env: "local-training"
  });
};

exports.getHealth = (req, res) => {
  res.json({ status: "healthy" });
};

exports.getVersion = (req, res) => {
  res.json({ version: "1.0.0", commit: "a8f3b2d" });
};
