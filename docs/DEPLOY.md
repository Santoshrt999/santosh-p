# Deploy the portfolio live, on a free domain

The site is static (HTML, CSS, JS, fonts, images; no server, no build on the host), so it can be hosted free on **GitHub Pages** straight from this repo. All asset paths are relative, so it works both under a sub-path and at a domain root.

Work through the steps in order. Each step ends with a check.

---

## Step 1 · Before going live (5 minutes)

- [ ] **Resume PDF:** removed from the page for now. To bring it back, add a public-safe PDF at `assets/resume/Santosh_Goteti_Resume.pdf` and a `resume` entry to `links` in `content.js`.
- [ ] **Email on a public page** attracts some spam. Fine to keep; just be aware.
- [ ] Rebuild and look at it locally: `./start.sh`
- [ ] Commit and push.

**Check:** `grep -c "TODO(" index.html` prints `0`.

---

## Step 2 · Turn on GitHub Pages (free, ~2 minutes)

1. Open https://github.com/Santoshrt999/santosh-p → **Settings** → **Pages**.
2. **Source:** *Deploy from a branch*.
3. **Branch:** `main`, folder **`/ (root)`** → **Save**.
4. Wait 1–3 minutes. The page shows *"Your site is live at …"*.

Your site: **https://santoshrt999.github.io/santosh-p/**

The repo must be **public** for free Pages.

**Check (open the URL):**
- [ ] Headline, green FIX/Java field and fonts load (no fallback serif).
- [ ] Sun/moon toggle switches themes.
- [ ] Scrolling past *03 Threading* on a laptop: *04 Recovery* rises over it and its picture plays.
- [ ] On your phone: everything stacks; no sideways scroll.
- [ ] Contact links open the right places.

---

## Step 2b · Case-insensitive redirect (already set up)

GitHub Pages paths are **case-sensitive**: `/santosh-p/` works, but `/SANTOSH-P` would 404. To catch capitalised links (from a printed resume, say), a second repo redirects them:

- **Repo:** https://github.com/Santoshrt999/Santoshrt999.github.io (public; a local copy lives at `~/Santoshrt999.github.io`).
- **Contents:** only `404.html` and `.nojekyll`. GitHub serves that `404.html` for any unmatched path on `santoshrt999.github.io`, and its script sends the visitor to the lowercase path (keeping any `?query` and `#hash`). A path that is already lowercase shows a "not found" note linking to the portfolio.
- **Keep this repo.** Deleting it, renaming it, or making it private brings the 404 back for capitalised URLs.

**Check:** opening `HTTPS://SANTOSHRT999.GITHUB.IO/SANTOSH-P` lands on `https://santoshrt999.github.io/santosh-p/`.

---

## Step 3 · Pick a free domain

There is no truly free `.com`. These are the real free options, best first:

| Option | Address | Cost | Effort | Notes |
|---|---|---|---|---|
| **A. GitHub user site** | `santoshrt999.github.io` | Free | 5 min | Clean root URL, no sub-path. Uses your username. That repo currently holds the redirect (Step 2b). |
| **B. is-a.dev subdomain** | e.g. `santosh.is-a.dev` or `santoshgoteti.is-a.dev` | Free | 15 min + review wait | Looks like a personal domain. Reviewed by volunteers. |
| C. Cloudflare Pages | `santosh-goteti.pages.dev` | Free | 10 min | Another host; only worth it if you want Cloudflare. |
| D. Your own `.dev` / `.com` | `santoshgoteti.dev` | about $10–15 per year (not free) | 15 min | The most professional; renewal each year. |

Freenom (the old free `.tk` / `.ml` domains) no longer offers free registrations; avoid lookalike "free domain" sites.

**Recommendation:** do **A now** (instant), then **B** for a nicer name. A domain you buy later (D) can be added the same way as B.

---

## Step 4A · `santoshrt999.github.io` (instant)

GitHub serves a repo named exactly `<username>.github.io` at the domain root. That name is already taken by the redirect repo from Step 2b, so you can't simply rename this repo to it.

1. Decide what happens to the redirect. Moving the portfolio to the root means `/santosh-p/` would stop working, so the redirect repo would need to forward `/santosh-p/` to `/` instead of lowercasing paths.
2. Delete or rename the redirect repo `Santoshrt999.github.io` (keep its `404.html` if you still want case-insensitive paths).
3. In this repo: **Settings** → **General** → **Repository name** → rename `santosh-p` to **`Santoshrt999.github.io`** → **Rename**, then update your local remote:
   ```bash
   git remote set-url origin https://github.com/Santoshrt999/Santoshrt999.github.io.git
   ```
4. **Settings → Pages**: confirm source is still `main` / root.

**Check:** https://santoshrt999.github.io/ loads the site. (Old `/santosh-p/` links stop working unless you add a redirect: GitHub redirects the repo, not the Pages URL.)

---

## Step 4B · `yourname.is-a.dev` (free, reviewed)

is-a.dev gives developers a free subdomain via a pull request.

> **Write this request yourself.** is-a.dev states that requests generated with AI get rejected or delayed, so follow their docs directly rather than pasting anything generated.

1. Read the docs: https://docs.is-a.dev and the terms: https://is-a.dev/terms
2. Check your name is free: look in https://github.com/is-a-dev/register/tree/main/domains for `santosh.json` (or your chosen name).
3. Fork https://github.com/is-a-dev/register and add your domain file as the docs describe, pointing it at GitHub Pages with a **CNAME record to `santoshrt999.github.io`**.
4. Open the pull request and **watch it**: reviewers often ask for small changes, and unanswered requests are closed.
5. After it is merged (DNS goes live within minutes), go to your repo **Settings → Pages → Custom domain**, enter e.g. `santosh.is-a.dev`, **Save**.
   - GitHub adds a `CNAME` file to the repo. Run `git pull` locally so you keep it.
6. Wait for the DNS check to pass, then tick **Enforce HTTPS** (the certificate can take up to an hour).

**Check:** `https://santosh.is-a.dev` loads with a padlock, and `http://` redirects to `https://`.

---

## Step 4D · A domain you buy later (reference)

Buy it at a registrar (Cloudflare Registrar sells at cost). In its DNS:

- For the root `santoshgoteti.dev`, add four **A** records to GitHub Pages:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- For `www`, add a **CNAME** to `santoshrt999.github.io`.

Then set it under **Settings → Pages → Custom domain** and **Enforce HTTPS**, as in 4B step 5–6. GitHub's current list of addresses lives in its docs ("Managing a custom domain for your GitHub Pages site"); check there in case it changes.

---

## Step 5 · After it's live

- [ ] Put the URL on **LinkedIn** (Contact info → Website, and the Featured section), on your **GitHub profile** (Edit profile → Website), on **dev.to**, and on your resume.
- [ ] Run **Lighthouse** in Chrome DevTools on the live URL (target: Performance and Accessibility ≥ 95).
- [ ] Share the link with one person on a phone and one on a laptop; watch them scroll.

## Updating the site later

1. Edit copy in `assets/js/content.js` (all text lives there).
2. `./start.sh` to rebuild `index.html` and preview.
3. Commit and push to `main`. GitHub Pages redeploys in 1–2 minutes.

---

## Still on the build list (not blockers for going live)

- Rise-and-hold motion for the remaining sheets (only *04 Recovery* has it today).
- The chapter rail (right edge on laptops, progress bar on phones).
- Automated tests (Playwright + axe) and the README / CHANGELOG.
