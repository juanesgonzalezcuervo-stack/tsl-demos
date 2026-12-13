// RAMA demo-testimonios: TESTIMONIOS DE MUESTRA (personas ficticias, fotos generadas con IA).
// Solo para ver el diseño. NO publicar ni pautar con esto. En master este archivo queda vacío.
// Tipos: "chat" (conversación con mensajes, foto y nota de voz), "karte" (tarjeta con estrellas), "foto" (foto grande del cliente).
window.WS_MUESTRA = false;
window.WS_TESTIMONIOS = [
  { tipo: "chat", nombre: "Thomas K.", ort: "Bielefeld", foto: "assets/img/t-thomas.webp", plan: "W01", msgs: [
    { de: "el", t: "Moin! Kurzes Update vom Wochenende 😄", h: "Sa 08:12" },
    { de: "el", img: "assets/img/t-tisch.webp", t: "Schweißtisch W01 steht. Samstag früh beim Stahlhändler, Sonntag um 17 Uhr lackiert.", h: "So 17:48" },
    { de: "el", voz: "0:34", h: "So 17:49" },
    { de: "el", t: "Hab exakt die 2 Stangen gekauft, die im Schnittplan stehen. Verschnitt passt in einen Schuhkarton.", h: "So 17:51", rx: ["🔥", "👍"] }
  ]},
  { tipo: "karte", nombre: "Sabine M.", ort: "Freiburg", foto: "assets/img/t-sabine.webp", plan: "G01", sterne: 5,
    t: "Das Fülldrahtgerät stand seit letztem Winter im Schuppen, weil ich nie wusste, womit ich anfangen soll. Feuerschale G01: Zuschnittliste aufs Handy, an einem Samstag fertig. Mein Mann wollte erst nicht glauben, dass ich die selbst gebaut hab." },
  { tipo: "foto", nombre: "Marco S.", ort: "Augsburg", foto: "assets/img/t-marco.webp", img: "assets/img/t-tor.webp", plan: "T01",
    t: "Gartentor T01 gebaut. Zwei Tage später stand der Nachbar da und wollte auch eins. Mit Bonus 2 hab ich zum ersten Mal einen Preis genannt, ohne rot zu werden." },
  { tipo: "karte", nombre: "Jürgen H.", ort: "Bochum", foto: "assets/img/t-juergen.webp", plan: "M07", sterne: 5,
    t: "Ich war skeptisch. 40 Pläne, wo andere 4.000 versprechen? Aber genau das isses: Jeder Plan ist komplett, alles in Millimetern, Profile wie beim Händler. 35 Jahre auf der Hütte, und so sauber hätte ich's auch nicht aufgeschrieben." },
  { tipo: "chat", nombre: "Dennis W.", ort: "Leipzig", foto: "assets/img/t-dennis.webp", plan: "W03", msgs: [
    { de: "yo", t: "Und, hat's mit dem Werkstattwagen geklappt?", h: "Mo 19:02" },
    { de: "el", t: "Jaaa 😅 Hab vorher echt nur Probenähte gemacht.", h: "Mo 19:05" },
    { de: "el", t: "Erst Bonus 6 gelesen, dann W03. Das mit dem Heften über Kreuz und Diagonalen messen wär mir nie eingefallen. Der Wagen rollt gerade, nix verzogen.", h: "Mo 19:06", rx: ["💪"] }
  ]},
  { tipo: "foto", nombre: "Frank L.", ort: "Kiel", foto: "assets/img/t-frank.webp", img: "assets/img/t-dip.webp", plan: "F02",
    t: "Dip-Station F02 für meinen Sohn. Der trainiert jetzt im Carport statt im Studio. Bauzeit stand mit 5-6 Stunden im Plan, ich hab 7 gebraucht, aber ich hab ja auch zweimal Kaffeepause gemacht." },
  { tipo: "karte", nombre: "Ali Y.", ort: "Köln", foto: "assets/img/t-ali.webp", plan: "M01", sterne: 5,
    t: "Couchtisch M01 für unser Wohnzimmer, Holzplatte aus Eiche drauf. Meine Frau hatte so einen im Laden für 600 € gesehen. Material hat mich laut Plan um die 35 € gekostet, und das hat ziemlich genau gestimmt." }
];
