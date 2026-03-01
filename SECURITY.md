# Security Policy

## Supported Versions

We release security updates for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of Civilian Law of Knowledge seriously. If you discover a security vulnerability, please follow these steps:

### 1. Do Not Publicly Disclose

**Please do not** create a public GitHub issue for security vulnerabilities. Public disclosure could put users at risk.

### 2. Report Privately

Send a detailed report to: **security@civilianlaw.org**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if you have one)
- Your contact information

### 3. Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Varies by severity (critical issues within 7-14 days)

### 4. What to Expect

1. **Acknowledgment**: We'll confirm receipt of your report
2. **Investigation**: We'll investigate and validate the issue
3. **Fix Development**: We'll develop and test a fix
4. **Disclosure**: We'll release a fix and security advisory
5. **Recognition**: We'll credit you (if desired) in our security advisory

## Security Best Practices

### For Users

- Keep the app updated to the latest version
- Use strong passwords for any accounts
- Be cautious with external links
- Verify information with official sources
- Report suspicious behavior

### For Contributors

- Follow secure coding practices
- Never commit secrets or credentials
- Use parameterized queries for database operations
- Validate and sanitize all user inputs
- Keep dependencies up to date
- Run security scans before submitting PRs

## Security Measures

This application implements several security measures:

### Data Protection

- **Encrypted Storage**: Case data is encrypted locally
- **No Sensitive Data Collection**: We minimize data collection
- **Secure Communications**: HTTPS for all external communications

### Application Security

- **Content Security Policy**: Prevents XSS attacks
- **Input Validation**: All user inputs are validated
- **Dependency Scanning**: Regular security audits of dependencies
- **Code Analysis**: CodeQL security scanning
- **No Hardcoded Secrets**: All secrets managed via environment variables

### Privacy Protection

- **Minimal Data Collection**: We only collect necessary information
- **Local Storage**: Sensitive data stays on your device
- **No Third-Party Tracking**: We don't share data with third parties
- **Transparent Privacy Policy**: Clear explanation of data practices

## Common Vulnerabilities We Protect Against

- **Cross-Site Scripting (XSS)**: Content Security Policy and input sanitization
- **SQL Injection**: Parameterized queries via Drizzle ORM
- **Cross-Site Request Forgery (CSRF)**: Token-based protection
- **Insecure Dependencies**: Regular dependency updates and scanning
- **Sensitive Data Exposure**: Encryption and minimal data collection
- **Broken Authentication**: Secure session management
- **Broken Access Control**: Proper authorization checks

## Security Updates

We regularly:

- Update dependencies to patch known vulnerabilities
- Run security scans with CodeQL
- Review and update security practices
- Monitor security advisories for our dependencies

## Disclosure Policy

When we release a security fix:

1. **Patch First**: We release the fix before detailed disclosure
2. **Security Advisory**: We publish a security advisory on GitHub
3. **Release Notes**: Security fixes are noted in release notes
4. **User Notification**: Critical vulnerabilities are announced to users
5. **Credit**: We credit security researchers (with permission)

## Known Limitations

### Not a Law Firm

- This app provides **educational information only**
- It does **not provide legal advice**
- It does **not create attorney-client relationships**
- Users should **always consult qualified attorneys**

### Third-Party Content

- We link to many external resources
- We cannot guarantee security of external sites
- We cannot verify accuracy of external information
- Users should exercise caution with external links

### Data Accuracy

- Information may not be current or complete
- Laws vary by jurisdiction and change frequently
- Users should verify all information with official sources

## Legal Disclaimer

This app is provided "as is" without warranties of any kind. See our [Terms of Service](./app/terms-of-service.tsx) for full legal disclaimers.

## Contact

- **Security Issues**: security@civilianlaw.org
- **General Support**: support@civilianlaw.org
- **GitHub Issues**: For non-security bugs and features only

## Acknowledgments

We appreciate the security research community and thank all researchers who responsibly disclose vulnerabilities to us.

---

Last Updated: February 17, 2026
