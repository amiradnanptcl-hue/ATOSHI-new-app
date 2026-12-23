# ATOSHI new app

A mobile web prototype for ATOSHI. Explore mining, rewards, invitations, shopping, travel, gaming and wallet flows in English and Traditional Chinese.

[Open the live prototype](https://atoshi-app.vercel.app/) · [Browse games](https://atoshi-app.vercel.app/?game)

## Run locally

From the repository root, run the following command with Python 3.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [localhost:3000](http://127.0.0.1:3000/). The static app needs no build step, package installation or API keys. Serve the files at the root of the web server so the asset paths resolve.

## Explore the app

| Address | Screen |
| --- | --- |
| `/` | Opening animation and sign-in |
| `/?game` | Gaming and Game Partnership |
| `/?game&lang=zh` | Gaming in Traditional Chinese |
| `/?life` | Shopping and travel |
| `/?wallet` | Wallet |
| `/?profile` | Profile |

The demo uses sample accounts and balances. Purchases, withdrawals, mining, gifts and partnership applications are simulated. Do not enter real credentials or financial information. Sharing uses your browser's share controls when available.

## Project files

- `index.html` contains the interface, styles and application logic.
- The adjacent asset folders include fonts, artwork, sound effects, animation frames and video. Keep their directory names intact.
- `vercel.json` sets the cache policy for versioned assets.

The full Game Partnership video uses the embedded YouTube player. A local 20-second overview is available in both languages if the full video cannot load.
