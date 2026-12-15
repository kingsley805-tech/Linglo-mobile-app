#!/usr/bin/env bash
# Sets up the Linglo server on an Oracle Cloud "Always Free" Ubuntu VM, with HTTPS, and keeps it running.
# Run it on the VM:
#   curl -fsSL https://raw.githubusercontent.com/kingsley805-tech/Linglo-mobile-app/main/proxy/deploy/oracle-setup.sh | sudo bash
# Run it again at any time to update the server to the latest code. Your keys and users' data are kept.
#
# Optional settings, e.g. `| sudo HOST=api.example.com bash`:
#   HOST    the address to serve on. Default: <your-ip>.sslip.io, which needs no domain of your own.
#   REPO    the git repository. BRANCH  its branch (main).
set -euo pipefail

REPO="${REPO:-https://github.com/kingsley805-tech/Linglo-mobile-app.git}"
BRANCH="${BRANCH:-main}"
APP=/opt/linglo
DATA=/var/lib/linglo
ENV_FILE=/etc/linglo.env
PORT=8787

[ "$(id -u)" -eq 0 ] || { echo "Run this with sudo."; exit 1; }
say() { printf '\n==> %s\n' "$*"; }

say "Finding this server's public address"
IP="$(curl -fsS --max-time 10 https://api.ipify.org || curl -fsS --max-time 10 https://ifconfig.me)"
HOST="${HOST:-$(echo "$IP" | tr . -).sslip.io}"
echo "Public IP $IP, serving on https://$HOST"

say "Installing packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q ca-certificates curl gnupg git openssl debian-keyring debian-archive-keyring apt-transport-https iptables-persistent

if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  say "Installing Node.js 24"
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -y -q nodejs
fi

if ! command -v caddy >/dev/null; then
  say "Installing Caddy (HTTPS)"
  curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -q
  apt-get install -y -q caddy
fi

say "Getting the Linglo code"
id linglo >/dev/null 2>&1 || useradd --system --home-dir "$DATA" --shell /usr/sbin/nologin linglo
mkdir -p "$DATA" && chown linglo:linglo "$DATA" && chmod 700 "$DATA"
if [ -d "$APP/.git" ]; then
  git -C "$APP" fetch -q --depth 1 origin "$BRANCH" && git -C "$APP" reset -q --hard FETCH_HEAD
else
  git clone -q --depth 1 --branch "$BRANCH" "$REPO" "$APP"
fi
(cd "$APP/proxy" && npm ci --omit=dev --no-audit --no-fund)

if [ ! -f "$ENV_FILE" ]; then
  say "Creating $ENV_FILE (add your keys here)"
  umask 077
  cat > "$ENV_FILE" <<EOF
# Linglo server settings. After editing: sudo systemctl restart linglo
NODE_ENV=production
PORT=$PORT
DATA_DIR=$DATA
# Caddy passes on the caller's address; rate limits use it.
TRUST_PROXY=1
PUBLIC_URL=https://$HOST
AUTH_SECRET=$(openssl rand -hex 32)
ADMIN_TOKEN=$(openssl rand -hex 24)

# Google Gemini key: the AI tutor and voice translation.
LINGLO_TUTOR_API_KEY=
# Google Cloud Text-to-Speech key. Empty = the phone's own voices.
GOOGLE_CLOUD_TTS_API_KEY=
# Google sign-in: the same Web and Android client IDs as in the app's .env.
GOOGLE_WEB_CLIENT_ID=
GOOGLE_ANDROID_CLIENT_ID=
# Email sign-in codes (resend.com). Empty = email sign-in is off; Google sign-in still works.
RESEND_API_KEY=
MAIL_FROM=
# Shown in the privacy policy at /privacy.
PRIVACY_CONTACT=
EOF
  chmod 600 "$ENV_FILE"
fi

say "Running Linglo as a service"
cat > /etc/systemd/system/linglo.service <<EOF
[Unit]
Description=Linglo server
After=network-online.target
Wants=network-online.target

[Service]
User=linglo
Group=linglo
WorkingDirectory=$APP/proxy
EnvironmentFile=$ENV_FILE
ExecStart=/usr/bin/node server.mjs
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=$DATA

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable -q linglo
systemctl restart linglo

say "Serving https://$HOST"
cat > /etc/caddy/Caddyfile <<EOF
$HOST {
	encode gzip
	reverse_proxy 127.0.0.1:$PORT
}
EOF
systemctl enable -q caddy
systemctl reload caddy 2>/dev/null || systemctl restart caddy

say "Opening ports 80 and 443 in the VM's firewall"
# Oracle's Ubuntu images reject everything but SSH; add web traffic ahead of that rule.
for p in 80 443; do
  if ! iptables -C INPUT -p tcp --dport "$p" -m state --state NEW -j ACCEPT 2>/dev/null; then
    n="$(iptables -L INPUT --line-numbers | awk '/REJECT/ { print $1; exit }')"
    if [ -n "$n" ]; then iptables -I INPUT "$n" -p tcp --dport "$p" -m state --state NEW -j ACCEPT
    else iptables -A INPUT -p tcp --dport "$p" -m state --state NEW -j ACCEPT; fi
  fi
done
netfilter-persistent save >/dev/null 2>&1 || true

sleep 2
say "Checking"
if curl -fsS --max-time 5 "http://127.0.0.1:$PORT/privacy" >/dev/null; then echo "Linglo is running."; else echo "Linglo did not answer. See: sudo journalctl -u linglo -n 50"; fi
cat <<EOF

Next:
  1. In the Oracle Cloud console, allow TCP ports 80 and 443 into this VM
     (Networking > Virtual cloud networks > your VCN > Security Lists > Default > Add Ingress Rules,
      source 0.0.0.0/0, destination ports 80 and 443).
  2. Add your keys:   sudo nano $ENV_FILE
     then:            sudo systemctl restart linglo
  3. Open https://$HOST/privacy in a browser. The first visit can take a minute while the certificate is issued.
  4. The app's server address (EXPO_PUBLIC_AI_BASE_URL) is: https://$HOST

Logs: sudo journalctl -u linglo -f      Update later: run this script again.
EOF
