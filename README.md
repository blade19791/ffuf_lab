# FFUF Practice Lab (MVC Edition)

A local Node.js Express application designed for practicing web enumeration, parameter discovery, credential fuzzing, header fuzzing, virtual host enumeration, and auto-calibration using the fast web fuzzer **FFUF** (Fuzz Faster U Fool).

This version of the laboratory is structured using the **Model-View-Controller (MVC)** architectural pattern to reflect production-grade development standards.

> [!WARNING]
> This laboratory is designed for local security training purposes only. It listens strictly on `127.0.0.1`.

---

## Directory Structure
```text
ffuf-lab/
├── package.json
├── server.js                 # Main entry point (loads routes, configures app)
├── README.md                 # Documentation and command reference
├── models/
│   └── user.js               # Mock database and credential checks
├── views/
│   ├── layout.js             # General HTML wrapper and styling template
│   ├── pages.js              # HTML page content generators
│   └── error.js              # Soft-404 page content
├── controllers/
│   ├── pageController.js     # Controls static page, file, and query-param views
│   ├── authController.js     # Controls login and API auth endpoint logic
│   └── apiController.js      # Controls REST JSON API routes
├── routes/
│   ├── index.js              # Main aggregated router
│   ├── pageRoutes.js         # Routes for directories, files, and profile
│   ├── authRoutes.js         # Routes for login POST requests
│   └── apiRoutes.js          # Routes for JSON API endpoints
└── middleware/
    ├── vhost.js              # Virtual Host header check simulation
    ├── headers.js            # Custom headers check
    └── soft404.js            # Soft-404 middleware
```

---

## Prerequisites
- **Node.js** (v14+ recommended)
- **npm** (Node Package Manager)
- **ffuf** command-line utility installed on your local path.
- A wordlist (e.g., SecLists, or you can use standard lists like `/usr/share/wordlists/dirb/common.txt` / `/usr/share/seclists/Discovery/Web-Content/common.txt`).

---

## Installation & Setup

1. Navigate to the project directory:
   ```bash
   cd /home/blade/Desktop/ffuf-lab
   ```

2. Install the Express dependency:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```
   You should see: `[+] FFUF practice lab server listening on http://127.0.0.1:3000`

---

## Virtual Host DNS Mapping (Optional)
To test virtual host simulation realistically using the `Host` header, you can add mappings to your local `/etc/hosts` file:
```bash
sudo nano /etc/hosts
```
Add the following line:
```text
127.0.0.1 admin.localhost api.localhost dev.localhost
```
*Note: If you do not want to modify your host file, you can still test virtual hosts by setting the Host header in FFUF using the `-H` flag.*

---

## FFUF Command Cheat Sheet

Below are the commands to solve each enumeration scenario in this lab.

### 1. Directory Discovery
Locate hidden directories in the web application root path.

```bash
ffuf -u http://localhost:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt -ac
```
- **Flags Used:**
  - `-u http://localhost:3000/FUZZ`: The target URL where `FUZZ` is the placeholder for wordlist entries.
  - `-w /usr/share/wordlists/dirb/common.txt`: Path to the directory wordlist.
  - `-ac`: Enforce auto-calibration to filter out soft-404 pages.
- **Expected Discoveries:**
  - `/admin`
  - `/backup`
  - `/uploads`
  - `/api`
  - `/dev`
  - `/secret`

---

### 2. File Discovery
Locate hidden configuration files or script entry points in the document root directory.

```bash
ffuf -u http://localhost:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt -e .txt,.zip,.json,.php -ac
```
- **Flags Used:**
  - `-e .txt,.zip,.json,.php`: Appends the specified extensions to each wordlist item.
- **Expected Discoveries:**
  - `/robots.txt`
  - `/backup.zip`
  - `/config.json`
  - `/admin.php`
  - `/test.php`

---

### 3. Auto-Calibration (-ac) Demonstration
Since the server returns `200 OK` for every non-existent path (Soft-404) rather than `404 Not Found`, fuzzing without calibration causes noise:

* **Fuzzing without auto-calibration (Causes massive noise):**
  ```bash
  ffuf -u http://localhost:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt
  ```
  Every directory in the wordlist returns `200 OK`.
* **Fuzzing with size filtering (Manual):**
  ```bash
  ffuf -u http://localhost:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt -fs 633
  ```
  `-fs 633` ignores all responses of 633 bytes (the exact size of our soft-404 error page).
* **Fuzzing with auto-calibration (Automated):**
  ```bash
  ffuf -u http://localhost:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt -ac
  ```
  FFUF automatically sends random canary requests, measures the soft-404 response size, and filters it out.

---

### 4. Parameter Fuzzing
Discover undocumented query parameter fields processed on the `/profile` endpoint.

```bash
ffuf -u http://localhost:3000/profile?FUZZ=1 -w /usr/share/wordlists/dirb/common.txt -fs 1383
```
- **Flags Used:**
  - `-fs 1383`: Filters out the default `/profile` landing page response size (1383 bytes). Any valid parameters will change the content length and be visible.
- **Expected Discoveries:**
  - `id`
  - `user`
  - `debug`
  - `account`

---

### 5. API Endpoint Fuzzing
Fuzz the `/api` directory to discover hidden REST API routes.

```bash
ffuf -u http://localhost:3000/api/FUZZ -w /usr/share/wordlists/dirb/common.txt -ac
```
- **Expected Discoveries:**
  - `/api/users` (Status: 200 OK)
  - `/api/admin` (Status: 403 Forbidden)
  - `/api/debug` (Status: 200 OK)
  - `/api/health` (Status: 200 OK)
  - `/api/version` (Status: 200 OK)

---

### 6. POST Login Bruteforce (Form URL-encoded)
Enumerate usernames and bruteforce passwords on the standard POST `/login` endpoint.

1. **Username Enumeration:**
   Search for valid users by looking for a response length different from the default "Invalid username or password" message (73 bytes).
   ```bash
   ffuf -u http://localhost:3000/login -X POST -d "username=FUZZ&password=incorrectpass" -w /usr/share/seclists/Usernames/Names/names.txt -fs 73
   ```
   *Discoverable usernames:* `admin`, `guest`, `developer`.

2. **Password Bruteforce:**
   Enumerate passwords for the `admin` user. The default password error response size is 83 bytes. We filter it out to discover the correct password.
   ```bash
   ffuf -u http://localhost:3000/login -X POST -d "username=admin&password=FUZZ" -w /usr/share/seclists/Passwords/Common-Credentials/10k-most-common.txt -fs 83
   ```
   *Correct password:* `admin123`.

---

### 7. JSON API Login Bruteforce
Bruteforce authentication targeting the JSON-based `/api/login` endpoint.

1. **Username Enumeration:**
   We send a JSON request payload. The double-quotes in the JSON body must be escaped. The default error size is 63 bytes.
   ```bash
   ffuf -u http://localhost:3000/api/login -X POST -H "Content-Type: application/json" -d "{\"username\":\"FUZZ\",\"password\":\"wrong\"}" -w /usr/share/seclists/Usernames/Names/names.txt -fs 63
   ```

2. **Password Bruteforce:**
   Bruteforce password for `admin`. The incorrect password error size is 72 bytes.
   ```bash
   ffuf -u http://localhost:3000/api/login -X POST -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"FUZZ\"}" -w /usr/share/seclists/Passwords/Common-Credentials/10k-most-common.txt -fs 72
   ```

---

### 8. Header Fuzzing
Enumerate custom HTTP headers that unlock developer logs or admin modes on the homepage.

1. **Header Name Fuzzing:**
   Identify custom headers that are evaluated by the application backend. We filter the default index response size (1481 bytes).
   ```bash
   ffuf -u http://localhost:3000/ -H "FUZZ: true" -w /usr/share/seclists/Discovery/Web-Content/web-headers.txt -fs 1481
   ```
   *Discoveries:* `X-Debug` (renders backend logs), `X-Admin` (renders privileged panel).

2. **Header Value Fuzzing (X-Test):**
   Discover what header name causes banner additions by checking `X-Test` with fuzzed input values:
   ```bash
   ffuf -u http://localhost:3000/ -H "X-Test: FUZZ" -w /usr/share/seclists/Discovery/Web-Content/common-tokens.txt -fs 1481
   ```

---

### 9. Virtual Host (VHost) Fuzzing
Enumerate virtual host subdomains routed dynamically via the `Host` header.

```bash
ffuf -u http://localhost:3000/ -H "Host: FUZZ.localhost" -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-110000.txt -fs 1481
```
- **Flags Used:**
  - `-H "Host: FUZZ.localhost"`: Fuzzes the Host header.
  - `-fs 1481`: Ignores the default response of the standard localhost landing page (1481 bytes).
- **Expected Discoveries:**
  - `admin` (Status: 200 OK, size changes due to administrative portal content)
  - `api` (Status: 200 OK, JSON content response)
  - `dev` (Status: 200 OK, developer portal content)
