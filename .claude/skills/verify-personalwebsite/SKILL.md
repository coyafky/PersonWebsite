---
name: verify-personalwebsite
description: Verify Shirone navigation, reading, Pagefind, gallery and independent sections in local Chrome.
---

# Shirone browser verification

Build with pnpm build first. Read features/README.md and the matching journey. Use Python Playwright and Chrome. Never reuse a listener outside the recorded process group.

```sh
python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch
python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive all --run-id <fresh-id>
python3 .claude/skills/verify-personalwebsite/scripts/verify.py cleanup
```

Always cleanup, including on failure. VERIFY_PORT defaults to 4317. VERIFY_BROWSER selects Chrome. Inspect report.json, console errors, screenshots and text summaries under 02_Evidence/screenshots/<fresh-id>/. Keep them local and record the command, result and run ID in 00_Cockpit/LOG.md. A missing precondition is a failure.
