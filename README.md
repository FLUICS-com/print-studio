# FLUICS PRINT Studio

**Live app:** https://link.fluics.com/printstudio

Print labels on FLUICS online label printers from your browser: one label, a batch with counters and dates, label bundles, or one label per row pasted from Excel or uploaded as .xlsx/.csv. PRINT Studio is a single HTML file with no build step and no server-side code.

## Use it

1. Download `index.html` (or the release of your choice under Releases/Tags).
2. Open it in a current browser, or upload it to any static web server to use it on phones and tablets.
3. Click the gear icon, Connect printer, and enter your FLUICS Cloud Print Access Key. Request a key at connect@fluics.com.

Optional: import `examples/print-studio-config-example.json` (gear icon, General, Configuration file) for example templates and bundles.

Everything you configure (Cloud Print Access Key, templates, bundles, audit log) is stored only in this browser on this device. **Export** saves the setup to share with others, without the key, the audit log, entered values and notes. **Private backup** contains all of them: keep it private.

On studio.fluics.com, PRINT Studio asks once whether FLUICS may count print jobs with Google Analytics (USB, network, cloud or 3D simulator; print mode; app version). Without a Yes nothing is sent, and a downloaded copy never counts. Google Analytics runs in a sandboxed frame, [usage.html](usage.html), that cannot reach labels, settings or the key.

The Cloud Print Access Key is only sent to print-api.fluics.com. If you open the downloaded file directly, other HTML files on your computer can read the browser storage in Chrome and Edge; with a key, use a web server or https://studio.fluics.com/print/index.html.

## Supported browsers

Current versions of Chrome, Edge, Firefox and Safari, on computers, phones and tablets. These features need Chrome or Edge:

- printing to a network printer (tested with the FLUICS FP230 on Mac, Windows and Android; other ZPL printers may work too). Safari on a Mac can print to one by its IP address, but not search for it.
- USB printing (Mac, Linux, ChromeOS, Android with a USB-OTG cable)
- the team folder for sharing designs

## Documentation

- User manual: [docs/manual.md](docs/manual.md) ([PDF](docs/manual.pdf)), also built into the app (book icon).
- FLUICS PRINT API documentation (Swagger): https://printers.fluics.com/fluics/printapi-docs/prod/

## Third-party services and libraries

Built into the file: Tailwind CSS 3.4.17 (MIT; `python3 tools/build_css.py` generates the CSS, with its license notice, from `tools/tailwind/tailwind.config.js`). Loaded at runtime from CDNs under their own licenses, each pinned by an integrity hash: ZXing 0.19.1 (Apache-2.0, from jsDelivr), SheetJS 0.20.3 (Apache-2.0, from cdn.sheetjs.com), and only when used bwip-js 4.11.4 (MIT, barcodes in the label drawing, from jsDelivr). The interface font Hind and the free fonts of the designer come from Bunny Fonts (fonts.bunny.net) under the SIL Open Font License; its addresses have no version, so they are not pinned. Inter and Fira Mono (SIL Open Font License) are built into the file. Labels are drawn and PDFs made in the browser.

Label symbols in the designer: the ISO 7000 graphics 0624, 0626, 0632, 0659, 1051, 1641, 2492, 2493, 2497, 2498, 2607 and 3082, the ISO 15223-1 graphics 5.5.1, 5.7.7 and 5.7.10, and the PAO open jar are public domain vector drawings from Wikimedia Commons (for example [ISO 7000 - Ref-No 2607](https://commons.wikimedia.org/wiki/File:ISO_7000_-_Ref-No_2607.svg), [PAO-Symbol](https://commons.wikimedia.org/wiki/File:PAO-Symbol.svg); the other files follow the same naming), embedded with corner marks removed and cropped. The other symbols are own drawings.

The Slack and Microsoft Teams logos on the share buttons come from Wikimedia Commons ([Slack](https://commons.wikimedia.org/wiki/File:Slack_Technologies_Logo.svg), [Teams](https://commons.wikimedia.org/wiki/File:Microsoft_Office_Teams_(2025%E2%80%93present).svg)); they are trademarks of Slack Technologies and Microsoft, used only to name the apps.

## Building the manual PDF

`python3 tools/build_manual_pdf.py docs/manual.md` (needs the `markdown` package, Google Chrome and the FLUICS brand assets, see the script header).

## Support

FLUICS GmbH, Fürstenstr. 15, 80333 München, Germany. support@fluics.com, https://fluics.com

## Trademarks

FLUICS® is a trademark of FLUICS GmbH. The MIT license covers the code only and grants no right to use this name or the FLUICS logo, except as reasonably needed to describe where the software comes from. If you publish a modified version, give it a different name and remove the FLUICS logo.

## Security and conduct

- Report security issues privately, see [SECURITY.md](SECURITY.md).
- This project follows a [code of conduct](CODE_OF_CONDUCT.md).

## License

MIT, see [LICENSE](LICENSE). The software is provided as is, without warranty. Always make a test print and check the content of every printed label before you use it. You are responsible for the content of your labels; to the extent permitted by law, FLUICS GmbH accepts no liability for incorrect, incomplete or unreadable label content or for any damage resulting from it.
