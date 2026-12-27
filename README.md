# Debaboble

Detská rozprávková bojovka v prehliadači s pohľadom zhora.

**Hrať:** https://vladosedlak.github.io/rozpravkova-arena/

## Hudba

Zvuky nástrojov: FluidR3 GM SoundFont (Frank Wen), licencia CC BY 3.0, cez projekt midi-js-soundfonts (Benjamin Gleitzman).

## Súboj cez internet

Dvaja hráči sa spoja cez 5-znakový kód alebo odkaz `#duel=KÓD`. Prehliadače komunikujú priamo (WebRTC), zoznámenie robí bezplatný verejný server PeerJS. Knižnica `kniznice/peerjs.min.js` je PeerJS 1.5.5 (licencia MIT). Pri zmene formátu správ alebo pravidiel súboja zvýš `NET_V` v `index.html`, aby sa nespojili dve rôzne verzie hry.
