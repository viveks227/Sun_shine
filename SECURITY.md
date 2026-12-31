# Security Policy

## Supported Scope

Security updates apply to the latest code on the `main` branch of **Sun_shine** (`https://github.com/viveks227/Sun_shine`).

| Branch / Version | Supported |
| ---------------- | --------- |
| `main` (latest)  | Yes       |
| Older commits    | No        |

## Security Practices

- This project is currently a static front-end site (HTML, CSS, JavaScript). No credentials, API keys, or user passwords should be committed to this repository.
- External resources are served over HTTPS, and security headers are configured via `Front-end/vercel.json` for Vercel deployments.
- Before adding real authentication, payments, or form submission backends, use a trusted server-side provider with HTTPS, password hashing, CSRF protection, and rate limiting.

## Reporting a Vulnerability

If you discover a security issue in this project, please **do not** open a public issue with exploit details. Instead:

1. Report it privately via **GitHub Security Advisories** on the repository (`Security` tab -> `Report a vulnerability`), or contact the repository owner (`viveks227`) on GitHub.
2. Include the affected file/URL, a brief description of the issue, and steps to reproduce it.
3. You can expect an initial response as soon as the report is reviewed, and a fix or status update once verified.
