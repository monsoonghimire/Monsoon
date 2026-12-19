# Security and privacy checklist

## Publishing certificates

Treat this repository, its branches, history and screenshots as public. Keep future originals outside Git. Inspect the document for identifiers, signatures, QR codes and metadata. Get permission for the exact display copy. Stamp **PORTFOLIO COPY — monsoonghimire.com.np** diagonally in an empty area. Preserve the dimensions and color profile. Encode as lossless WebP and verify that decoded pixels outside the mask did not change.

Use a new filename ending in `-portfolio.webp` for each revision. The build checks the naming convention, not the visible watermark. Update js/data.js, rebuild, check and regenerate any full-page previews. Check thumbnails, enlarged views, keyboard support and no-script links. Anyone can save or screenshot an image they can see.

The two existing originals remain public in Git. The Jekyll exclusions in _config.yml target the Pages build only. A plain local HTTP server ignores them. Before release verify that Jekyll is enabled and that no public page points at an excluded path. After a separately approved deployment, verify both old URLs return 404 at the origin and edge and both stamped images return 200. Check previously cached preview URLs too. A successful page build alone does not prove exclusion. Do not assume a preview provider uses Jekyll.

## Browser policy

The generator emits a no-referrer policy and a CSP early in every page. It allows only same-origin scripts, connections, styles and fonts. Images also allow data URLs for the existing portrait mask. The custom error page needs a same-origin base. Forms, plugins, frames and unlisted resource types are blocked by default. An HTML meta policy cannot stop other sites framing the page or set arbitrary HTTP headers.

Test the effective response in browser developer tools. Check the Console, network destinations, loaded fonts, portrait mask, section motion, menu, direct image links, enlarged certificates, and Cloudflare email decoding. Never add unsafe-inline or unsafe-eval to fix a policy failure. Identify and review the offending resource first.

## Optional Cloudflare settings for the owner

These are manual changes, not applied by the repository. Record current settings first. In Cloudflare select the zone, then **Rules → Transform Rules → Modify Response Header** (or **Rules → Overview → Create rule → Response Header Transform Rule**). Use a custom filter expression `http.host eq "monsoonghimire.com.np"`. Choose **Set static** for each header below. Test on the homepage, projects, a missing page, CSS, JS and media.

| Name | Value |
| --- | --- |
| X-Frame-Options | DENY |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | no-referrer |
| Permissions-Policy | camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=() |
| Content-Security-Policy | frame-ancestors 'none' |

The last header complements the page policy. If an HTTP CSP already exists, merge frame-ancestors into that policy without discarding other directives. Confirm that a cross-origin test iframe is blocked and that other functionality still passes. Disable the new rule if it causes regressions.

After confirming valid public HTTPS on all relevant hostnames, use **SSL/TLS → Edge Certificates → Always Use HTTPS**. This setting is zone-wide. For only the portfolio use **Rules → Redirect Rules → Single Redirect** with filter `(http.host eq "monsoonghimire.com.np" and not ssl)`, dynamic destination `concat("https://monsoonghimire.com.np", http.request.uri.path)`, status 301, preserve query string. Verify a deep HTTP link redirects once to HTTPS. Consider HSTS only after reliable HTTPS and redirect testing. Start with the shortest appropriate lifetime, without subdomains or preload. Browsers remember HSTS even after disabling it.

Check **DNS → Settings → DNSSEC**. Confirm your .np registrar supports parent DS publication before enabling. Publish the exact DS values from Cloudflare through the registrar and verify the parent DS and validating resolver results. A mismatched DS can interrupt access. Do not change nameservers or SSL mode for these steps.

## Account protection

Use distinct passwords stored in a password manager. Under GitHub **Settings → Password and authentication** and Cloudflare **My Profile → Authentication**, enable MFA with two security keys or passkeys where supported, plus a tested recovery method. Store recovery codes offline and separately from the devices. Protect the sign-in email and registrar similarly. Review account sessions, collaborators, installed apps, SSH keys, deploy keys, tokens and audit logs. Revoke unused access. Prefer narrowly scoped expiring tokens over global keys.

In repository **Settings → Rules → Rulesets**, protect main against deletion and force pushes and require pull requests. Configure checks before requiring them and avoid a reviewer rule that locks out a sole maintainer. Enable GitHub secret scanning and push protection where available. If a credential ever leaks, revoke and rotate it before considering history cleanup.
