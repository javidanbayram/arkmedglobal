import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const API_DIR = path.join(ROOT, "app", "api");
const API_BAK = path.join(ROOT, ".cpanel-tmp-api");
const PROXY_FILE = path.join(ROOT, "proxy.js");
const PROXY_BAK = path.join(ROOT, ".cpanel-tmp-proxy.js");
const OUT_DIR = path.join(ROOT, "out");

const HTACCESS = `Options -MultiViews
RewriteEngine On
RewriteBase /

# Serve existing files and folders directly
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Clean static HTML routes (e.g. /network -> /network.html or /network/index.html)
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ $1.html [L]

# Dynamic newly-approved partner profiles (/network/<any-new-slug>) -> client profile shell
RewriteRule ^network/([^/]+)/?$ /network/leylamammadova.html [L]

# Fallback 404
ErrorDocument 404 /404.html
`;

let movedApi = false;
let movedProxy = false;

try {
  if (fs.existsSync(API_DIR)) {
    fs.renameSync(API_DIR, API_BAK);
    movedApi = true;
  }
  if (fs.existsSync(PROXY_FILE)) {
    fs.renameSync(PROXY_FILE, PROXY_BAK);
    movedProxy = true;
  }

  console.log("Building root-domain static export for cPanel public_html...");
  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: "",
    },
  });

  if (fs.existsSync(OUT_DIR)) {
    fs.writeFileSync(path.join(OUT_DIR, ".htaccess"), HTACCESS, "utf8");
    console.log("Wrote out/.htaccess for cPanel clean URLs & dynamic /network/<slug> routing.");
  }
  console.log("SUCCESS: Zip the contents of out/ and upload them directly into your cPanel public_html folder!");
} finally {
  if (movedApi && fs.existsSync(API_BAK)) {
    fs.renameSync(API_BAK, API_DIR);
  }
  if (movedProxy && fs.existsSync(PROXY_BAK)) {
    fs.renameSync(PROXY_BAK, PROXY_FILE);
  }
}

