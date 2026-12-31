# Reporting a security issue

Please report security issues with the current website or the `main` branch privately.

1. Use **Report a vulnerability** under the repository’s [Security tab](https://github.com/GDGoC-HBTU/gdgoc/security)
   if available. Otherwise, send the [chapter](https://www.instagram.com/gdg.hbtu/)
   a private message requesting a secure contact before sharing technical details.
2. Include the affected page or component, expected behavior, observed impact
   and a minimal example using test data. Redact credentials and personal details.
3. Avoid public issues or pull requests that expose an unresolved vulnerability.
   Do not access others’ records, disrupt the service or modify production data.

## Maintainer checklist

Confirm the issue in an isolated environment. If credentials were exposed,
revoke or rotate them promptly and review affected services. Store secrets
in Cloudflare’s secret settings and keep local values out of Git. Check the
fix before deployment and coordinate disclosure with the reporter.
