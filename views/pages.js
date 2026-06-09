const wrapHtml = require('./layout');

const homeView = (req) => {
  let headerAdditions = '';
  
  if (req.xTestValue !== undefined) {
    headerAdditions += `
      <div class="header-banner">
        [X-Test Banner] Test Mode Active. Custom Header Input: <code>${req.xTestValue}</code>
      </div>
    `;
  }

  if (req.xDebugEnabled) {
    headerAdditions += `
      <h2>Debug Logs Panel</h2>
      <pre>
[INFO] ${new Date().toISOString()} - Connection accepted
[DEBUG] Memory Usage: ${JSON.stringify(process.memoryUsage())}
[DEBUG] Active Handlers: ${process._getActiveHandles().length}
[DEBUG] Node Env: Development
      </pre>
    `;
  }

  if (req.xAdminEnabled) {
    headerAdditions += `
      <h2>Administrative Controls (Privileged View)</h2>
      <div class="grid" style="grid-template-columns: 1fr 1fr;">
        <div class="card-item" style="border-color: rgba(239, 68, 68, 0.4);">
          <h4 style="color: #ef4444; margin-top:0;">CRITICAL OPTIONS</h4>
          <p>Bypassing validation since <code>X-Admin: true</code> was provided.</p>
          <button class="btn" style="background:#ef4444;" onclick="alert('Action Simulated!')">Flush System Cache</button>
        </div>
        <div class="card-item">
          <h4>Config Editor</h4>
          <p>Access and read active server config files.</p>
          <button class="btn" onclick="alert('Action Simulated!')">Read Config</button>
        </div>
      </div>
    `;
  }

  return wrapHtml('FFUF practice Lab Dashboard', `
    ${headerAdditions}
    <h1>FFUF Enumeration Laboratory</h1>
    <p>Welcome to the FFUF practice lab. This environment has been specifically crafted to hone your web directory, file, parameter, credential, and virtual host fuzzing skills.</p>
    
    <h2>Lab Capabilities</h2>
    <div class="grid">
      <div class="card-item">
        <h3>Files & Dirs</h3>
        <p>Discover directories (e.g. <code>/admin</code>) and files (e.g. <code>/robots.txt</code>) hidden from standard access links.</p>
      </div>
      <div class="card-item">
        <h3>Soft-404</h3>
        <p>This server mimics a custom soft-404 configuration. Practice using the auto-calibration (<code>-ac</code>) option in FFUF.</p>
      </div>
      <div class="card-item">
        <h3>Parameter Fuzzing</h3>
        <p>Query parameters at <code>/profile</code> can be fuzzed to disclose hidden parameters and leak system info.</p>
      </div>
    </div>
  `);
};

const adminView = () => wrapHtml('Admin Access', `
  <h1>Admin Panel</h1>
  <p>Warning: Restricted Area. Unauthorized personnel will be logged.</p>
  <a href="/admin.php" class="btn">Proceed to Legacy Login</a>
`);

const backupView = () => wrapHtml('Backup Indices', `
  <h1>Backups Repository</h1>
  <p>Internal archives storage. Use with extreme caution.</p>
  <ul>
    <li><a href="/backup.zip">backup.zip</a> (Date: 2026-05-12)</li>
    <li>sql_dump.sql (Offline)</li>
  </ul>
`);

const uploadsView = () => wrapHtml('Upload Directory', `
  <h1>User Uploads</h1>
  <p>Folder permissions set to: <code>DRW-R--R--</code></p>
  <ul>
    <li>avatar_default.png</li>
    <li>resume_template.docx</li>
  </ul>
`);

const apiView = () => wrapHtml('API Docs', `
  <h1>Internal API Directory</h1>
  <p>Consult development teams before consuming REST resources.</p>
  <p>Primary API base path: <code>/api/&lt;endpoint&gt;</code></p>
`);

const devView = () => wrapHtml('Development Portal', `
  <h1>Staging Engineering Console</h1>
  <p>Development version: <code>v1.4.3-patch5</code></p>
  <p>Refer to local environment variables file inside configs folder.</p>
`);

const secretView = () => wrapHtml('Secret Vault', `
  <h1>Secret Location</h1>
  <p>Flag: <code>FFUF{c0ngr4ts_u_f0und_th3_s3cr3t_v4ult}</code></p>
`);

const profileView = (query) => {
  let profileContent = `
    <h1>User Profile View</h1>
    <p>Specify a profile parameters query to view custom information tags.</p>
  `;

  if (query.id !== undefined) {
    profileContent += `<p class="badge">Parameter: id</p><p>Retrieving database records for ID query: <code>${query.id}</code></p>`;
  }
  if (query.user !== undefined) {
    profileContent += `<p class="badge">Parameter: user</p><p>Inspecting local profile parameters matching username: <code>${query.user}</code></p>`;
  }
  if (query.debug !== undefined) {
    profileContent += `
      <p class="badge" style="background:rgba(239, 68, 68, 0.1); color:#ef4444; border-color:rgba(239, 68, 68, 0.3)">Parameter: debug</p>
      <p>Debug state toggle: <code>${query.debug}</code></p>
      <pre>
Stack Frame: Local
App Version: v1.0.0
Cwd: ${process.cwd()}
PID: ${process.pid}
      </pre>
    `;
  }
  if (query.account !== undefined) {
    profileContent += `<p class="badge">Parameter: account</p><p>Account context details loaded for query: <code>${query.account}</code></p>`;
  }

  return wrapHtml('Profile Portal', profileContent);
};

const adminPhpView = () => wrapHtml('Admin login (PHP)', `
  <h1>PHP Legacy Admin Dashboard</h1>
  <p style="color: #f59e0b;">Warning: Legacy system running in backward compatibility mode.</p>
  <form action="/login" method="POST" style="margin-top:20px;">
    <div style="margin-bottom:15px;">
      <label>Username: </label><br>
      <input type="text" name="username" style="background:#1e293b; color:white; border:1px solid #475569; padding:8px; border-radius:4px; width:200px;">
    </div>
    <div style="margin-bottom:15px;">
      <label>Password: </label><br>
      <input type="password" name="password" style="background:#1e293b; color:white; border:1px solid #475569; padding:8px; border-radius:4px; width:200px;">
    </div>
    <button type="submit" class="btn">Sign In</button>
  </form>
`);

const testPhpView = () => wrapHtml('Test Script', `
  <h1>Deployment Test Page</h1>
  <p>PHP Environment simulator details:</p>
  <ul>
    <li>Engine: <code>Express-PHP-Mock</code></li>
    <li>Environment Status: <code>DRAFT</code></li>
    <li>Server Time: <code>${new Date().toLocaleTimeString()}</code></li>
  </ul>
`);

const adminVhostView = () => wrapHtml('Admin VHost Portal', `
  <span class="badge">VHOST SIMULATION: admin.localhost</span>
  <h1>Admin Virtual Host Dashboard</h1>
  <p>Welcome to the isolated administrative portal. This service is intended for localhost connections only.</p>
  <pre>STATUS: ACTIVE\nPRIVILEGES: ROOT\nACCESS_IP: 127.0.0.1</pre>
  <div class="grid">
    <div class="card-item">
      <h3>Server Control</h3>
      <p>Reboot or shutdown the local virtual host.</p>
    </div>
    <div class="card-item">
      <h3>Database Settings</h3>
      <p>Manage connection pools and storage allocations.</p>
    </div>
  </div>
`);

const devVhostView = () => wrapHtml('Developer Environment', `
  <span class="badge">VHOST SIMULATION: dev.localhost</span>
  <h1>Developer Staging Sandbox</h1>
  <p>This subdomain serves the engineering test environment. Ensure all build flags are toggled to development.</p>
  <h2>Active Branches</h2>
  <ul>
    <li><code>feature/auth-oauth2</code></li>
    <li><code>bugfix/soft-404-check</code></li>
    <li><code>hotfix/header-bypass</code></li>
  </ul>
  <p>For support, contact: <code>dev-ops@localhost.local</code></p>
`);

module.exports = {
  homeView,
  adminView,
  backupView,
  uploadsView,
  apiView,
  devView,
  secretView,
  profileView,
  adminPhpView,
  testPhpView,
  adminVhostView,
  devVhostView
};
