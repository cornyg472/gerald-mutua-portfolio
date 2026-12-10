# Security Policy

Thank you for taking the time to help keep this project and its visitors safe.
Responsible reports are welcome and appreciated.

## About This Project

This repository contains the source code of my personal portfolio website,
built with React, Vite and Tailwind CSS.

- It is a static front-end site: there is no database, no user accounts and no
  server-side code of my own.
- The contact form sends messages through a third-party form service
  (Formspree). The form endpoint URL is public by design.
- Live site: https://gerald-mutua-portfolio.vercel.app

## Supported Versions

Only the latest code on the `main` branch is maintained and receives security
fixes.

| Version                | Supported |
| ---------------------- | --------- |
| `main` (latest)        | Yes       |
| Older commits and forks | No       |

## Reporting a Vulnerability

**Please do not report security issues through public GitHub issues,
discussions or pull requests.**

Report privately using either option:

1. **GitHub private vulnerability reporting:** open the **Security** tab of
   this repository and click **Report a vulnerability**.
2. **Email:** geraldmutua2005@gmail.com with the subject line
   `Security report: <short summary>`.

### Please include

- A clear description of the issue and its potential impact
- The affected page, component or file
- Steps to reproduce, with a proof of concept if you have one
- Your browser, operating system and any relevant versions
- Your name or handle if you would like to be credited

## What to Expect

- **Acknowledgement:** within 7 days
- **Assessment:** I will confirm whether the report is valid and keep you
  updated
- **Fix:** valid issues will be fixed as soon as reasonably possible,
  depending on severity
- **Credit:** with your permission, I will credit you once the issue is fixed

This is a personal project maintained by one person, so these timelines are
best-effort rather than guaranteed.

## Scope

**In scope**

- Vulnerabilities in the code in this repository, for example cross-site
  scripting (XSS), unsafe handling of user input, or insecure links
- Weaknesses in how the contact form validates or handles data
- Secrets or credentials accidentally committed to the repository
- Known-vulnerable dependencies that affect this site in practice
- Missing or weak security configuration of the deployed site, such as HTTP
  security headers

**Out of scope**

- Vulnerabilities in third-party services (GitHub, Formspree, the hosting
  provider). Please report these to the vendor directly
- Denial-of-service or load testing, and spam sent through the contact form
- Automated scanner output with no demonstrated impact
- Social engineering or physical attacks
- Information that is public by design, such as my contact details, social
  links and the form endpoint URL

## Responsible Disclosure

Please give me a reasonable amount of time to fix an issue before sharing it
publicly. Research carried out in good faith under this policy, without
accessing other people's data, disrupting the service or breaking the law, is
welcome, and I will not pursue action against you for it.

## Security Practices

- No secrets, API keys or passwords are stored in this repository
- Dependencies are reviewed and updated regularly (`npm audit`)
- Contact form input is validated in the browser, and submissions are handled
  by the form service
