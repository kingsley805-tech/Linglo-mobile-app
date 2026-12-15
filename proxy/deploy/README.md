# Host the Linglo server free on Oracle Cloud

Oracle's "Always Free" virtual machine never sleeps and keeps its disk, so users' accounts and progress stay put. It costs nothing; Oracle asks for a card only to check who you are.

## 1. Create the account

Sign up at <https://signup.cloud.oracle.com>. Pick a **home region** close to your users (for example *UK South (London)* or *Germany Central (Frankfurt)*); it can't be changed later.

## 2. Create the virtual machine

In the console: **Compute › Instances › Create instance**.

- **Image**: Canonical **Ubuntu 24.04** (or 22.04).
- **Shape**: *VM.Standard.E2.1.Micro* (AMD, "Always Free-eligible"). The Ampere A1 shape is also free and stronger, but often out of stock.
- **Networking**: keep the defaults, with **Assign a public IPv4 address** on.
- **SSH keys**: choose **Generate a key pair for me** and download the private key. You need it to log in.

Click **Create** and wait until it says *Running*. Note its **Public IP address**.

## 3. Open the web ports

**Networking › Virtual cloud networks ›** your network **› Security Lists › Default Security List › Add Ingress Rules**:

- Source CIDR `0.0.0.0/0`, IP protocol TCP, destination port `80`
- the same again for port `443`

## 4. Log in and run the setup

On Windows, in PowerShell (use your key file and IP):

```powershell
ssh -i C:\path\to\ssh-key.key ubuntu@YOUR_PUBLIC_IP
```

Then, on the VM:

```bash
curl -fsSL https://raw.githubusercontent.com/kingsley805-tech/Linglo-mobile-app/main/proxy/deploy/oracle-setup.sh | sudo bash
```

It installs Node.js and Caddy, runs Linglo as a service that restarts by itself, gets an HTTPS certificate, and prints the server's address, like `https://129-151-10-20.sslip.io`. No domain is needed.

## 5. Add your keys

```bash
sudo nano /etc/linglo.env
```

Fill in at least `LINGLO_TUTOR_API_KEY` (Gemini), the two Google client IDs, and `PRIVACY_CONTACT`. Save with Ctrl+O, Enter, Ctrl+X, then:

```bash
sudo systemctl restart linglo
```

Open `https://<address>/privacy` in a browser. If you see the privacy policy, the server is live. That address is the app's `EXPO_PUBLIC_AI_BASE_URL`.

## Later

- **Update** to the latest code: run the same `curl … | sudo bash` line again. Keys and data are kept.
- **Logs**: `sudo journalctl -u linglo -f`
- **Usage report**: `curl -H "Authorization: Bearer <ADMIN_TOKEN from /etc/linglo.env>" https://<address>/admin/usage`
- **Data** lives in `/var/lib/linglo`. To back it up: `sudo tar czf linglo-backup.tgz -C /var/lib linglo`
