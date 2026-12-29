# Esztergomi autózás

Többjátékos 3D autós játék Esztergom térképadataiból (Node.js + WebSocket).

## Helyi futtatás
Node.js 18+ kell.

    npm install
    npm start

Megnyitás: http://localhost:8080

## Online (Render)
A GitHub Pages **nem** tud Node szervert futtatni, ezért kell egy tárhely.

1. Töltsd fel ezeket a fájlokat egy GitHub tárolóba (mind a gyökérbe).
2. render.com: New → Web Service → válaszd ki a tárolót.
3. Build: `npm install`, Start: `npm start`, csomag: Free.
4. A kapott https címet küldd el a barátaidnak, és adjatok meg azonos szobakódot.

Az ingyenes csomag 15 perc forgalom nélkül leáll, az újraindulás kb. 1 perc.
A szobáknak nincs jelszava.

Térképadat: © OpenStreetMap közreműködők (ODbL).
