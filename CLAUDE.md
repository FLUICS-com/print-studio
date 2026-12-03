# PRINT Studio, conventions

- Everything is in `PRINTStudio.html` (markup, style, script). Read the header comment of the `<script>` block first: module order, state shape, migration rules.
- Never remove a `loadState()` migration step: customers import configs exported from old versions.
- Default label templates (reset, fresh install, example config) come from an export: `python3 tools/set_default_templates.py <export.json>` (takes only the templates). Users' saved templates are never replaced on upgrade.
- Tailwind is built into the file, not loaded from a CDN: after adding or changing Tailwind classes, run `python3 tools/build_css.py` (needs Node; pinned Tailwind 3.4.17, config in `tools/tailwind/tailwind.config.js`). It rewrites the `<style id="tailwind-css">` block at the end of `<head>`; never edit that block by hand. A class used only in new code has no style until the CSS is rebuilt.
- Release: run `python3 tools/build_css.py`, bump `APP_VERSION`, add a changelog line in the header comment, add the version's short notes to `WHATS_NEW` (shown once to existing users after the update), update `docs/manual.md`, re-inject the manual into `#help-content` (`python3 tools/inject_help.py`), rebuild `docs/manual.pdf`, then tag `vX.Y`.
- Never commit an API key, printer names or audit logs. `examples/` configs have an empty `apiKey`.
- UI and docs text: no em dashes or en dashes.
- Questions and messages use the app dialog (`askConfirm`, `askText`, `showMessage`; all async), never the browser's `confirm`, `alert` or `prompt`. Tests replace `w.askConfirm` / `w.askText`.
- Generated markup never gets inline handlers with interpolated values: use `${uiOn('click', 'fn', args…)}` and add `fn` to `UI_HANDLERS`. Config import rejects ids outside `CONFIG_ID_RE`. Regression test: serve the repo root on a spare port (`python3 -m http.server 8770`) and open `/tests/injection-test.html`; it must say "All … checks passed".
- Tests: `node tests/zpl.test.js` (ZPL substitution, copy limits) and, served on a spare port, `tests/injection-test.html`, `tests/print-result-test.html` (mocked print API) and `tests/features-test.html` (print range, inline template editor, paste column memory). All must pass before a release. The print API limits (^PQ ≤ 10 per label, ≤ 100 copies per request, unique label ids) come from fluics-printingapi `src/print_api_neo.py`; only `labels[].status === 'OK'` means printed.
- Labelary only with consent (`labelaryOn()`); exports: `exportState('share')` has no API key or audit log, `exportState('backup')` has both.
