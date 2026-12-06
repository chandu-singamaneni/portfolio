# Chandu Singamaneni — Portfolio Web Application

[![CI/CD Pipeline](https://github.com/chandu-singamaneni/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/chandu-singamaneni/portfolio/actions/workflows/deploy.yml)
[![Docker](https://img.shields.io/badge/Container-Docker-2496ED.svg)](https://www.docker.com/)

Personal portfolio web application showcasing 7+ years of Staff-Plus software engineering, system design, cloud engineering, DevSecOps automation, data analytics, and enterprise AI integration experience.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Standalone Output, TypeScript)
- **Styling:** Tailwind CSS v4 with system-aware Light/Dark mode toggle
- **Testing & Linting:** Node.js Native Test Runner (`npm test`) & ESLint 9 (`npm run lint`)
- **Containerization:** Multi-stage Docker build running as non-root user + Nginx reverse proxy + Let's Encrypt SSL via Certbot
- **CI/CD:** GitHub Actions (lint, test, production build, and automated SSH deployment via encrypted secrets)

---

## Local Development

### Prerequisites
- Node.js 22+
- npm 10+

### Commands
```bash
npm ci
npm run dev      # Start local dev server at http://localhost:3000
npm run lint     # Run ESLint
npm test         # Run automated tests
npm run build    # Run production standalone build
```

---

## Deployment & CI/CD

The application runs inside Docker behind an Nginx reverse proxy with automated Let's Encrypt TLS renewal (`server/docker-compose.yml`).

### GitHub Actions Secrets
Configure these encrypted secrets under **Settings → Secrets and variables → Actions** (no hostnames, ports, usernames, or keys are stored in the repository):

| Secret Name | Purpose |
| :--- | :--- |
| `SSH_PRIVATE_KEY` | Dedicated SSH deploy key |
| `SERVER_HOST` | Target server hostname |
| `SERVER_USER` | SSH deployment username |
| `SERVER_PORT` | SSH port |

### Initial TLS Setup
On the target host (with ports 80/443 routed to Nginx):
```bash
SSL_EMAIL="your-email@example.com" bash server/scripts/init-ssl.sh
```

---

## Project Structure

```text
├── .github/workflows/deploy.yml  # CI/CD pipeline (test -> deploy)
├── public/resume.pdf             # Downloadable resume
├── server/
│   ├── docker-compose.yml        # App + Nginx + Certbot stack
│   ├── nginx/                    # Reverse proxy & security headers
│   └── scripts/                  # Deploy, SSL bootstrap, and DDNS scripts
├── src/
│   ├── __tests__/                # Automated smoke tests
│   ├── app/                      # Next.js App Router pages & /api/contact
│   └── components/               # UI sections & theme provider
└── Dockerfile                    # Multi-stage production container
```
