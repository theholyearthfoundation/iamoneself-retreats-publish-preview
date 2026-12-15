/*
 * What this site remembers: the one list of everything the retreats site keeps on a visitor's device, by its real
 * name in the browser's storage, and every word on the card the cookie in the corner opens, in English and Spanish.
 * The pattern and its two rules: my-template patterns/the-cookie/README.md (1.1). Written 14 December 2026.
 *
 * Before the site keeps anything new, the name goes here first, and  python3 -I scripts/check-remembers.py .
 * must still print ok. Every write goes through src/lib/arrival.ts (mayKeep) or src/data/lineage.ts.
 */
window.REMEMBERS = {
  prefix: "iamoneself-",
  address: "retreats.iamoneself.com",
  languages: ["en", "es"],
  base: "en",

  items: [
    {
      key: "iamoneself-arrival",
      shown: false,
      name: "Your arrival",
      text: "What you chose when you arrived: the language, the path through these pages, and whether the trail of light follows the pointer; and that you have seen the arrival, so it does not open by itself again.",
    },
    {
      key: "iamoneself-theme",
      shown: true,
      name: "Light or dark",
      text: "The light you chose for these pages, “dark” or “light”, so the next page arrives the same way.",
    },
    {
      key: "iamoneself-prism",
      shown: true,
      name: "The vision",
      text: "Whether you stepped into the vision, “on” or “off”.",
    },
    {
      key: "iamoneself-lineage",
      shown: false,
      name: "The note on where you are",
      text: "Kept only on a rehearsal or earlier copy of this site: that you have read the note saying which copy it is, so it does not greet you again.",
    },
  ],

  answer: {
    key: "iamoneself-remember",
    shown: true,
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, the site keeps nothing else.",
  },

  beside: [
    {
      title: "Earlier names",
      lead: "Before 14 December 2026 the light and the vision were kept under these two plainer names. The first page you open now moves them to the names above, once, and keeps nothing under the old names.",
      items: [
        {
          key: "theme",
          shown: true,
          name: "The light, under its earlier name",
          text: "Read once and moved to iamoneself-theme.",
        },
        {
          key: "prism",
          shown: true,
          name: "The vision, under its earlier name",
          text: "Read once and moved to iamoneself-prism.",
        },
      ],
    },
  ],

  writers: {
    "src/lib/arrival.ts": "the arrival, the light and the vision, and the script that runs before the first paint (it carries the earlier names over once, and with the answer or the signal it clears everything and reads nothing)",
    "src/data/lineage.ts": "the note on a rehearsal or earlier copy, only while the site may remember",
  },

  loadsFrom: [],

  // The cookie's card leads back to the arrival, as Welcome in the foot does.
  welcome: function () {
    window.dispatchEvent(new Event("open-arrival"));
  },

  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "Everything this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Nothing is sent anywhere. Every file a page needs, the fonts and pictures too, comes from this address: there are no trackers, no forms and no cookies. The cookie in the corner is a drawing.",
    asked: "Done. The site has cleared everything above, and from now on it keeps only your answer. Every visit starts in the site's own light, and the arrival is offered once a visit.",
    undone: "The site remembers again, from your next choice.",
    signal: "This browser sends the Global Privacy Control signal. The site takes that as the same answer: it has cleared everything above and keeps nothing, not even the answer. Every visit starts in the site's own light, and the arrival is offered once a visit.",
    welcomeLead: "The arrival you met on your first visit opens again from here, and from Welcome at the foot of every page.",
  },

  i18n: {
    es: {
      words: {
        label: "Lo que este sitio recuerda",
        title: "Lo que este sitio recuerda",
        lead: "Todo lo que este sitio guarda se guarda en este dispositivo, en el almacenamiento propio de este navegador, con los nombres de abajo. No hay nada más.",
        sent: "No se envía nada a ninguna parte. Todos los archivos que necesita una página, también las fuentes y las imágenes, vienen de esta dirección: no hay rastreadores, ni formularios, ni cookies. La galleta del rincón es un dibujo.",
        asked: "Hecho. El sitio ha borrado todo lo de arriba y, desde ahora, solo guarda tu respuesta. Cada visita empieza con la luz propia del sitio, y la llegada se ofrece una vez por visita.",
        undone: "El sitio vuelve a recordar, desde tu próxima elección.",
        signal: "Este navegador envía la señal Global Privacy Control. El sitio la toma como la misma respuesta: ha borrado todo lo de arriba y no guarda nada, ni siquiera la respuesta. Cada visita empieza con la luz propia del sitio, y la llegada se ofrece una vez por visita.",
        welcomeLead: "La llegada de tu primera visita se vuelve a abrir desde aquí, y desde Bienvenida al pie de cada página.",
      },
      items: {
        "iamoneself-arrival": { name: "Tu llegada", text: "Lo que elegiste al llegar: el idioma, el camino por estas páginas y si la estela de luz sigue al puntero; y que ya viste la llegada, para que no se abra sola otra vez." },
        "iamoneself-theme": { name: "Claro u oscuro", text: "La luz que elegiste para estas páginas, “dark” o “light”, para que la próxima página llegue igual." },
        "iamoneself-prism": { name: "La visión", text: "Si entraste en la visión, “on” u “off”." },
        "iamoneself-lineage": { name: "La nota sobre dónde estás", text: "Se guarda solo en un ensayo o una copia anterior de este sitio: que ya leíste la nota que dice qué copia es, para que no vuelva a saludarte." },
        "iamoneself-remember": { name: "Tu respuesta", text: "Se guarda solo si pides a este sitio que no recuerde: la única palabra “no”. Mientras esté ahí, el sitio no guarda nada más." },
      },
      loadsFrom: {},
      beside: [
        {
          title: "Nombres anteriores",
          lead: "Antes del 14 de diciembre de 2026 la luz y la visión se guardaban con estos dos nombres más simples. La primera página que abras ahora los pasa una vez a los nombres de arriba, y no guarda nada con los nombres antiguos.",
          items: [
            {
          key: "theme",
          shown: true,
          name: "La luz, con su nombre anterior",
          text: "Se lee una vez y se pasa a iamoneself-theme.",
        },
            {
          key: "prism",
          shown: true,
          name: "La visión, con su nombre anterior",
          text: "Se lee una vez y se pasa a iamoneself-prism.",
        },
          ],
        },
      ],
    },
  },
};
