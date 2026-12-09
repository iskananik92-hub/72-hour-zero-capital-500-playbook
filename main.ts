import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK = `THE 72-HOUR ZERO-CAPITAL $500 PLAYBOOK
$0 upfront. Service: same-day one-page booking pages for local plumbers, electricians and cleaners whose Google Business Profile has no booking link.
HOURS 0-8 (Day 1): On Google Maps (free), list 80 such businesses. Send each this exact message: "Hi [name], I noticed [business] has no online booking — customers who can't book go elsewhere. I build a one-page booking page in one day for $130, paid by card only when it's live. Want me to build yours today? — [your name]"
About 10% reply (8); half buy: 4 clients.
HOURS 8-24: Build each page in about 2 hours with your AI assistant (free tier) on Netlify free hosting: name, services, prices, booking form.
HOURS 24-72 (Days 2-3): Deliver each page live, then send a Stripe payment link and get paid on delivery.
MATH: 4 x $130 = $520. Card fees about 3% = $16. You keep $504 by hour 72.
FIRST ACTION TODAY: list 20 local plumbers with no booking link and send the first message.`;

const len = [...PLAYBOOK].length;
if (len < 1 || len > 1000) {
  throw new Error(`Playbook is ${len} characters; gate requires 1-1000.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAYBOOK, "utf8");
console.log(`Wrote entry.txt (${len} characters) to ${outDir}`);
