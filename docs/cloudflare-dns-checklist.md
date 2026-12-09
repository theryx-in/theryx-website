# Theryx — Cloudflare move: DNS safety checklist

Prepared 2026-12-09, before Vinoth changes nameservers at GoDaddy.
Nothing here changes any DNS. This is a check list to use when Cloudflare scans theryx.in.

## The one rule

**Do not change the nameservers at GoDaddy until Cloudflare shows all 14 GoDaddy records, including every email record below.**

If Cloudflare's scan shows fewer than 14, or any email record is missing, stop. Do not approve the import. Screenshot the GoDaddy DNS list first, then compare line by line.

## Email records — must copy exactly, do not change these

These were verified from GoDaddy on 2026-12-08. Check each value against GoDaddy live before approving — do not trust the scan alone.

- **MX, priority 0:** smtp.secureserver.net
- **MX, priority 10:** mailstore1.secureserver.net
- **SPF (TXT, @):** v=spf1 include:secureserver.net -all
- **DKIM (CNAME):** secureserver1._domainkey — check its target in GoDaddy
- **DKIM (CNAME):** secureserver2._domainkey — check its target in GoDaddy
- **DMARC (TXT, _dmarc):** p=quarantine — check the full value in GoDaddy
- **SRV:** _autodiscover._tcp, port 443 — check target and values in GoDaddy
- **CNAME, email:** email → email.secureserver.net

If any of these is missing or different in Cloudflare, enquire@theryx.in can stop receiving mail. That is the risk in this move.

## Website records — these will change, that is expected

- **A, @:** currently 75.2.60.5 (Netlify). This will be replaced by Cloudflare Pages — do not keep the old Netlify IP.
- **CNAME, www:** currently theryx-website.netlify.app. This will be replaced by Cloudflare Pages.

Everything else stays as it is.

## Steps, in order

1. Create the free Cloudflare account with enquire@theryx.in, confirm the email.
2. Add theryx.in in Cloudflare. Let it scan GoDaddy DNS.
3. Count the records. It should be 14. Check the 8 email records above one by one.
4. Connect the theryx-website GitHub repo to Cloudflare Pages, so pushes to main still auto-deploy.
5. Only then, change the nameservers at GoDaddy to the ones Cloudflare gives you.
6. Wait for DNS to spread, then check: theryx.in loads, www.theryx.in redirects to it, and send a test email to enquire@theryx.in and reply from it.
7. Only after all of that works, disconnect the domain from Netlify.

## After the move

The contact form still sends nowhere today, so the move does not break it — but wiring it will need a different endpoint than Netlify Forms once we are on Cloudflare. That is the next item after the move, not part of it.
