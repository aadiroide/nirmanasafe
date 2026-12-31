# NirmanaSafe — Homeowner's Shield (Zero-Cloud PWA)

**Bina kisi cloud server, bina database bill, bas normal internet aur GitHub Pages!**

Live App: **https://aadiroide.github.io/nirmanasafe/**

## Features (100% Client-Side + Real Phone Powers)
- **Zero-Cloud Privacy:** Saara data (`milestones`, `materials`, `snags`, `bill checks`, `photos`) aapke phone ke browser (`localStorage`) mein locally save hota hai.
- **Calm Teal + Warm Ivory Psychology UI:** Indian home-renovation + money trust ke liye light mode, Hick's Law focus, positive saving framing (`Bachat Checker`), aur respectful two-sided UX.
- **Real WhatsApp Links (`wa.me`):** Paid WhatsApp Business API ke bina seedha apne contractor ke asli WhatsApp number par pre-filled Hinglish/Hindi/English messages aur receipts bhejein.
- **Real Camera Photo + GPS Geotag:** Material delivery par phone camera se photo lo (auto-compressed) aur built-in browser GPS tag add karo.
- **Zero-Cloud Backup & Share (`.json`):** One-tap backup file download karke pariwar / NRI family ke saath WhatsApp par share & import karo.
- **Printable Report (`Print / Save PDF`):** Ek click mein clean milestone status report print ya PDF save karo.
- **Installable PWA (Offline-First):** Android Chrome / iPhone Safari se seedha home screen par app icon ke roop mein install karo — first load ke baad bina internet ke bhi open hota hai.

## Phone Par App Ki Tarah Install Kaise Karein
1. Open: `https://aadiroide.github.io/nirmanasafe/`
2. **Android (Chrome):** Header mein **"Install App"** button dabao (ya Menu `⋮` → **Add to Home screen / Install app**).
3. **iPhone (Safari):** Share icon → **Add to Home Screen**.

## Zero External Dependencies
Pure HTML5, CSS3, ES6 JavaScript, Service Worker (`sw.js`), aur Web App Manifest (`manifest.json`). Koi external CDN, tracker, ya paid cloud API use nahi hoti.

## Future Upgrade (Optional)
Jab real customers aur paisa escrow mein hold karna ho, tab is static frontend ke peeche:
- Firebase / Supabase (multi-device cloud sync)
- Meta WhatsApp Cloud API (auto bot)
- Licensed Escrow partner (RazorpayX Escrow+ / bank trustee)
- Capacitor / PWABuilder (Android `.apk` build via GitHub Actions)

---
*Note: Default sample renovation data demo ke liye hai. Top-right **Project Setup** se apna real project aur contractor number set karein.*
