# The Dead Man Rang Twice

A cooperative online mystery for three people in three places, talking on a call. Each player sits at a different desk in a snowbound grand hotel and sees different papers.

This repository now holds the **prologue**, *The Altenfels Star* (about 30 to 45 minutes), and a **practice room** to test the connection. The full case comes later.

The plan for the full case is in [`docs/case-plan.html`](docs/case-plan.html). It gives nothing away.

**Do not open `SPOILERS/` if you want to play.** It holds all solutions, and now the whole plot of the main case as well.

## Put it online

### 1. Switch on GitHub Pages

1. In this repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the branch **main** and the folder **/ (root)**, then **Save**.

After a minute or two the game is at `https://YOUR-NAME.github.io/REPOSITORY-NAME/`. You can already look around alone, or play in three windows on one computer.

If you want to rename the repository, do it before you share the address. The old game address stops working after a rename.

### 2. Connect the three players (Firebase, free Spark plan)

1. Go to <https://console.firebase.google.com> and create a project. You do not need Google Analytics.
2. Open **Databases & Storage**, then **Realtime Database**, and click **Create database**. Pick the location nearest to you and start in **locked mode**.
3. Open the **Rules** tab, replace everything with the content of [`database.rules.json`](database.rules.json), and click **Publish**.
4. Back on the project overview, click the **Web** icon, give the app any name, and click **Register app**. You do not need Firebase Hosting.
5. Firebase shows a block called `firebaseConfig`. Copy the part in curly brackets into [`game/config.js`](game/config.js) in place of `null`. It must contain a `databaseURL`. If it does not, copy that address from the Realtime Database page and add it.

It then looks like this:

```js
globalThis.FIREBASE_CONFIG = {
  apiKey: "...",
  projectId: "...",
  databaseURL: "https://...",
  appId: "..."
};
```

This key only names your project and is meant to be public. The rules do the protecting: a room can only be opened by someone who has its random 24-character code.

## Play

1. Start your call. Use laptops or tablets, with sound.
2. One of you opens the game, chooses **Open an online room**, and sends the link to the other two.
3. Everyone picks a desk. If someone drops out, they open the same link and take the same desk again. Nothing is lost.
4. Try the practice room first.

At the end, **Copy the report** gives you the times, tries, hints and answers. That is what we need to tune the real case.

## For the person who builds it

| Path | What it is |
|---|---|
| `index.html`, `game/` | The game. Plain files, no build step. |
| `game/content.js` | All papers, without answers |
| `game/sync.js` | Live connection: local or Firebase |
| `database.rules.json` | Security rules for the database |
| `docs/` | The proposal and the research |
| `SPOILERS/` | Solutions, the puzzle checker and the three-player test |

```bash
node SPOILERS/check.mjs
```

```bash
node SPOILERS/play.mjs local
```

The game uses the Firebase JavaScript SDK 13.5.1 (Apache License 2.0), stored in `game/vendor/`.
