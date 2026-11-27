# Bo & Jimmy – statisk export till one.com

`npm run build` bygger webbplatsen och skapar mappen `out/`. På Windows PowerShell kan du använda `npm.cmd run build`.

Ladda upp **innehållet** i `out/` till webbhotellets webbrot, inklusive `.htaccess`, `_next/`, bilder, videor och alla `.txt`-filer. Säkerhetskopiera först den gamla webbplatsen och dess `.htaccess`. Blanda inte gamla sidfiler med exporten: en gammal `kontakt.html` kan annars visas i stället för den nya sidan. Spara arkivet utanför den aktiva webbroten.

Adresser som `/kontakt.html` exporteras som `kontakt.html.html`. Reglerna i `public/.htaccess` kopieras till `out/.htaccess` och kopplar adresserna till rätt filer. Byt inte namn på de exporterade filerna eller mapparna. Ändra framtida webbserverregler i `public/.htaccess` och bygg på nytt.

`npm run dev` fungerar för utveckling. `next start` används inte med statisk export. En vanlig lokal filserver kan visa filer, men testar inte Apaches `.htaccess`-regler. Kontrollera därför direktbesök, omdirigeringar och 404 på one.com före lanseringen. Bokningsformulärets EmailJS-leverans behöver också kontrolleras på den publicerade domänen.

Äldre reservdels-, tuning- och fotosidor saknar ännu fullständig migreringsmappning. Bevara deras innehåll eller besluta om relevanta ersättare innan de tas bort från webbhotellet.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
