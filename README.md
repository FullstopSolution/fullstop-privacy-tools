# Privacy tools for URL cleanup and password generation

[![fullstop-privacy-tools checks](https://github.com/FullstopSolution/fullstop-privacy-tools/actions/workflows/checks.yml/badge.svg)](https://github.com/FullstopSolution/fullstop-privacy-tools/actions/workflows/checks.yml)


Remove campaign parameters from a URL or generate a password in your browser.

[Try the online password generator](https://www.fullstopsolution.in/tools/password-generator) · [Mobile screenshot](mobile.png) · [Product guides](https://github.com/FullstopSolution/fullstop-documentation)

![A cleaned URL with the campaign parameter removed](preview.png)

## Quick start offline

Download and extract the project. Open `index.html` in a current browser. No installation or external scripts. If local file restrictions block scripts, run `python3 -m http.server 8080 --bind 127.0.0.1` in the extracted folder and open the loopback site on port 8080.

Paste `https://example.org/?utm_source=news&item=4` and select **Clean link** to retain only `item=4`. Or select **Generate password** for 24 random characters. Store the result in a password manager.

## FAQ

**Does cleaning remove all tracking?** No. Only utm_* parameters, fbclid, gclid and msclkid are removed. Re-encoding may invalidate signed links. Passwords appear on screen.

## Checks and support

Run `node test.cjs` with Node 22 or later. [Contact support](https://www.fullstopsolution.in/contact) · [contact@fullstopsolution.in](mailto:contact@fullstopsolution.in) · [Report a security issue](SECURITY.md) · [Contribute](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

[License](LICENSE) · MIT for original code.  Brand marks and product imagery remain reserved.

[Fullstop Solution](https://www.fullstopsolution.in) · [Browser tools](https://www.fullstopsolution.in/tools)

## Related projects

[SHA-256 calculator](https://github.com/FullstopSolution/fullstop-sha256-calculator) · [QR generator](https://github.com/FullstopSolution/fullstop-qr-generator) · [Fullstop Solution](https://github.com/FullstopSolution)
