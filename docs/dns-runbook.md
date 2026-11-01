# DNS Runbook — restoring l1br3.com

`l1br3.com` currently resolves nowhere: the apex has no A/AAAA records and
`www` is NXDOMAIN (verified 2026-11-01, see
`docs/research/landing-page-improvements.md` §1). The site deploys to Vercel,
but without DNS records nobody can reach it. This runbook restores
reachability in the Vercel dashboard first, then applies the records it
displays at the registrar (Porkbun).

**Time needed:** ~15 minutes of clicking, up to a few hours of DNS propagation.

**Prerequisites:** login access to the [Vercel dashboard](https://vercel.com/dashboard)
and to Porkbun (the domain's registrar). No CLI or credentials needed — and
none should ever be stored in this repo.

## Path A (preferred): dashboard-first

### 1. Add the domain in Vercel

1. Open the [Vercel dashboard](https://vercel.com/dashboard) and select the
   libre-website project (the one linked to this repo).
2. Go to **Settings → Domains**, add `l1br3.com`, and confirm.
3. Also add `www.l1br3.com`. When Vercel offers a choice, pick the option
   that redirects `www` to the apex (`l1br3.com`).
4. Vercel now shows the exact DNS records it needs. **Copy those values —
   they are authoritative at fix time.** The expected shape is:
   - one **A record at the apex** (`l1br3.com` → an IP Vercel displays), and
   - one **CNAME for `www`** → `cname.vercel-dns.com`.
   Do not reuse an IP from an old screenshot or this document: Vercel
   occasionally changes its recommended addresses, and the dashboard always
   shows the current ones.

### 2. Apply the records at Porkbun

1. Log in to [Porkbun](https://porkbun.com) → **Domain Management** →
   `l1br3.com` → **DNS Records** (detailed view).
2. Delete any stale apex records that would conflict with the new A record:
   old A/AAAA records at `l1br3.com` and any CNAME on `www`.
   **Leave everything else alone** — MX, TXT, and SPF/DMARC records belong
   to email; deleting them breaks mail.
3. Add the records Vercel displayed:
   - **A** · host `@` (apex) · value = the IP from Vercel's dashboard ·
     keep Porkbun's default TTL (600 s).
   - **CNAME** · host `www` · value = `cname.vercel-dns.com` (or whatever
     Vercel's dashboard displays for `www`).
4. Save both records.

### 3. Wait for propagation

With a 600-second TTL the records usually resolve within minutes and almost
always within a few hours. `www` may resolve later than the apex. If the
checks below fail, wait 30 minutes and try again before debugging anything.

## Path B (alternative): delegate nameservers to Vercel

Instead of copying individual records, point the whole zone at Vercel:

1. In the Vercel project's **Settings → Domains**, add `l1br3.com` and choose
   the **nameserver-delegation** option when offered. Vercel displays its
   nameserver hostnames (e.g. `ns1.vercel-dns.com`, `ns2.vercel-dns.com`) —
   copy exactly what it shows.
2. In Porkbun → `l1br3.com` → **Nameservers**, replace Porkbun's nameservers
   with the ones Vercel displayed.

**Tradeoff:** delegation makes every future DNS change happen in Vercel, so
records stay in sync with the dashboard automatically and there is nothing to
copy by hand. The cost is that the *entire* zone (not just the site records)
moves to Vercel — anything else hosted on the domain (email, subdomains for
other services) must then also be managed there. NS changes also propagate
slowest of all DNS changes (up to 24–48 h). Prefer Path A unless you plan to
manage all DNS in Vercel anyway.

## Verification

Run these after the records are applied (substitute the dig checks with
`nslookup <name>` or `getent hosts <name>` if `dig` is not installed):

```sh
# Apex must answer with the A record's IP
dig +short l1br3.com A

# www must answer with the CNAME target (the redirect target)
dig +short www.l1br3.com CNAME

# The site must answer with a 200 and the right content type
curl -sI https://l1br3.com

# www must serve or redirect to the apex (either is fine)
curl -sI https://www.l1br3.com
```

Then run the project's own gate — it asserts content and sitemap, not just
reachability, and it must exit 0:

```sh
just check-live
```

## Rollback

`npx vercel rollback` undoes a **content deployment** — it does not touch DNS.
DNS changes are undone at the registrar, not in Vercel:

- **Path A:** delete or restore the A/CNAME records in Porkbun's DNS editor
  back to their previous values. There is no single "undo" — note the old
  values before you change them in step 2 above.
- **Path B:** restore Porkbun's original nameservers in Porkbun's Nameservers
  panel. Propagation for NS changes can take 24–48 h, so this path is the
  slowest to undo.

## Post-fix checklist

- [ ] `curl -sI https://l1br3.com` returns 200
- [ ] `curl -fsS https://l1br3.com/sitemap.xml` and
      `curl -fsS https://l1br3.com/robots.txt` both return 200
- [ ] `just check-live` exits 0 (it is also wired into `just deploy`, so
      every future production deploy re-checks this automatically)
- [ ] Submit `https://l1br3.com/sitemap.xml` in
      [Google Search Console](https://search.google.com/search-console) to
      start crawl monitoring (one-time, see the README's deploy section)
