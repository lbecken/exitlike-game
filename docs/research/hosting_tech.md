# Hosting and real-time technology for a 3-player online exit game

All pages were read on 2026-12-24. "Computed" marks my own numbers. Nothing was deployed; this is a documentation review.

Ranking basis, as updated by the owner: the repo may become public, and visible solutions are acceptable. Simplicity for a non-expert and reliability for 3 friends count most.

## 1. Is going public needed, and what does GitHub Pages offer?

### Takeaway
Going public is **not needed**. It is only required to use GitHub Pages for free. Pages is a full candidate for serving the game, but it is static, so it always needs a second service for live sync.

### Cited Findings
- On GitHub Free "the repository must be public" for Pages — [Creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Pro adds Pages for private repos — [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)
- The site is public either way — [Creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Private publishing needs an organization on Enterprise Cloud — [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)
- Limits are far above this use: 1 GB site, 100 GB/month soft bandwidth — [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- Going public lets anyone fork the repo and see Actions history and logs. Going back to private on Free unpublishes the Pages site, and existing forks stay public — [Repository visibility](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)

### Inferences: real downsides of a public repo (not spoilers)
- **Keys.** Firebase's web key is fine to publish (section 3). An Ably private key is not, nor are server or deploy keys.
- **Open database rules.** The database address becomes easy to find, so loose rules are the main risk.
- **Copyright.** Images, fonts, music or text copied from published games or books would be openly redistributed. Use original, licensed or public-domain material.
- **Privacy.** Commit history shows names and email addresses. GitHub offers a [`noreply` address](https://docs.github.com/en/account-and-profile/reference/email-addresses-reference). Avoid family names and photos in the game files.
- The local checkout has no commits yet, so I saw no old history to clean up.

### Gaps
- GitHub Pro price: secondary sources say $4/month ([example](https://creditforstartups.com/resources/github-pro-pricing)); GitHub's [pricing page](https://github.com/pricing) does not list Pro. **Unverified.**
- One search found no 2026 change to Pages rules.

## 2. Which hosts are free, and do they need a public repo?

### Takeaway
Cloudflare Workers can host files and live sync together from a private or public repo. GitHub Pages is the simplest static host, if the repo is public.

### Cited Findings
| Host | Free facts | Repo | Fit |
|---|---|---|---|
| **Cloudflare Workers** | Static files free and unlimited ([assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)); 100,000 Worker requests/day ([limits](https://developers.cloudflare.com/workers/platform/limits/)); 3,000 build min/month ([Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)) | Either | Files **and** sync |
| **GitHub Pages** | See section 1 | Public | Files only |
| Firebase Hosting | 10 GB stored, 360 MB/day transfer ([pricing](https://firebase.google.com/pricing)) | Either | Files only; command-line setup ([GitHub integration](https://firebase.google.com/docs/hosting/github-integration)) |
| Netlify | 300 credits/month ([pricing](https://www.netlify.com/pricing/)) | Not checked | Files; private projects visible only to the owner ([visibility](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility)) |
| Vercel Hobby | WebSockets ([docs](https://vercel.com/docs/functions/websockets)), but functions stop at 300 s ([limits](https://vercel.com/docs/functions/limitations)) | Not checked | Poor for long sessions |
| Render | Sleeps after 15 min without traffic, ~1 min wake, local files lost ([free tier](https://render.com/docs/free)) | Not checked | Cold starts |
| Codespaces | 120 core-hours/month ([billing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)) | Either | Demo only; must be kept running |

- Cloudflare setup is: import the repository, then "Save and Deploy"; later pushes redeploy — [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)

### Inferences
- Access control: a long random room code in the invite link is enough.
- Cloudflare's login product (Access, free to [50 users](https://www.cloudflare.com/plans/sase-zero-trust.md)) is best skipped. Free signup asks for [payment details](https://developers.cloudflare.com/cloudflare-one/setup/), and its Worker-level mode [blocks WebSockets with a 403](https://developers.cloudflare.com/workers/configuration/cloudflare-access/).

### Gaps
- Whether a basic Cloudflare account ever asks for a card was not confirmed; the [signup page](https://developers.cloudflare.com/fundamentals/account/create-account/) mentions only email and password.

## 3. Which real-time service fits?

### Takeaway
Two options stand out, both free with no documented pausing or slow wake-up: Cloudflare Durable Objects (one small stateful server per game room) and Firebase Realtime Database.

### Cited Findings
| Option | Free limits | Reconnect and saved state | Server logic | Main drawback |
|---|---|---|---|---|
| **Durable Objects** | 100,000 requests/day, 13,000 GB-s/day, 5 GB ([pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)) | Built-in storage; client library reconnects ([PartySocket](https://github.com/cloudflare/partykit/tree/main/packages/partysocket)) | Yes, full | Custom code must restore state |
| **Firebase Realtime DB** | 100 connections, 1 GB, 10 GB/month ([pricing](https://firebase.google.com/pricing)); no card ([plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)) | Keeps working through a dropped connection, then syncs ([docs](https://firebase.google.com/docs/database/web/read-and-write)); presence and clock offset built in ([offline](https://firebase.google.com/docs/database/web/offline-capabilities)) | Only rules; Functions need paid plan | Rules must be set correctly |
| Supabase | 200 connections, 2M messages/month ([pricing](https://supabase.com/pricing)) | Database | Edge Functions | Low-activity projects pause after 7 days; resume by hand ([pausing](https://supabase.com/docs/guides/platform/free-project-pausing)) |
| Ably | 6M messages/month, 500 connections ([free](https://ably.com/docs/platform/pricing/free)) | Not checked | No | Private key must not be in browsers ([auth](https://ably.com/docs/auth/basic)), so it needs a server |
| Pusher | 200,000 messages/day, 100 connections ([pricing](https://pusher.com/channels/pricing/)) | Not checked | No | Message relay only |
| Trystero (peer-to-peer) | No server ([README](https://github.com/dmotz/trystero)) | Lives in the players' browsers | No | ~10–15% of connections need an extra relay ([docs](https://github.com/dmotz/trystero/blob/main/docs/troubleshooting.md)) |
| Liveblocks | 500 rooms/month, 10 connections per room ([pricing](https://liveblocks.io/pricing)) | Document sync | Not checked | Aimed at document editing |
| Colyseus | Cloud from $15/month, no free tier ([hosting](https://colyseus.io/cloud-managed-hosting/)) | Your code | Yes | Paid or self-hosted |

- Durable Objects occasionally restart, dropping connections; clients must reconnect and reload state — [Lifecycle](https://developers.cloudflare.com/durable-objects/concepts/durable-object-lifecycle/)
- They bill 20 incoming WebSocket messages as 1 request — [Pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- Firebase API keys are "safe to include" in code when restricted to Firebase services; protection comes from Security Rules — [API keys](https://firebase.google.com/docs/projects/api-keys)
- With open rules, anyone who guesses the project ID can "steal, modify, or delete the data" — [Insecure rules](https://firebase.google.com/docs/rules/insecure-rules)
- A Firebase database left in "test mode" is open to everyone, then denies **all** requests once its trial period ends — [Get started](https://firebase.google.com/docs/database/web/start)

### Inferences
- Computed, 4-hour session: 3 players each sending 5 messages/s make 216,000 messages, or 10,800 billed requests, and about 1,800 GB-s. Both fit easily. The page does not state that the 20:1 ratio covers the Free plan, so throttle cursor movement.
- Peer-to-peer at 10–15% per pair gives a 27–39% chance that at least one of three pairs needs a relay, if independent.

### Gaps
- No Firebase inactivity-pause policy was found; absence is not proof. Playroom Kit's price and PeerJS's failure rate were not verified.

## 4. Spoilers (nice to have)

### Takeaway
Keep plain-text answers out of browser files, file names and commit messages; a simple hash or encoded solutions file is enough here.

### Cited Findings
- Larger hunts check answers on the server, e.g. [gph-site](https://github.com/galacticpuzzlehunt/gph-site/blob/master/puzzles/views.py).

### Inferences
- Cloudflare gives server-side checks at almost no extra effort.

### Gaps
- None that affect the choice.

## 5. Browser features and voice

### Takeaway
Everything needed is standard. Use Discord, Zoom or WhatsApp for voice instead of building it in.

### Cited Findings
- Audio stays suspended until the user interacts — [Chrome](https://developer.chrome.com/blog/autoplay)
- Pointer events cover mouse, pen and touch — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
- Hidden tabs get throttled timers; pages with WebSockets are exempt — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
- BroadcastChannel links tabs in one browser, so it suits local prototypes only — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

### Inferences
- A "Join" button unlocks sound. Base timers on server time, and avoid puzzles needing split-second sync.
- Design for laptops or tablets; dense documents are hard to read on phones.

### Gaps
- Phone behaviour during a voice call was not researched. Test on the real devices.

## 6. Can a 3-player game be tested automatically?

### Takeaway
Yes, on one computer, with three scripted players.

### Cited Findings
- Playwright supports several isolated browser contexts in one test, useful for multi-user features — [Playwright](https://playwright.dev/docs/browser-contexts)
- Workers run in a [local simulator](https://developers.cloudflare.com/workers/local-development/). `@cloudflare/vitest-plugin`, successor to `vitest-pool-workers`, simulates Durable Objects offline — [Vitest](https://developers.cloudflare.com/workers/testing/vitest-integration/)

### Inferences
- The key test: three players finish the game while one closes the tab, returns and finds everything intact.
- Automation cannot judge difficulty or fun.

### Gaps
- This toolchain was not run here.

## 7. Ranked recommendation

### Takeaway
**1st: Cloudflare Workers + one Durable Object per room. Repo can stay private. Expected cost $0.**
**Fallback, a close second: public repo + GitHub Pages + Firebase Realtime Database. Expected cost $0.**

### Cited Findings
- Limits and drawbacks are cited in sections 1 to 3.

### Inferences
| Rank | Option | Owner's setup (my estimate) | Why here |
|---|---|---|---|
| 1 | Workers + Durable Object | One new account, ~3 steps: sign up, import repo, deploy | One service, one deployment, no keys or database rules to manage |
| 2 | Public repo + Pages + Firebase | Two services, ~6 steps: go public, enable Pages, create project, create database, paste rules, add config | Reconnect, presence and clock offset ready-made, so less custom sync code; but more setup and rules exposure |
| 3 | Private repo + Firebase Hosting + Firebase | As 2, but with command-line deployment | Same play experience; choose if staying private with Firebase |
| 4 | Pages + Supabase | Similar to 2 | Can pause between test and game night |
| 5 | Pages + peer-to-peer | Least setup | Connection risk; no server copy of progress |

- The gap between 1 and 2 is small. Prefer 2 if the owner wants to stay with GitHub Pages or already uses Firebase. Prefer 1 otherwise.
- With option 2, start in locked mode and allow access only through unguessable room codes. A forgotten "test mode" database could simply stop working on game night.
- For either option, run the small test game first on the real devices and home networks, and do not deploy during play.

### Gaps
- Actual setup time and play quality are untested; the test game would settle both.
