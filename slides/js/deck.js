/* Orb Rush — Reveal.js Konfiguration
   Folienpräsentation für Nicht-Techniker:innen.
   Bedienung: ←/→ oder Leertaste blättern · F Vollbild · S Notizen (Referent:innenansicht) · Esc Übersicht */
Reveal.initialize({
  width: 1280,
  height: 720,
  margin: 0.03,
  minScale: 0.2,
  maxScale: 1.8,

  center: false,
  hash: true,
  history: false,
  respondToHashChanges: true,

  controls: true,
  controlsTutorial: false,
  controlsBackArrows: "visible",
  progress: true,
  slideNumber: "c/t",
  showSlideNumber: "all",

  transition: "fade",
  transitionSpeed: "fast",
  backgroundTransition: "fade",

  fragments: true,
  fragmentInURL: true,
  pdfSeparateFragments: false,

  overview: true,
  touch: true,
  help: true,
  autoSlide: 0,
  loop: false,

  // Auch auf schmalen Bildschirmen als echte Folien skalieren
  // (statt in die scrollbare Mobil-Ansicht zu wechseln).
  scrollActivationWidth: null,

  plugins: [RevealNotes, RevealHighlight, RevealSearch, RevealZoom],

  highlight: {
    highlightOnLoad: true,
  },
});
