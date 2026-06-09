const SOFT_404_BODY = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Page Not Found</title>
  <style>
    body { font-family: 'Outfit', 'Inter', sans-serif; background: #0b0f19; color: #a0aec0; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; }
    .card { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 40px; text-align: center; box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37); }
    h1 { color: #f56565; margin-top: 0; font-size: 2.5rem; }
    p { font-size: 1.1rem; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Page Not Found</h1>
    <p>The requested resource was not found on this server.</p>
  </div>
</body>
</html>`;

module.exports = {
  SOFT_404_BODY
};
