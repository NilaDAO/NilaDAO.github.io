# NilaDAO – Demo

A read-only interactive demo of the [NilaDAO](https://github.com/NilaDAO) agricultural DeFi protocol, built with mock data so anyone can explore the interface without a wallet or blockchain connection.

**Live:** https://niladao.github.io

---

## What is NilaDAO?

NilaDAO is an on-chain lending protocol for smallholder farmers. Farmers join a Union, access harvest loans backed by crop tokenization, and invest in peer-financed growing funds — all settled transparently on Polygon.

Core primitives:
- **nIN (Nila IN Token)** — unit of account for loans and investments
- **Union Funds** — pool capital from investors, underwrite loans by crop type
- **Food Tokens (ERC-1155)** — represent harvested crop batches, used as collateral
- **Land Titles (ERC-721)** — on-chain registry of farm parcels with satellite-verified field data
- **Cap Rate** — per-farmer creditworthiness score that determines loan size and interest rate

## Demo contents

| Screen | What you see |
|--------|-------------|
| **Assets** | Token balances: nIN, USDC, NILA, Food Tokens |
| **Invest & Borrow** | Union fund list with APR, TVL, and fill rate |
| **Harvest Loan** | Active loan — outstanding amount, rate, due date |
| **Field View (Map tab)** | Crop stage, health clusters, estimated yield and harvest window |
| **Settings panel** | Demo user profile, union membership, network |

All data is hardcoded in [src/mock.js](src/mock.js). Nothing is fetched from a blockchain or backend.

## Stack

- [Vite](https://vitejs.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS v3](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for card animations
- [@heroicons/react](https://heroicons.com/) for icons
- [gh-pages](https://github.com/tschaub/gh-pages) for deployment

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173 — the app renders at 430 px width (phone frame) centered on desktop.

## Deploy

```bash
npm run deploy
```

This builds to `dist/` and force-pushes to the `gh-pages` branch, which GitHub Pages serves at https://niladao.github.io.

## Production PWA

The full NilaDAO PWA (mobile-only, requires wallet + Cognito auth) lives in the private `nila-pwa` repo. Features not in this demo:

- Wallet connect (MetaMask, VeWorld, Pera)
- On-chain transactions: invest, repay, swap, cash-out
- Live satellite field detection via the Nila API
- QR scanning for cash-desk operations
- Union leader tools: Cash In / Cash Out, LP offers, food token orders
- Push notifications for loan deadlines and harvest windows

## Contributing

This demo is intentionally minimal. PRs that add new mock scenarios or improve the visual fidelity of existing cards are welcome. PRs that introduce real blockchain calls belong in the main `nila-pwa` repo instead.

## License

MIT
