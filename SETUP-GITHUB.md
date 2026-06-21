# GitHub einrichten (lokal)

Diese Anleitung gilt **nur für Entwickler:innen auf deinem Rechner**. Es gibt kein Token-Feld auf der öffentlichen Website — das wäre ein Sicherheitsrisiko.

## 1. Token erstellen

1. Öffne: [https://github.com/settings/tokens](https://github.com/settings/tokens)
2. Klicke auf **„Generate new token"** → **„Generate new token (classic)"**  
   *(Alternativ: Fine-grained Token mit Zugriff auf dieses Repository)*
3. Vergib einen Namen, z. B. `lea-homepage-lokal`
4. Wähle die Berechtigungen:
   - **Classic:** Haken bei **`repo`** (für private Repositories)
   - **Oder:** **`public_repo`** (reicht für öffentliche Repositories)
5. Token generieren und **sofort kopieren** (wird nur einmal angezeigt)

## 2. Token eingeben — interaktives Setup

Im Projektordner im Terminal:

```bash
npm run github:setup
```

Das Skript zeigt dir die Anleitung und fragt:

```
GitHub Token eingeben: ********
```

- Eingabe ist maskiert (Sternchen)
- Der Token wird **nicht** in Dateien gespeichert und **nicht** committed
- Nach erfolgreicher Anmeldung versucht das Skript automatisch:
  - uncommittete Änderungen zu committen
  - das Repository auf GitHub zu erstellen oder zu pushen

## 3. Sicherheit

| ✅ Erlaubt | ❌ Nicht erlaubt |
|-----------|-----------------|
| Token nur lokal im Terminal eingeben | Token in Code, `.env` committen |
| `npm run github:setup` ausführen | Token auf der Website einbauen |
| Token in GitHub-Einstellungen widerrufen | Token per E-Mail/Chat teilen |

Die Datei `.env.local` (falls vorhanden) ist in `.gitignore` und wird nicht ins Repository hochgeladen.

## 4. Fallback — manuelle Anmeldung

Falls `npm run github:setup` fehlschlägt oder du lieber manuell arbeitest:

```bash
# Token einfügen (ersetze DEIN_TOKEN):
echo "DEIN_TOKEN" | gh auth login --with-token -h github.com

# Git für HTTPS-Auth konfigurieren:
gh auth setup-git -h github.com

# Pushen:
git push -u origin main
```

Alternativ interaktiv (öffnet ggf. den Browser):

```bash
gh auth login -h github.com
```

## 5. Voraussetzungen

- [GitHub CLI (`gh`)](https://cli.github.com/) installiert
- Git installiert
- Node.js (für `npm run github:setup`)

## 6. Remote-URL (SSH vs. HTTPS)

Das Setup-Skript stellt die Remote-URL bei Bedarf auf HTTPS um, damit der Token für `git push` funktioniert. SSH-Remotes (`git@github.com:…`) nutzen SSH-Schlüssel, nicht den GitHub-Token.

## 7. Token widerrufen

Token nicht mehr brauchen oder kompromittiert?

[https://github.com/settings/tokens](https://github.com/settings/tokens) → Token löschen
