<a href="https://amiradnanptcl-hue.github.io/ATOSHI-new-app/">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/cover-mobile.jpg">
    <img src="docs/cover.jpg" width="100%" alt="ATOSHI — Mine. Earn. Play. Open the mobile web demo.">
  </picture>
</a>

<p align="center">
  <strong><a href="https://atoshi-app.vercel.app/">Vercel</a></strong> ·
  <strong><a href="https://amiradnanptcl-hue.github.io/ATOSHI-new-app/">GitHub Pages</a></strong> ·
  <a href="https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?lang=zh">繁體中文</a> ·
  <a href="#run-locally">Setup</a>
</p>

# ATOSHI

Explore the ATOSHI mobile web prototype in English or Traditional Chinese. Start a mining session, collect a daily reward, create an invitation poster, or browse the game catalog.

**Demo only.** Accounts and balances are samples. Mining, purchases, withdrawals, gifts and partnership applications are simulated. Use sample details when trying the forms.

## App tour

Select any screenshot to see it at full size.

<p align="center">
  <a href="docs/screens/home.jpg"><img src="docs/screens/home.jpg" width="32%" alt="An ATOS mining session on the mountain home screen"></a>
  <a href="docs/screens/rewards.jpg"><img src="docs/screens/rewards.jpg" width="32%" alt="Daily check-in, weekly rewards and treasure chest"></a>
  <a href="docs/screens/invite.jpg"><img src="docs/screens/invite.jpg" width="32%" alt="Invite friends by link, QR code or poster"></a>
</p>

<p align="center">
  <a href="docs/screens/wallet.jpg"><img src="docs/screens/wallet.jpg" width="32%" alt="Wallet balance and ATOS verification status"></a>
  <a href="docs/screens/life.jpg"><img src="docs/screens/life.jpg" width="32%" alt="Shopping and travel in ATOSHI Life"></a>
  <a href="docs/screens/game.jpg"><img src="docs/screens/game.jpg" width="32%" alt="Featured game, game catalog and partnership link"></a>
</p>

<details>
<summary><strong>View 9 more screens</strong> · Account, team, mining, offers, gifts and game development</summary>

<p align="center">
  <a href="docs/screens/launch.jpg"><img src="docs/screens/launch.jpg" width="32%" alt="English sign-in screen with the ATOS coin"></a>
  <a href="docs/screens/profile.jpg"><img src="docs/screens/profile.jpg" width="32%" alt="Profile and account settings"></a>
  <a href="docs/screens/team.jpg"><img src="docs/screens/team.jpg" width="32%" alt="Team members and their mining activity"></a>
</p>

<p align="center">
  <a href="docs/screens/mining.jpg"><img src="docs/screens/mining.jpg" width="32%" alt="Mining session and Force breakdown"></a>
  <a href="docs/screens/earn.jpg"><img src="docs/screens/earn.jpg" width="32%" alt="Monthly referral rewards and progress"></a>
  <a href="docs/screens/offers.jpg"><img src="docs/screens/offers.jpg" width="32%" alt="Offers Hub with available bonuses"></a>
</p>

<p align="center">
  <a href="docs/screens/poster.jpg"><img src="docs/screens/poster.jpg" width="32%" alt="A shareable invitation poster with a QR code"></a>
  <a href="docs/screens/gift.jpg"><img src="docs/screens/gift.jpg" width="32%" alt="Red Packet gift amount and package controls"></a>
  <a href="docs/screens/game-partner.jpg"><img src="docs/screens/game-partner.jpg" width="32%" alt="Game Partnership overview and video player entry"></a>
</p>

</details>

## Try a feature

| Area | Open in the demo |
| --- | --- |
| Mining | [Mining Details](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?mining) · [Team](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?team) · [Offers Hub](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?offers) |
| Rewards | [Rewards Hall](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?rewards) · [Earn Center](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?rewards=earn) |
| Invitations | [Invite Friends](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?invite) · [Choose a poster](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?invite=poster) · [Reward rules](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?invite=rules) |
| Wallet | [Balances](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?wallet) · [ATOS price history](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?wallet=price) · [Red Packet](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?gift) |
| ATOSHI Life | [Shopping](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?life) · [Flights](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?life=flights) · [Hotels](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?life=hotels) · [Car rentals](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?life=cars) |
| Gaming | [Game catalog](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?game) · [遊戲中心](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?game&lang=zh) |
| Account | [Profile](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?profile) · [Rights](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?rights) · [Healthy Exercise](https://amiradnanptcl-hue.github.io/ATOSHI-new-app/?walk) |

To see **Game Partnership**, open the game catalog and tap the banner below the featured game. The full video plays in an embedded YouTube player. A local 20-second overview is available in both languages.

## Run locally

Use Python 3 to serve the repository. The app needs no package installation, build step or API keys.

```sh
git clone https://github.com/amiradnanptcl-hue/ATOSHI-new-app.git
cd ATOSHI-new-app
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [localhost on port 3000](http://127.0.0.1:3000/) and use a phone-sized viewport. Sharing depends on browser support and may open the system share sheet.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html` | The page itself, the opening and the loader for the two files below |
| `app.js`, `app.css` | Screens, navigation, translations, demo state and styles |
| `a/`, `intro/`, `mine/` | Shared assets, audio, fonts, opening animation and mining artwork |
| `hall/`, `reward/`, `offers/`, `invite/` | Reward artwork, offers and invitation designs |
| `game/`, `life/` | Game art, partnership videos and shopping media |
| `profile/`, `rights/`, `side/`, `wallet/` | Account, membership, community and wallet assets |
| `scene/` | Backgrounds for Home, chosen on Profile under Change Background |
| `tools/` | Makes the smaller copy that Vercel serves |
| `docs/` | Repository covers and screenshots |

## Publishing

The files in the repository run as they are, on your computer and on GitHub Pages. Vercel serves a smaller copy of them: `tools/build.mjs` removes comments and gives every file address a version, so phones can keep the files and open the app without asking for them again.

Keep asset paths relative to `index.html`. File names built in JavaScript go through `assetAt('folder/name.webp')`; the build stops if one is written another way.

To see the copy that Vercel serves:

```sh
npm ci --prefix tools --ignore-scripts
node tools/build.mjs
python3 -m http.server 3000 --bind 127.0.0.1 --directory dist
```

Push changes to `main`. The [Pages workflow](.github/workflows/pages.yml) fast-forwards `gh-pages` and checks that GitHub has queued a build. It skips the mirror if the Pages source changes. Keep `gh-pages` free of independent edits.

For automatic Vercel deployments, connect this repository to the existing `atoshi-app` project and select `main` for production. Use the repository root and leave the build settings empty; `vercel.json` holds them. The Vercel configuration skips the Pages mirror and excludes the screenshot gallery from the app.
