# GR Studios AI LLC — Legal Website

**Where Imagination Meets Intelligence.**

## Overview

This repository contains the official GR Studios AI LLC
Legal Website source code, legal information, company
policies, notices, and related resources.

The website is an independent, standalone React
application designed to provide public access to
official legal information and company policies.

## Official Website

https://legal.grstudios.shop

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- GitHub Actions
- GitHub Pages
- Cloudflare DNS

## Repository Structure

- `main` — Primary and only required development and
  deployment branch.
- `src/` — React application source code, components,
  pages, styles, and resources.
- `public/` — Public website assets and static resources.
- `documents/` — Repository policies, corporate
  documents, and development guidelines.
- `documentation/` — Technical documentation.
- `scripts/` — Repository maintenance and validation
  scripts.
- `.github/` — GitHub Actions workflows, community
  health files, and contribution templates.
- `package.json` — Application dependencies and
  build commands.
- `package-lock.json` — Dependency version lockfile.
- `vite.config.ts` — Website build configuration.
- `tsconfig.json` — TypeScript configuration.
- `index.html` — React application entry point.

## Website Hosting

The website is hosted through GitHub Pages using
GitHub Actions.

All website source code is maintained directly within
the root of the `main` branch.

A separate website directory or deployment branch
is not required.

## Automated Build and Deployment

GitHub Actions manages the website build and
deployment process.

The deployment workflow performs the following:

1. Checks out the latest source code.
2. Configures the Node.js build environment.
3. Installs dependencies using `npm ci`.
4. Compiles the React application using `npm run build`.
5. Generates the production website in `dist/`.
6. Prepares static website routing.
7. Uploads the production website artifact.
8. Deploys the website to GitHub Pages.

Generated build files and installed dependencies
are not committed to the repository.

Node.js is used exclusively during the build process
and is not required as a production backend.

## Domain and Networking

The official website operates under the following
custom domain:

https://legal.grstudios.shop

Domain management and DNS configuration are handled
through Cloudflare.

Website hosting and deployment are handled through
GitHub Pages and GitHub Actions.

## Authentication and Security

The Legal Website is a publicly accessible static
website.

The platform does not require:

- Firebase authentication.
- Firestore databases.
- A Node.js production backend.
- Administrative authentication.
- Shared platform packages.
- Private API connections.
- External database services.

Confidential credentials, administrative keys,
environment secrets, and private infrastructure
information must never be committed to this
public repository.

## Legal Resources

The website provides access to official legal
information, including:

- Terms of Service
- Privacy Policy
- Acceptable Use Policy
- Refund Policy
- DMCA Policy
- Music Policies
- Discord Bot Policies
- Data Deletion Information
- Legal Contact Information
- Company Notices

## Documentation

Repository documentation is available through the
[Repository Documentation](documents/README.md) index.

Official company documentation and Wiki resources
are available at:

https://about.grstudios.shop/wiki

Additional company information is available at:

https://about.grstudios.shop

## Contributions

Contributors must review the contributing guidelines,
code of conduct, security policy, and applicable
repository documentation before submitting changes.

All contributions must respect the security,
integrity, functionality, and official branding
of GR Studios AI LLC.

## License

Public source code is distributed under the MIT License.

Company trademarks, branding, logos, copyrighted
content, legal documents, and separately identified
third-party materials are not automatically licensed
under the software license.

See the [LICENSE](LICENSE) file for the applicable
software licensing terms.

## Copyright

Copyright © 2026 GR Studios AI LLC.

All rights reserved where applicable.

---

**GR Studios AI LLC**

**Where Imagination Meets Intelligence.**