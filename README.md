# Lea Luna Holzinger — Homepage

Professionelle Website für Lea Luna Holzinger, Sprecherin & Moderatorin aus Wien.

## Entwicklung starten

```bash
npm install
npm run dev
```

Die Seite ist dann unter [http://localhost:3000](http://localhost:3000) erreichbar.

## Inhalte anpassen

Alle Texte, Preise und Angebote befinden sich in `src/data/content.ts`. Das Profilfoto liegt unter `public/images/lea-portrait.png`.

## Technologie

- **Next.js 15** mit App Router
- **Tailwind CSS 4**
- **TypeScript**
- **Lucide Icons**

## Bereiche der Website

- Hero mit Profilfoto
- Steckbrief / Über mich (aus Lebenslauf)
- Angebote (Moderation, Mediation, Sprecherin, Workshops, Content, Interviews)
- Preisliste (Orientierungspreise)
- Referenzen (Platzhalter)
- Kontaktformular
- Footer mit Impressum/Datenschutz-Platzhaltern

## GitHub einrichten (nur lokal)

Für Push und Repository-Setup auf GitHub — **Token nur lokal im Terminal**, nie auf der Website:

```bash
npm run github:setup
```

Ausführliche Anleitung: [SETUP-GITHUB.md](./SETUP-GITHUB.md)

## Deployment

```bash
npm run build
npm start
```

Oder deployen auf [Vercel](https://vercel.com), [Netlify](https://netlify.com) oder einem beliebigen Static-Hosting-Anbieter.
