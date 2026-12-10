# Hostinger VPS Deployment Guide

## Supported runtime

Use Node.js 20.9 or newer. Node.js 22 LTS is recommended.

## Installation

```bash
cd /var/www/shplnagpur
npm ci
npm run build
```

## Process manager

```bash
npm install -g pm2
pm2 start npm --name shpl-next -- run start -- --hostname 127.0.0.1 --port 3000
pm2 save
pm2 startup
```

Configure the application to listen locally behind Nginx.

## Environment variables

Set server-only variables in `/var/www/shplnagpur/.env.production`:

```bash
CONTACT_FORM_WEBHOOK_URL=https://your-real-verified-host.example/contact
CONTACT_FORM_WEBHOOK_HOSTS=your-real-verified-host.example
CONTACT_FORM_WEBHOOK_TOKEN=your-real-secret
CONTACT_FORM_TRUST_PROXY=false
```

Do not commit `.env.production`.

Set `CONTACT_FORM_TRUST_PROXY=true` only behind a verified proxy that overwrites forwarded IP headers.

## Nginx

```nginx
server {
    listen 80;
    server_name shplnagpur.com www.shplnagpur.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

Enable HTTPS through Hostinger/Certbot:

```bash
sudo certbot --nginx -d shplnagpur.com -d www.shplnagpur.com
```

Redirect `www` to the canonical HTTPS domain with a final server block if desired, without changing canonical route paths.

## Restart and rollback

```bash
pm2 restart shpl-next
git -C /var/www/shplnagpur pull --ff-only
npm ci
npm run build
pm2 restart shpl-next
```

Keep immutable release directories or Git tags for rollback. Restore the previous build and environment file before restarting.

## Logs and backup

- Application logs: PM2
- Reverse proxy logs: Nginx
- Back up `.env.production`, PM2 configuration and source releases
- Do not back up secrets in public application directories
- Rotate PM2 and Nginx logs

## Post-deployment checks

- `/`
- `/sitemap.xml`
- `/robots.txt`
- Representative main, blog, service and project routes
- HTTPS certificate
- Canonical redirects
- Contact webhook delivery
- Image optimization endpoints
- Server and application logs
