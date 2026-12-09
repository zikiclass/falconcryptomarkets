# Markets site (Next.js 14, App Router, Tailwind)

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Before you launch
- Edit brand, copy, links and licence text in `src/lib/site.ts`.
- All market prices, the trader profile and testimonials are SAMPLE data. Connect a real price feed in `src/components/MarketBoard.tsx`, use audited trader stats, and add only real, consented customer quotes.
- Replace the risk warning in `Footer.tsx` with what your regulator requires, and set `maxLeverage` to what your licence permits.
