/* =========================================================
   CONTENIDO DE LA WEB  ·  SITE CONTENT
   ---------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar
   textos, proyectos, CV, archivo y palabras clave.

   Cada texto tiene dos versiones:  { en: "...", es: "..." }
   Si dejas un campo vacío ("") o lo borras, simplemente
   no se muestra en la web.

   Ver README.md para más detalles.
   ========================================================= */

const SITE = {

  name: "Geraldine Santillana Armas",
  place: { en: "(Lima, 1998) Based in the Netherlands", es: "(Lima, 1998) Radica en Países Bajos" },

  /* ---------------------------------------------------------
     PORTADA · lo primero que se ve al entrar (About)
     image: diagrama o imagen sobre el video en movimiento
     link: a dónde lleva el pie de imagen (un proyecto, por ejemplo)
     --------------------------------------------------------- */
  cover: {
    video: "videos/microscopio-loop.mp4",          // video de fondo en movimiento
    poster: "aboutimages/microscopio-poster.webp", // imagen mientras carga el video
    fill: true,                                    // true = el video llena toda la portada; false = centrado sobre negro
    dim: 0.5,                                      // cuánto se oscurece el video (0 = nada, 1 = negro)
    image: "",                                     // o una imagen en lugar del video
    overlay: "aboutimages/non-instructions-overlay.webp",  // diagrama encima ("" para quitarlo)
    alt: { en: "Diagram Non-instructions for using your tablet dispenser over a moving background", es: "Diagrama Non-instructions for using your tablet dispenser sobre un fondo en movimiento" },
    caption: { en: "Non-instructions for using your tablet dispenser (2026)", es: "Non-instructions for using your tablet dispenser (2026)" },
    link: "#p/pill-and-fish"
  },

  /* ---------------------------------------------------------
     PALABRAS CLAVE · línea que corre arriba de la página
     --------------------------------------------------------- */
  news: [
    { en: "research-based practice",  es: "práctica basada en investigación" },
    { en: "art & science",            es: "arte y ciencia" },
    { en: "more than human narratives",     es: "narrativas más que humanas" },
    { en: "matter & agency", es: "materia y agencia" },
    { en: "pollution & toxicity",    es: "contaminación y toxicidad" },
    { en: "DIY & material experimentation", es: "DIY y experimentación material" },
    { en: "fiction as method",        es: "ficción como método" },
    { en: "interspecies relations",     es: "relaciones interespecie" }
  ],

  /* ---------------------------------------------------------
     ABOUT · BIO (tercera persona) y STATEMENT (primera persona)
     --------------------------------------------------------- */
  bio: {
    en: [
      "Geraldine Santillana Armas (Lima, 1998) is a Peruvian visual artist and researcher working with art-science practices. Her practice unpacks technologies and materials, approaching them as bodies that leak, reproduce and age with us, through installations, videos and diagrams. She holds an MA in Ecology Futures from AKV|St. Joost (Netherlands), where she received the EKP Excellence in Research Award 2026, and a BFA in Painting from Pontifical Catholic University of Peru (Peru). She also has experience in cultural management, curation, and teaching."
    ],
    es: [
      "Geraldine Santillana Armas (Lima, 1998) es una artista visual e investigadora peruana que trabaja en la intersección entre el arte y la ciencia. Su práctica explora tecnologías y materiales, abordándolos como cuerpos que presentan fugas, se reproducen y envejecen junto a nosotros, a través de instalaciones, vídeos y diagramas. Cuenta con un máster en Ecology Futures por la AKV|St. Joost (Países Bajos), donde recibió el premio EKP Excellence in Research Award 2026, y una licenciatura en Pintura por la Pontificia Universidad Católica del Perú (Perú). Asimismo, posee experiencia en gestión cultural, curaduría y docencia."
    ]
  },

  statement: {
    en: [
      "I approach technologies and materials as political beings. A pill, a cable or a television is never just a product: it carries the places it was extracted from, the hands that made it and the bodies it will pass through. My work unfolds these stories, the traces of extraction and desire that stay inside things long after we stop noticing them.",
      "Working with them means acknowledging my own exposure, as a body that takes these pills and uses these devices. But the weight of contamination falls unevenly, most heavily on those who extract, assemble and discard them. In my work, I try to make these complexities visible in space.",
       "My practice grows from scientific curiosity, DIY methods and material experiments. I treat technologies often seen as inert as living, entangled bodies that leak, reproduce and age with us. Fiction is the tool I use to imagine other ways these entanglements could go: other reproductive temporalities and forms of care between species and machines. Perhaps by paying attention to matter, we can find ways to rematerialize and move through the porous boundaries that once separated us."
    ],
    es: [
      "Abordo las tecnologías y los materiales como entidades políticas. Una pastilla, un cable o un televisor nunca son solo un producto: llevan consigo los lugares de donde fueron extraídos, las manos que los fabricaron y los cuerpos a través de los cuales pasarán. Mi trabajo despliega estas historias, los rastros de extracción y deseo que permanecen en el interior de las cosas mucho después de que dejamos de prestarles atención.",
       "Trabajar con ellxs implica reconocer mi propia exposición, como un cuerpo que ingiere estas pastillas y utiliza estos dispositivos. Sin embargo, el peso de la contaminación no se distribuye de manera equitativa; recae con mayor intensidad sobre quienes los extraen, los ensamblan y los desechan. En mi obra, busco hacer visibles estas complejidades en el espacio.",
      "Mi práctica nace de la curiosidad científica, los métodos DIY y la experimentación con materiales. Trato a las tecnologías que suelen verse como inertes como cuerpos vivos y enredados que filtran, se reproducen y envejecen con nosotrxs. La ficción es la herramienta que uso para imaginar otros rumbos posibles para estos enredos: otras temporalidades reproductivas y otras formas de cuidado entre especies y máquinas. Quizás, prestando atención a la materia, podamos encontrar maneras de rematerializarnos y movernos a través de los límites porosos que alguna vez nos separaron."
    ]
  },

  /* ---------------------------------------------------------
     ABOUT · CV
     --------------------------------------------------------- */
  cv: [
    {
      title: { en: "Education", es: "Formación" },
      items: [
        { year: "2024–2026", en: "MA Ecology Futures, AKV|St. Joost School of Art and Design / Avans University of Applied Sciences. Den Bosch (NL)", es: "MA Ecology Futures, AKV|St. Joost School of Art and Design / Avans University of Applied Sciences. Den Bosch (NL)" },
        { year: "2016–2021", en: "Bachelor of Fine Arts (BFA) and Licentiate in Art (Professional Degree), Major in Painting. Art and Design Faculty, Pontificia Universidad Católica del Perú (PUCP). Lima (PE)", es: "Bachillera y Licenciada en Arte con mención en Pintura. Facultad de Arte y Diseño, Pontificia Universidad Católica del Perú (PUCP). Lima (PE)" }
      ]
    },
    {
      title: { en: "Group Exhibitions & Curation", es: "Exposiciones colectivas y curaduría" },
      items: [
        { year: "2027", en: "Group exhibition at SIGN projectspace. Groningen, Netherlands (NL) - upcoming", es: "Exposición colectiva en SIGN projectspace. Groningen, Países Bajos (NL) - próximamente" },
        { year: "2026", en: "“Modelo especulativo de plantas fósiles” in Before memories, after dreams, Videoakt Bienal de Arte y Nuevos Medios. Lima, Peru (PE)", es: "“Modelo especulativo de plantas fósiles” en Before memories, after dreams, Videoakt Bienal de Arte y Nuevos Medios. Lima, Perú (PE)" },
        { year: "2026", en: "“Interspecies Reproductive Technologies” in St. Joost Graduation Show. Breda, Netherlands (NL)", es: "“Interspecies Reproductive Technologies” en St. Joost Graduation Show. Breda, Países Bajos (NL)" },
        { year: "2026", en: "“Dear Fish and the estrogens we used to hold” in I is Another. Den Bosch, Netherlands (NL)", es: "“Dear Fish and the estrogens we used to hold” en I is Another. Den Boschn Países Bajos (NL)" },
        { year: "2026", en: "“Anatomy of Memory” in Speculative Kitchens, Galerija Novo. Pula, Croatia (HR)", es: "“Anatomy of Memory” en Speculative Kitchens, Galerija Novo. Pula, Croacia (HR)" },
        { year: "2025", en: "“Open Disc Wormhole” in 6th International Biennial of Andorra: L’AndArt25. Andorra (AND)", es: "“Open Disc Wormhole” en la 6ta Bienal Internacional de Andorra: L’AndArt25. Andorra (AND)" },
        { year: "2024", en: "Curation of the group exhibition De[color]ar, Centro Cultural Micelia. Lima (PE)", es: "Curaduría de la exposición colectiva De[color]ar, Centro Cultural Micelia. Lima (PE)" },
        { year: "2024", en: "“Objetos Tecnofuturos” in Alarakoso Flow, Steez House. Lima, Peru (PE)", es: "“Objetos Tecnofuturos” en Alarakoso Flow, Steez House. Lima, Perú (PE)" },
        { year: "2023", en: "Curation of the group exhibition Habitar, Centro Cultural Micelia. Lima, Peru (PE)", es: "Curaduría de la exposición colectiva Habitar, Centro Cultural Micelia. Lima, Perú (PE)" },
        { year: "2023", en: "“Aleaciones vivas” in Tres Canteras Jóvenes Valores, Galería Forum. Lima, Peru (PE)", es: "“Aleaciones vivas” en Tres Canteras Jóvenes Valores, Galería Forum. Lima, Perú (PE)" },
        { year: "2022", en: "“Objetos Tecnofuturos” in Exposición de egresados, Centro Cultural PUCP. Lima, Peru (PE)", es: "“Objetos Tecnofuturos” en Exposición de egresados, Centro Cultural PUCP. Lima, Perú (PE)" },
        { year: "2022", en: "“Orquidarium” in (No) me importa: Desborde emocional, Reckless Galería. Lima, Peru (PE)", es: "“Orquidarium” en (No) me importa: Desborde emocional, Reckless Galería. Lima, Perú (PE)" },
        { year: "2022", en: "“Ecosistemas minerales” in TRAKL/ACERO, Trakl. Lima, Peru (PE)", es: "“Ecosistemas minerales” en TRAKL/ACERO, Trakl. Lima, Perú (PE)" }
      ]
    },
    {
      title: { en: "Residencies & Prizes", es: "Residencias y premios" },
      items: [
        { year: "2026", en: "Summer School Stuttgart Inner City. Stuttgart, Germany (DE)", es: "Summer School Stuttgart Inner City. Stuttgart, Alemania (DE)" },
        { year: "2026", en: "EKP Excellence in Research Award, St. Joost School of Art and Design. Den Bosch, Netherlands (NL)", es: "EKP Excellence in Research Award, St. Joost School of Art and Design. Den Bosch, Países Bajos (NL)" },
        { year: "2026", en: "Speculative Kitchens Workshop Residency, Metamedij. Pula, Croatia (HR)", es: "Residencia Speculative Kitchens Workshop, Metamedij. Pula, Croacia (HR)" },
        { year: "2025", en: "Rethinking the Artist Economy Residency, De Kleine Aarde. Boxtel, Netherlands (NL)", es: "Residencia Rethinking the Artist Economy, De Kleine Aarde. Boxtel, Países Bajos (NL)" },
        { year: "2024", en: "Beca Cobertizo, Cobertizo Art Residency. Jilotepec, Estado de México, Mexico (MX)", es: "Beca Cobertizo, Residencia de Arte Cobertizo. Jilotepec, Estado de México, México (MX)" },
        { year: "2021", en: "Grant for Bachelor thesis, Fondo Extraordinario de Apoyo a la Investigación para Estudiantes (FEAPE), Painting, Faculty of Art and Design, PUCP. Lima, Peru (PE)", es: "Subvención para tesis de bachillerato, Fondo Extraordinario de Apoyo a la Investigación para Estudiantes (FEAPE), especialidad de Pintura, Facultad de Arte y Diseño, PUCP. Lima, Perú (PE)" },
        { year: "2021", en: "Second Critics Award, Major in Painting, PUCP. Lima, Peru (PE)", es: "Segundo Premio de la Crítica, especialidad de Pintura, PUCP. Lima, Perú (PE)" },
        { year: "2019", en: "Adolfo Winternitz Prize for academic excellence, Major in Painting, PUCP. Lima, Peru (PE)", es: "Premio Adolfo Winternitz a la excelencia académica, especialidad de Pintura, PUCP. Lima, Perú (PE)" },
         { year: "2018", en: "Adolfo Winternitz Prize for academic excellence, Major in Painting, PUCP. Lima, Peru (PE)", es: "Premio Adolfo Winternitz a la excelencia académica, especialidad de Pintura, PUCP. Lima, Perú (PE)" }
      ]
    },
    {
      title: { en: "Research & Publications", es: "Investigación y publicaciones" },
      items: [
        { year: "2025", en: "Essay “Björk desmantela una TV: tecnología, obsolescencia y reformateo como praxis ecológica”, with Diego Orihuela. Textos Arte, Vol. 10 (peer-reviewed), Faculty of Art and Design, PUCP. Lima, Peru (PE). ISSN 2305-9613", es: "Ensayo “Björk desmantela una TV: tecnología, obsolescencia y reformateo como praxis ecológica”, con Diego Orihuela. Textos Arte, Vol. 10 (revista arbitrada), Facultad de Arte y Diseño, PUCP. Lima, Perú (PE). ISSN 2305-9613" },
        { year: "2024", en: "Essay “Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles” in Constelaciones: Interdisciplinary Congress of Art, Science and Technology, UTEC Press. Lima, Peru (PE). ISBN 978-612-48515-7-5", es: "Ensayo “Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles” en Constelaciones: Congreso Interdisciplinario de Arte, Ciencia y Tecnología, UTEC Press. Lima, Perú (PE). ISBN 978-612-48515-7-5" },
        { year: "2023", en: "Essay “Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico” in 3 Laboratorio de Proyectos de Arte y Diseño. Lima, Peru (PE). ISBN 978-612-47401-8-3", es: "Ensayo “Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico” en 3 Laboratorio de Proyectos de Arte y Diseño. Lima, Perú (PE). ISBN 978-612-47401-8-3" },
        { year: "2022", en: "Bachelor thesis “Objetos Tecnofuturos: Materia, producción y tiempos fósiles”, PUCP. Lima, Peru (PE)", es: "Tesis de bachillerato “Objetos Tecnofuturos: Materia, producción y tiempos fósiles”, PUCP. Lima, Perú (PE)" }
      ]
    },
    {
      title: { en: "Conferences & Seminars", es: "Conferencias y seminarios" },
      items: [
        { year: "2024", en: "Speaker at (PARÉNTESIS) Encuentros de la carrera de Pintura, on cultural management in the arts, PUCP. Lima (PE)", es: "Ponente en (PARÉNTESIS) Encuentros de la carrera de Pintura, sobre gestión cultural en las artes, PUCP. Lima (PE)" },
        { year: "2024", en: "Speaker as research assistant for “Contemporáneas Perú” in Flor que Ladra, International Women’s Day, Alianza Francesa. Lima (PE)", es: "Ponente como asistente de investigación de “Contemporáneas Perú” en Flor que Ladra, Día Internacional de la Mujer, Alianza Francesa. Lima (PE)" },
        { year: "2023", en: "Speaker as research assistant for “Contemporáneas Perú”, Museo de Arte Contemporáneo (MAC). Lima (PE)", es: "Ponente como asistente de investigación de “Contemporáneas Perú”, Museo de Arte Contemporáneo (MAC). Lima (PE)" },
        { year: "2022", en: "Speaker at Constelaciones: Interdisciplinary Congress of Art, Science and Technology (UTEC, MAC, Faculty of Philosophy PUCP). Lima (PE)", es: "Ponente en Constelaciones: Congreso Interdisciplinario de Arte, Ciencia y Tecnología (UTEC, MAC, Facultad de Filosofía PUCP). Lima (PE)" },
        { year: "2022", en: "Speaker at 3º Laboratorio de Proyectos de Arte y Diseño, Faculty of Art and Design, PUCP. Lima (PE)", es: "Ponente en el 3º Laboratorio de Proyectos de Arte y Diseño, Facultad de Arte y Diseño, PUCP. Lima (PE)" },
        { year: "2021", en: "Speaker at Semana de la Investigación, Faculty of Art and Design, PUCP. Lima (PE)", es: "Ponente en la Semana de la Investigación, Facultad de Arte y Diseño, PUCP. Lima (PE)" },
        { year: "2019", en: "Invited participant in the international workshop Latitud Sur (PUCP and Universidad Diego Portales, Chile)", es: "Participante invitada en el taller internacional Latitud Sur (PUCP y Universidad Diego Portales, Chile)" }
      ]
    },
    {
      title: { en: "Work Experience", es: "Experiencia laboral" },
      items: [
        { year: "2026", en: "Volunteer, FIBER Festival. Amsterdam (NL)", es: "Voluntaria, FIBER Festival. Ámsterdam (NL)" },
         { year: "2025–2026", en: "Guest Tutor, BA Minor Art of Living Together, St. Joost School of Art and Design. Breda (NL)", es: "Tutora invitada, BA Minor Art of Living Together, St. Joost School of Art and Design. Breda (NL)" },
        { year: "2025", en: "Volunteer, FIBER Festival. Amsterdam (NL)", es: "Voluntaria, FIBER Festival. Ámsterdam (NL)" },
        { year: "2023–2024", en: "Co-founder, cultural manager and curator, Micelia Espacio. Lima (PE)", es: "Cofundadora, gestora cultural y curadora, Micelia Espacio. Lima (PE)" },
        { year: "2022–2023", en: "Research assistant, Contemporáneas Perú. Lima (PE)", es: "Asistente de investigación, Contemporáneas Perú. Lima (PE)" }
      ]
    },
    {
      title: { en: "Certifications & Training", es: "Certificaciones y formación complementaria" },
      items: [
        { year: "2025", en: "Diploma in Cultural Management, Museo de Arte de Lima (MALI). Lima (PE)", es: "Programa de especialización en Gestión Cultural, Museo de Arte de Lima (MALI). Lima (PE)" },
        { year: "2024", en: "SMEs Management, Universidad del Pacífico. Lima (PE)", es: "Gestión de MYPES, Universidad del Pacífico. Lima (PE)" },
        { year: "2021", en: "Digital Systems Applications in Electronic Arts, PUCP. Lima (PE)", es: "Aplicaciones de Sistemas Digitales en Artes Electrónicas, PUCP. Lima (PE)" }
      ]
    }
  ],

  // Para un botón "Descargar CV": sube el PDF (por ejemplo a "files/") y pon la ruta aquí
  cvPdf: "",

  /* ---------------------------------------------------------
     ABOUT · CONTACT
     --------------------------------------------------------- */
  contact: {
    location: { en: "", es: "" },   // opcional, ej. { en: "Tilburg (NL)", es: "Tilburg (NL)" }
    email: "gersantars@gmail.com",
    instagram: "graldnt",
    other: [
      { label: "Vimeo", url: "https://vimeo.com/gersant" }
    ]
  },

  /* ---------------------------------------------------------
     PROJECTS
     Al hacer clic en un proyecto, se despliega en la misma página:
     arriba el texto general (long), la ficha (credits), los enlaces
     y las imágenes/videos generales; abajo cada pieza (pieces).

     category: "individual", "collective" o "mediation"
     thumb: miniatura que aparece al lado del título en la tabla
            (cualquier imagen sirve; idealmente pequeña y horizontal 3:2)
     long: texto general (párrafos separados con \n\n)
     videos: enlaces de Vimeo o YouTube (se muestran como reproductor)
     pieces: lista de obras dentro del proyecto. Cada pieza tiene
             title, year, medium, text, videos e images.
             Si el proyecto no tiene piezas, deja  pieces: []
     --------------------------------------------------------- */
  projects: [
    {
      id: "pill-and-fish",
      thumb: "projectsimages/thumbs/pill-and-fish.webp",   // miniatura de la tabla
      year: "2026",
      category: "individual",
      title: { en: "Interspecies Reproductive Technologies: Pill and Fish", es: "Interspecies Reproductive Technologies: Pill and Fish" },
      keywords: { en: "Estradiol // Zebrafish // Reproduction", es: "Estradiol // Pez cebra // Reproducción" },
      long: {
        en: "The project takes birth control pills as its object of study, approaching them as a technological device that connects two bodies through estradiol: my body and the zebrafish. It engages with the case of zebrafish exposed to hormonal residues from birth control pills that are excreted in urine and circulate through aquatic systems. Ethinylestradiol in particular has been associated with alterations in fish reproductive development, and has already led to the formation of eggs within their testes.\n\nThis encounter is the point of departure for investigating how the scientific and medical infrastructures that sustain hormonal contraception have produced a fixed reproductive temporality in which different species become entangled, but also an escape route to imagine other ways of reproduction.\n\nThe installation is composed of a video, two side tables, a speculative birth control pill dispenser, speculative gonads, a medical leaflet and a chair.",
        es: "El proyecto toma la píldora anticonceptiva como objeto de estudio y la aborda como un dispositivo tecnológico que conecta dos cuerpos a través del estradiol: mi cuerpo y el pez cebra. Parte del caso de los peces cebra expuestos a residuos hormonales de anticonceptivos que se excretan en la orina y circulan por los sistemas acuáticos. En particular, el etinilestradiol se ha asociado con alteraciones en el desarrollo reproductivo de los peces, y ya ha llevado a la formación de óvulos dentro de sus testículos.\n\nEste encuentro es el punto de partida para investigar cómo las infraestructuras científicas y médicas que sostienen la anticoncepción hormonal han producido una temporalidad reproductiva fija en la que distintas especies se enredan, pero también una vía de escape para imaginar otras formas de reproducción.\n\nLa instalación está compuesta por un video, dos mesas auxiliares, un dispensador especulativo de píldoras anticonceptivas, gónadas especulativas, un prospecto médico y una silla."
      },
      credits: {
        medium:    { en: "Installation. Latex, glass, ceramics, steel, video", es: "Instalación. Látex, vidrio, cerámica, acero, video" },
        exhibited: { en: "St. Joost Graduation Show, Breda (NL), 2026", es: "St. Joost Graduation Show, Breda (NL), 2026" },
        note:      { en: "EKP Excellence in Research Award 2026", es: "EKP Excellence in Research Award 2026" },
        photo:     { en: "Yixi Tian", es: "Yixi Tian" }
      },
      links: [],
      videos: [],
      images: [
        { src: "projectsimages/pillandfish1.webp", alt: { en: "Installation view with video, side tables and metal chair", es: "Vista de la instalación con video, mesas auxiliares y silla metálica" } },
        { src: "projectsimages/pillandfish2.webp", alt: { en: "Installation view", es: "Vista de la instalación" } }
      ],
      pieces: [
        {
          title: { en: "Introducing bodies", es: "Introducing bodies" },
          year: "2026",
          medium: { en: "Video. Voiceover by Kristina Suryani", es: "Video. Voz en off: Kristina Suryani" },
          text: { en: "", es: "" },
          videos: [ { url: "https://vimeo.com/1251772347" } ],
          images: [
            { src: "projectsimages/pillandfish7.webp", alt: { en: "Still from Introducing bodies", es: "Fotograma de Introducing bodies" } }
          ]
        },
        {
          title: { en: "Kidney dishes and speculative gonads", es: "Riñoneras y gónadas especulativas" },
          year: "2026",
          medium: { en: "Hand-engraved kidney dishes, latex, glass, ceramics, steel", es: "Riñoneras grabadas a mano, látex, vidrio, cerámica, acero" },
          text: { en: "", es: "" },
          videos: [],
          images: [
            { src: "projectsimages/pillandfish3.webp", alt: { en: "Speculative gonads in latex on a steel tray", es: "Gónadas especulativas de látex sobre bandeja de acero" } },
            { src: "projectsimages/pillandfish4.webp", alt: { en: "Hand-engraved kidney dish with a fish", es: "Riñonera grabada a mano con un pez" } }
          ]
        },
        {
          title: { en: "Speculative pill dispenser and leaflet", es: "Dispensador especulativo y prospecto" },
          year: "2026",
          medium: { en: "Hand-engraved kidney dish, speculative birth control pill dispenser, thesis research as a pill leaflet", es: "Riñonera grabada a mano, dispensador especulativo de píldoras, la tesis como prospecto de la píldora" },
          text: { en: "", es: "" },
          videos: [],
          images: [
            { src: "projectsimages/pillandfish5.webp", alt: { en: "Speculative birth control pill dispenser and leaflet", es: "Dispensador especulativo de píldoras y prospecto" } },
            { src: "projectsimages/non-instructions.webp", alt: { en: "Diagram: non-instructions for using your tablet dispenser", es: "Diagrama: no-instrucciones para usar tu dispensador" }, caption: { en: "Non-instructions for using your tablet dispenser", es: "Non-instructions for using your tablet dispenser" } }
          ]
        },
        {
          title: { en: "Chair", es: "Silla" },
          year: "2026",
          medium: { en: "Metal chair based on gynecological chairs", es: "Silla metálica basada en sillas ginecológicas" },
          text: { en: "", es: "" },
          videos: [],
          images: [
            { src: "projectsimages/pillandfish6.webp", alt: { en: "Metal chair based on gynecological chairs", es: "Silla metálica basada en sillas ginecológicas" } }
          ]
        }
      ]
    },
    {
      id: "anatomy-of-memory",
      thumb: "projectsimages/thumbs/anatomy-of-memory.webp",   // miniatura de la tabla
      year: "2026",
      category: "collective",
      title: { en: "Anatomy of Memory", es: "Anatomy of Memory" },
      keywords: { en: "Memory // Taste // Landscape", es: "Memoria // Gusto // Paisaje" },
      long: {
        en: "This project seeks to propose a methodology to delve into the epistemological dimensions of what configures a memory through taste, touch and smell. How can we hold it as an attempt to embrace it? Who is a memory?\n\nThrough a deep mirroring mapping, we tried to delve into our memories to exchange our perceptions of the sea, soil, water, sun, mountains, food, movements and layers, turning individual perceptions into a collective approach to memory.",
        es: "Este proyecto busca proponer una metodología para adentrarse en las dimensiones epistemológicas de aquello que configura un recuerdo a través del gusto, el tacto y el olfato. ¿Cómo sostenerlo como un intento de abrazarlo? ¿Quién es un recuerdo?\n\nA través de un mapeo profundo en espejo, intentamos adentrarnos en nuestras memorias para intercambiar nuestras percepciones del mar, el suelo, el agua, el sol, las montañas, la comida, los movimientos y las capas, llevando percepciones individuales hacia una aproximación colectiva a la memoria."
      },
      credits: {
        medium:    { en: "Diagram and text installation", es: "Diagrama e instalación de textos" },
        team:      { en: "Marta Matulić", es: "Marta Matulić" },
        place:     { en: "Speculative Kitchens Workshop Residency, Metamedij, Pula (HR)", es: "Residencia Speculative Kitchens Workshop, Metamedij, Pula (HR)" },
        exhibited: { en: "Speculative Kitchens, Galerija Novo, Pula (HR), 2026", es: "Speculative Kitchens, Galerija Novo, Pula (HR), 2026" }
      },
      links: [
        { label: { en: "Metamedij: Speculative Kitchens", es: "Metamedij: Speculative Kitchens" }, url: "https://metamedia.hr/en/workshop-and-exhibition-of-speculative-design-speculative-kitchens/" }
      ],
      videos: [],
      images: [
        { src: "projectsimages/anatomy1.webp", alt: { en: "Anatomy of Memory at Galerija Novo: diagram on a pedestal and words along the arch", es: "Anatomy of Memory en Galerija Novo: diagrama sobre un pedestal y palabras a lo largo del arco" }, caption: { en: "Installation view, Galerija Novo, Pula (HR), 2026", es: "Vista de la instalación, Galerija Novo, Pula (HR), 2026" } },
        { src: "projectsimages/anatomy-diagram.webp", alt: { en: "Anatomy of Memory diagram: water, soil, vegetation, sound, wind, taste and other categories compared side by side", es: "Diagrama de Anatomy of Memory: agua, suelo, vegetación, sonido, viento, gusto y otras categorías comparadas lado a lado" }, caption: { en: "Anatomy of Memory, mapping diagram", es: "Anatomy of Memory, diagrama de mapeo" } },
        { src: "projectsimages/anatomy2.webp", alt: { en: "Visitors around the pedestal and the arch with words", es: "Visitantes alrededor del pedestal y el arco con palabras" } },
        { src: "projectsimages/anatomy-poster.webp", alt: { en: "Speculative Kitchens exhibition poster on the gallery door", es: "Afiche de la exposición Speculative Kitchens en la puerta de la galería" } }
      ],
      pieces: []
    },
    {
      id: "open-disc-wormhole",
      thumb: "projectsimages/thumbs/open-disc-wormhole.webp",   // miniatura de la tabla
      year: "2025",
      category: "collective",
      title: { en: "Open Disc Wormhole", es: "Open Disc Wormhole" },
      keywords: { en: "Slime mold // Obsolescence // Performance", es: "Moho mucilaginoso // Obsolescencia // Performance" },
      long: {
        en: "Open Disc Wormhole interweaves two performance processes recorded in Peru and the Netherlands. One channel shows the ritual disassembly of a laptop in parallel with the advance of a slime mold colonizing a motherboard, challenging what we have normalized over these 25 years of intimate coexistence with technology.",
        es: "Open Disc Wormhole entrelaza dos procesos performativos registrados en el Perú y los Países Bajos. Un canal muestra el desmontaje ritual de una laptop en paralelo con el avance de un moho mucilaginoso que coloniza una placa madre, cuestionando lo que hemos normalizado en estos 25 años de convivencia íntima con la tecnología."
      },
      credits: {
        medium:    { en: "Video, 8’12’’", es: "Video, 8’12’’" },
        team:      { en: "Geraldine Santillana Armas and Diego Orihuela (Softcore Hardware)", es: "Geraldine Santillana Armas y Diego Orihuela (Softcore Hardware)" },
        exhibited: { en: "6th International Biennial of Andorra: L’AndArt25, 2025", es: "6ta Bienal Internacional de Andorra: L’AndArt25, 2025" }
      },
      links: [],
      videos: [ { url: "https://www.youtube.com/watch?v=CLp-N1f2rlk" } ],
      images: [
        { src: "projectsimages/opendisc1.webp", alt: { en: "Still from Open Disc Wormhole", es: "Fotograma de Open Disc Wormhole" } },
        { src: "projectsimages/opendisc2.webp", alt: { en: "Still from Open Disc Wormhole", es: "Fotograma de Open Disc Wormhole" } },
        { src: "projectsimages/opendisc3.webp", alt: { en: "Still from Open Disc Wormhole", es: "Fotograma de Open Disc Wormhole" } },
        { src: "projectsimages/opendisc4.webp", alt: { en: "Still from Open Disc Wormhole", es: "Fotograma de Open Disc Wormhole" } }
      ],
      pieces: []
    },
    {
      id: "speculative-greenhouse",
      thumb: "projectsimages/thumbs/speculative-greenhouse.webp",   // miniatura de la tabla
      year: "2024",
      category: "individual",
      title: { en: "Model of a speculative greenhouse for fossil plants", es: "Modelo especulativo de un invernadero para plantas fósiles" },
      keywords: { en: "Glass // Lomas // Extinction", es: "Vidrio // Lomas // Extinción" },
      long: {
        en: "Model of a speculative greenhouse for fossilized species. The piece brings together eight glass engravings of plant species that inhabit the Lomas de Carabayllo in Lima, Peru. Each of them appears on the walls of the model as the only remnant of species that could disappear from their territory at any time.",
        es: "Maqueta de un invernadero especulativo para especies fosilizadas. La pieza reúne ocho grabados en vidrio de especies vegetales que habitan las Lomas de Carabayllo en Lima, Perú. Cada una aparece en las paredes de la maqueta como el único vestigio de especies que podrían desaparecer de su territorio en cualquier momento."
      },
      credits: {
        place:     { en: "Beca Cobertizo, Cobertizo Art Residency, Jilotepec (MX)", es: "Beca Cobertizo, Residencia de Arte Cobertizo, Jilotepec (MX)" },
        exhibited: { en: "Before memories, after dreams, Videoakt Bienal de Arte y Nuevos Medios, Lima (PE), 2026", es: "Before memories, after dreams, Videoakt Bienal de Arte y Nuevos Medios, Lima (PE), 2026" }
      },
      links: [],
      videos: [],
      images: [],
      pieces: [
        {
          title: { en: "Model of a speculative greenhouse for fossil plants", es: "Modelo especulativo de un invernadero para plantas fósiles" },
          year: "2024",
          medium: { en: "Installation. Hand-engraved glass", es: "Instalación. Vidrio grabado a mano" },
          text: { en: "", es: "" },
          videos: [],
          images: [
            { src: "projectsimages/greenhouse1.webp", alt: { en: "Glass greenhouse model among plants", es: "Maqueta de invernadero de vidrio entre plantas" } },
            { src: "projectsimages/greenhouse2.webp", alt: { en: "Installation view at Cobertizo residency", es: "Vista de la instalación en la residencia Cobertizo" } },
            { src: "projectsimages/greenhouse3.webp", alt: { en: "Glass greenhouse model", es: "Maqueta de invernadero de vidrio" } }
          ]
        },
        {
          title: { en: "Untitled", es: "Sin título" },
          year: "2024",
          medium: { en: "Beca Cobertizo, Jilotepec (MX)", es: "Beca Cobertizo, Jilotepec (MX)" },
          text: { en: "", es: "" },
          videos: [],
          images: [
            { src: "projectsimages/greenhouse4.webp", alt: { en: "Drawing of a landscape", es: "Dibujo de un paisaje" } },
            { src: "projectsimages/greenhouse5.webp", alt: { en: "Drawing", es: "Dibujo" } }
          ]
        }
      ]
    },
    {
      id: "micelia-espacio",
      thumb: "projectsimages/thumbs/micelia-espacio.webp",   // miniatura de la tabla
      year: "2023–2024",
      category: "mediation",
      title: { en: "Micelia Espacio", es: "Micelia Espacio" },
      keywords: { en: "Self-managed space // Curation // Lima", es: "Espacio autogestionado // Curaduría // Lima" },
      long: {
        en: "Micelia Espacio was a self-managed space for the exploration and dissemination of cultural and artistic projects with a transdisciplinary, intersectional and non-exceptionalist approach. Its aim was to be a cultural point that facilitates exchange and dialogue, open to anyone interested in contemporary art. Micelia was founded by Geraldine Santillana and Sofía Sotomayor in September 2023 in Cercado de Lima, in the center of the capital of Peru.\n\nProgramming included the group exhibitions Habitar (2023), with 17 young artists, portfolio presentations and workshops, and De[color]ar (2024), both curated by Colectivo Micelia.",
        es: "Micelia Espacio fue un espacio autogestionado para la exploración y difusión de proyectos culturales y artísticos con un enfoque transdisciplinario, interseccional y no excepcionalista. Su objetivo fue ser un punto cultural que facilite el intercambio y el diálogo, abierto a cualquier persona interesada en el arte contemporáneo. Micelia fue fundado por Geraldine Santillana y Sofía Sotomayor en septiembre de 2023 en el Cercado de Lima, en el centro de la capital del Perú.\n\nSu programación incluyó las exposiciones colectivas Habitar (2023), con 17 artistas jóvenes, presentaciones de portafolio y talleres, y De[color]ar (2024), ambas curadas por Colectivo Micelia."
      },
      credits: {
        medium: { en: "Curatorial project, cultural management", es: "Proyecto curatorial, gestión cultural" },
        team:   { en: "Colectivo Micelia: Geraldine Santillana and Sofía Sotomayor", es: "Colectivo Micelia: Geraldine Santillana y Sofía Sotomayor" },
        place:  { en: "Cercado de Lima (PE)", es: "Cercado de Lima (PE)" }
      },
      links: [
        { label: { en: "Instagram @micelia.espacio", es: "Instagram @micelia.espacio" }, url: "https://www.instagram.com/micelia.espacio/" }
      ],
      videos: [],
      images: [
        { src: "projectsimages/micelia1.webp", alt: { en: "Event at Micelia Espacio", es: "Actividad en Micelia Espacio" }, caption: { en: "HABITAR (2023). Group exhibition of 17 young artists, portfolio presentations and workshops, curated by Colectivo Micelia", es: "HABITAR (2023). Exposición colectiva de 17 artistas jóvenes, presentaciones de portafolio y talleres, curada por Colectivo Micelia" } }
      ],
      pieces: []
    },
    {
      id: "aleaciones-vivas",
      thumb: "projectsimages/thumbs/aleaciones-vivas.webp",   // miniatura de la tabla
      year: "2022",
      category: "collective",
      title: { en: "Aleaciones vivas", es: "Aleaciones vivas" },
      keywords: { en: "Copper // Heavy metals // Contagion", es: "Cobre // Metales pesados // Contagio" },
      long: {
        en: "Aleaciones vivas is an installation-based proposal that stems from plant species capable of surviving high concentrations of heavy metals (copper, manganese, iron and aluminum) around a decommissioned mine in the province of Piura, as researched in the thesis by Jean Zapata Valladolid. Could these plants be the offspring of an apparent contagion between the industrial and the natural? The boundaries between the natural and the artificial begin to blur, with pollution inevitably understood as a collaboration between materials, resulting in the impossibility of erasing its trace.\n\nThe project was developed within the framework of the first CELSA competition organized by the Faculty of Art and Design at PUCP and sponsored by CELSA, a company specializing in copper electrical conductors.",
        es: "Aleaciones vivas es una propuesta instalativa que parte de especies vegetales capaces de sobrevivir a altas concentraciones de metales pesados (cobre, manganeso, hierro y aluminio) alrededor de una mina cerrada en la provincia de Piura, según la tesis de Jean Zapata Valladolid. ¿Podrían estas plantas ser descendientes de un aparente contagio entre lo industrial y lo natural? Los límites entre lo natural y lo artificial empiezan a difuminarse, y la contaminación se entiende inevitablemente como una colaboración entre materiales, lo que hace imposible borrar su huella.\n\nEl proyecto se desarrolló en el marco del primer concurso CELSA organizado por la Facultad de Arte y Diseño de la PUCP y auspiciado por CELSA, empresa especializada en conductores eléctricos de cobre."
      },
      credits: {
        medium:    { en: "Installation, variable dimensions. Electroformed copper wire sculpture, light table, resin, electroforming liquid", es: "Instalación, medidas variables. Escultura de alambre de cobre electroformado, mesa de luz, resina, líquido de electroformado" },
        team:      { en: "Colectivo Micelia: Geraldine Santillana and Sofía Sotomayor", es: "Colectivo Micelia: Geraldine Santillana y Sofía Sotomayor" },
        exhibited: { en: "Tres Canteras Jóvenes Valores, Galería Forum, Lima (PE), 2023", es: "Tres Canteras Jóvenes Valores, Galería Forum, Lima (PE), 2023" }
      },
      links: [],
      videos: [],
      images: [],
      pieces: [
        {
          title: { en: "Pteridium Cuprum", es: "Pteridium Cuprum" },
          year: "2023",
          medium: { en: "Electroformed copper wire and plastic sculpture, 25 × 25 × 55 cm", es: "Escultura de alambre de cobre electroformado y plástico, 25 × 25 × 55 cm" },
          text: { en: "Tres Canteras, Galería Forum, Lima (PE).", es: "Tres Canteras, Galería Forum, Lima (PE)." },
          videos: [],
          images: [
            { src: "projectsimages/aleaciones1.webp", alt: { en: "Copper plant sculpture on a light table", es: "Escultura vegetal de cobre sobre mesa de luz" } },
            { src: "projectsimages/aleaciones-pteridium2.webp", alt: { en: "Pteridium Cuprum, copper fern sculpture on an acrylic plate", es: "Pteridium Cuprum, escultura de helecho de cobre sobre una placa de acrílico" } },
            { src: "projectsimages/aleaciones-pteridium1.webp", alt: { en: "Pteridium Cuprum seen from the side, above the light table", es: "Pteridium Cuprum vista de lado, sobre la mesa de luz" } }
          ]
        },
        {
          title: { en: "Espécimen I, II, III, IV", es: "Espécimen I, II, III, IV" },
          year: "2023",
          medium: { en: "4 resin plates, electroformed copper and handmade vegetable paper, 23 × 28 cm", es: "4 placas de resina, cobre electroformado y papel vegetal artesanal, 23 × 28 cm" },
          text: { en: "Tres Canteras, Galería Forum, Lima (PE).", es: "Tres Canteras, Galería Forum, Lima (PE)." },
          videos: [],
          images: [
            { src: "projectsimages/aleaciones2.webp", alt: { en: "Resin plates on a light table", es: "Placas de resina sobre mesa de luz" } },
            { src: "projectsimages/aleaciones3.webp", alt: { en: "Espécimen, resin plate with copper", es: "Espécimen, placa de resina con cobre" } },
            { src: "projectsimages/aleaciones4.webp", alt: { en: "Detail of electroformed copper plant", es: "Detalle de planta de cobre electroformado" } },
            { src: "projectsimages/aleaciones5.webp", alt: { en: "Espécimen on a light table", es: "Espécimen sobre mesa de luz" } }
          ]
        },
        {
          title: { en: "Process documentation", es: "Documentación de proceso" },
          year: "",
          medium: { en: "", es: "" },
          text: {
            en: "Each plant is capable of absorbing high levels of heavy metals near the closed mine in Piura, Peru. The species were selected from Jean Zapata-Valladolid’s thesis: Contenido de metales pesados en vegetación alrededor de una mina cerrada en la región Piura (2019).",
            es: "Cada planta es capaz de absorber altos niveles de metales pesados cerca de la mina cerrada en Piura, Perú. Las especies fueron seleccionadas de la tesis de Jean Zapata-Valladolid: Contenido de metales pesados en vegetación alrededor de una mina cerrada en la región Piura (2019)."
          },
          videos: [],
          images: [
            { src: "projectsimages/aleaciones6.webp", alt: { en: "Photographs of the selected plant species", es: "Fotografías de las especies vegetales seleccionadas" } },
            { src: "projectsimages/aleaciones-proc2.webp", alt: { en: "Copper wires growing crystals in a blue solution", es: "Alambres de cobre formando cristales en una solución azul" }, caption: { en: "Copper wires immersed in liquid for electroforming, a technique used for jewelry", es: "Alambres de cobre sumergidos en líquido para electroformado, una técnica usada en joyería" } },
            { src: "projectsimages/aleaciones-proc1.webp", alt: { en: "Black wire roots in a tray with blue crystals", es: "Raíces de alambre negro en una bandeja con cristales azules" } },
            { src: "projectsimages/aleaciones-proc3.webp", alt: { en: "Flowers covered with electroformed copper", es: "Flores cubiertas de cobre electroformado" } },
            { src: "projectsimages/aleaciones-proc4.webp", alt: { en: "Fern hanging over a container of blue solution", es: "Helecho colgando sobre un recipiente con solución azul" } },
            { src: "projectsimages/aleaciones-papel1.webp", alt: { en: "Bowl of green pulp made from plant remains", es: "Bol con pulpa verde hecha de restos vegetales" }, caption: { en: "Handmade paper with plant remains and copper", es: "Papel artesanal con restos vegetales y cobre" } },
            { src: "projectsimages/aleaciones-papel2.webp", alt: { en: "Sheet of handmade paper", es: "Hoja de papel artesanal" } },
            { src: "projectsimages/aleaciones-papel3.webp", alt: { en: "Close-up of the handmade paper texture", es: "Primer plano de la textura del papel artesanal" } }
          ]
        }
      ]
    },
    {
      id: "objetos-tecnofuturos",
      thumb: "projectsimages/thumbs/objetos-tecnofuturos.webp",   // miniatura de la tabla
      year: "2022",
      category: "individual",
      title: { en: "Objetos Tecnofuturos", es: "Objetos Tecnofuturos" },
      keywords: { en: "Technology // Site-specific // Planned obsolescence", es: "Tecnología // Site-specific // Obsolescencia programada" },
      long: {
        en: "Objetos Tecnofuturos is an artistic research project involving an intervention in public space with analog televisions that occupy the future Ancón Industrial Park (PIA) and Inca Garcilaso de la Vega Avenue (old Wilson Avenue) in the center of Lima. The televisions, awaiting the analog blackout, broadcast a video collage about the future of the area in Ancón and the past of the avenue in Cercado de Lima.\n\nThe project proposes a fictional-technological network between both spaces through three axes: geological, political and medial (matter, production and time). It seeks to unravel the material dialogues between a technology reduced to merchandise, the analog television, and a territory guided by a promise of modernity, both destined for a planned obsolescence mediated by the technological object.\n\nThe installation brings together three pieces in a warehouse in Zapallal, Lima.",
        es: "Objetos Tecnofuturos es una investigación artística que implica una intervención en el espacio público con televisores analógicos que ocupan el futuro Parque Industrial de Ancón (PIA) y la avenida Inca Garcilaso de la Vega (antigua avenida Wilson) en el centro de Lima. Los televisores, a la espera del apagón analógico, transmiten un videocollage sobre el futuro de la zona en Ancón y el pasado de la avenida en el Cercado de Lima.\n\nEl proyecto propone una red ficcional-tecnológica entre ambos espacios a través de tres ejes: geológico, político y medial (materia, producción y tiempos). Busca desentrañar los diálogos materiales entre una tecnología reducida a mercancía, el televisor analógico, y un territorio guiado por una promesa de modernidad, ambos destinados a una obsolescencia programada mediada por el objeto tecnológico.\n\nLa instalación reúne tres piezas en un almacén en Zapallal, Lima."
      },
      credits: {
        medium:    { en: "Site-specific installation, video, public-space intervention", es: "Instalación site-specific, video, intervención en el espacio público" },
        place:     { en: "Ancón, Cercado de Lima and Zapallal, Lima (PE)", es: "Ancón, Cercado de Lima y Zapallal, Lima (PE)" },
        exhibited: { en: "Exposición de egresados, Centro Cultural PUCP (2022); Alarakoso Flow, Steez House (2024). Lima (PE)", es: "Exposición de egresados, Centro Cultural PUCP (2022); Alarakoso Flow, Steez House (2024). Lima (PE)" },
        note:      { en: "Bachelor thesis, PUCP", es: "Tesis de bachillerato, PUCP" }
      },
      links: [
        { label: { en: "Bachelor thesis (PUCP repository)", es: "Tesis de bachillerato (repositorio PUCP)" }, url: "http://hdl.handle.net/20.500.12404/23079" }
      ],
      videos: [ { url: "https://vimeo.com/900271687" } ],
      images: [
        { src: "projectsimages/ot-hangar1.webp", alt: { en: "Warehouse in Zapallal at night", es: "Almacén en Zapallal de noche" }, caption: { en: "Warehouse in Zapallal, Lima, where the installation took place", es: "Almacén en Zapallal, Lima, donde se montó la instalación" } },
        { src: "projectsimages/tecnofuturos3.webp", alt: { en: "Analog television and electronic waste", es: "Televisor analógico y residuos electrónicos" } },
        { src: "projectsimages/ot-pucp.webp", alt: { en: "Televisions, stones and cables on the floor under a wall screen", es: "Televisores, piedras y cables en el piso bajo una pantalla en la pared" }, caption: { en: "Exposición de egresados, Centro Cultural PUCP, Lima (PE), 2022", es: "Exposición de egresados, Centro Cultural PUCP, Lima (PE), 2022" } }
      ],
      pieces: [
        {
          title: { en: "Sites", es: "Sitios" },
          year: "2021",
          medium: { en: "Field research, maps, found objects", es: "Investigación de campo, mapas, objetos encontrados" },
          text: {
            en: "Two spaces connected by a fictional-technological network: the future Ancón Industrial Park, a promise of modernity still in the making on the northern edge of Lima, and Inca Garcilaso de la Vega Avenue (old Wilson Avenue), once the center of the city's electronics trade. Both are suspended in time: a future in scale model and a frustrated past.",
            es: "Dos espacios conectados por una red ficcional-tecnológica: el futuro Parque Industrial de Ancón, una promesa de modernidad aún en construcción en el extremo norte de Lima, y la avenida Inca Garcilaso de la Vega (antigua avenida Wilson), que fue el centro del comercio de electrónica de la ciudad. Ambos quedan congelados en el tiempo: un futuro en maqueta y un pasado frustrado."
          },
          videos: [],
          images: [
            { src: "projectsimages/ot-mapa.webp", alt: { en: "Map of Lima locating Ancón and Wilson Avenue", es: "Mapa de Lima con Ancón y la avenida Wilson" }, caption: { en: "Ancón Industrial Park and Wilson Avenue, Lima", es: "Parque Industrial de Ancón y avenida Wilson, Lima" } },
            { src: "projectsimages/ot-sitio-ancon.webp", alt: { en: "Satellite view of the Ancón site", es: "Vista satelital del terreno en Ancón" }, caption: { en: "Future Ancón Industrial Park", es: "Futuro Parque Industrial de Ancón" } },
            { src: "projectsimages/ot-sitio-collage.webp", alt: { en: "Research map of Wilson Avenue with archival images", es: "Mapa de investigación de la avenida Wilson con imágenes de archivo" }, caption: { en: "Research map of Wilson Avenue, with archival photographs of the area", es: "Mapa de investigación de la avenida Wilson, con fotografías de archivo de la zona" } },
            { src: "projectsimages/ot-parlante1.webp", alt: { en: "Speaker found in Puente Piedra", es: "Parlante encontrado en Puente Piedra" }, caption: { en: "Speaker found in Puente Piedra (2021)", es: "Parlante encontrado en Puente Piedra (2021)" } },
            { src: "projectsimages/ot-parlante2.webp", alt: { en: "3D scan of the found speaker", es: "Escaneo 3D del parlante encontrado" }, caption: { en: "3D scan of the found speaker", es: "Escaneo 3D del parlante encontrado" } }
          ]
        },
        {
          title: { en: "Site interventions", es: "Intervenciones en el sitio" },
          year: "2021",
          medium: { en: "Analog televisions in public space, videos, 34’’ each", es: "Televisores analógicos en el espacio público, videos, 34’’ cada uno" },
          text: {
            en: "Analog televisions installed in the future Ancón Industrial Park (Ancón, Lima) and on Inca Garcilaso de la Vega Avenue, old Wilson Avenue (Centro de Lima), awaiting the analog blackout.",
            es: "Televisores analógicos instalados en el futuro Parque Industrial de Ancón (Ancón, Lima) y en la avenida Inca Garcilaso de la Vega, antigua avenida Wilson (Centro de Lima), a la espera del apagón analógico."
          },
          videos: [ { url: "https://vimeo.com/900020675" } ],
          images: [
            { src: "projectsimages/ot-intervencion-ancon.webp", alt: { en: "Television in the Ancón desert", es: "Televisor en el desierto de Ancón" }, caption: { en: "Ancón Future Industrial Park", es: "Futuro Parque Industrial de Ancón" } },
            { src: "projectsimages/tecnofuturos4.webp", alt: { en: "Analog television in the future Ancón Industrial Park", es: "Televisor analógico en el futuro Parque Industrial de Ancón" } },
            { src: "projectsimages/tecnofuturos5.webp", alt: { en: "Analog television on Inca Garcilaso de la Vega Avenue", es: "Televisor analógico en la avenida Inca Garcilaso de la Vega" }, caption: { en: "Inca Garcilaso de la Vega Avenue", es: "Avenida Inca Garcilaso de la Vega" } }
          ]
        },
        {
          title: { en: "Diagrams", es: "Diagramas" },
          year: "2022",
          medium: { en: "Digital drawings", es: "Dibujos digitales" },
          text: {
            en: "Diagrams that map the network between objects and spaces: each analog television and electronic component is linked to one of the two sites. The unfolded box templates later became the printed boxes of Exportaciones sedimentarias. Developed from conversations with students from other disciplines.",
            es: "Diagramas que trazan la red entre objetos y espacios: cada televisor analógico y componente electrónico se vincula con uno de los dos sitios. Las plantillas de cajas desplegadas se convirtieron luego en las cajas impresas de Exportaciones sedimentarias. Desarrollados a partir de conversaciones con estudiantes de otras especialidades."
          },
          videos: [],
          images: [
            { src: "projectsimages/ot-diagrama2.webp", alt: { en: "Diagram linking objects and spaces", es: "Diagrama que vincula objetos y espacios" }, caption: { en: "Object 1 / Space 1, Object 2 / Space 2", es: "Objeto 1 / Espacio 1, Objeto 2 / Espacio 2" } },
            { src: "projectsimages/ot-diagrama3.webp", alt: { en: "Diagram with two televisions", es: "Diagrama con dos televisores" } },
            { src: "projectsimages/ot-caja1.webp", alt: { en: "Unfolded box with a map of images", es: "Caja desplegada con un mapa de imágenes" } },
            { src: "projectsimages/ot-caja2.webp", alt: { en: "Unfolded box with a speculative diagram", es: "Caja desplegada con un diagrama especulativo" } },
            { src: "projectsimages/ot-caja3.webp", alt: { en: "Unfolded box with a speculative diagram", es: "Caja desplegada con un diagrama especulativo" } }
          ]
        },
        {
          title: { en: "Cartografía en circuito cerrado", es: "Cartografía en circuito cerrado" },
          year: "2022",
          medium: { en: "Installation. Analog televisions and electronic waste", es: "Instalación. Televisores analógicos y residuos electrónicos" },
          text: {
            en: "Analog televisions and electronic waste in a cartographic arrangement of the intervened spaces: Ancón Industrial Park and Wilson Avenue.",
            es: "Televisores analógicos y residuos electrónicos en una disposición cartográfica de los espacios intervenidos: el Parque Industrial de Ancón y la avenida Wilson."
          },
          videos: [],
          images: [
            { src: "projectsimages/ot-carto5.webp", alt: { en: "Analog televisions on rubble", es: "Televisores analógicos sobre escombros" } },
            { src: "projectsimages/tecnofuturos2.webp", alt: { en: "Installation in the warehouse in Zapallal", es: "Instalación en el almacén de Zapallal" } },
            { src: "projectsimages/ot-carto2.webp", alt: { en: "Televisions and stones on the warehouse floor", es: "Televisores y piedras en el piso del almacén" } },
            { src: "projectsimages/ot-carto3.webp", alt: { en: "Televisions among paper reels", es: "Televisores entre bobinas de papel" } },
            { src: "projectsimages/ot-carto4.webp", alt: { en: "Televisions and rubble by the warehouse door", es: "Televisores y escombros junto a la puerta del almacén" } },
            { src: "projectsimages/ot-carto1.webp", alt: { en: "Detail of televisions and cables", es: "Detalle de televisores y cables" } },
            { src: "projectsimages/ot-carto6.webp", alt: { en: "Television in front of the projection", es: "Televisor frente a la proyección" } }
          ]
        },
        {
          title: { en: "Espectro infinito", es: "Espectro infinito" },
          year: "2022",
          medium: { en: "Video essay, 1’12’’, projected on trucks inside the warehouse", es: "Videoensayo, 1’12’’, proyectado sobre camiones dentro del almacén" },
          text: {
            en: "A video essay about the intervened spaces: the future Ancón Industrial Park and the historical past of Wilson Avenue.",
            es: "Un videoensayo sobre los espacios intervenidos: el futuro Parque Industrial de Ancón y el pasado histórico de la avenida Wilson."
          },
          videos: [ { url: "https://vimeo.com/900021334" } ],
          images: [
            { src: "projectsimages/ot-espectro1.webp", alt: { en: "Projection on a truck inside the warehouse", es: "Proyección sobre un camión dentro del almacén" } },
            { src: "projectsimages/ot-espectro2.webp", alt: { en: "Truck with projection", es: "Camión con proyección" } },
            { src: "projectsimages/ot-espectro3.webp", alt: { en: "Projection and televisions", es: "Proyección y televisores" } },
            { src: "projectsimages/ot-espectro4.webp", alt: { en: "Projection on the side of a truck", es: "Proyección en el costado de un camión" } },
            { src: "projectsimages/ot-espectro5.webp", alt: { en: "Trucks inside the warehouse", es: "Camiones dentro del almacén" } }
          ]
        },
        {
          title: { en: "Exportaciones sedimentarias", es: "Exportaciones sedimentarias" },
          year: "2022",
          medium: { en: "Print on corrugated cardboard, acrylic box, electronic waste, resin and stone", es: "Impresión sobre cartón corrugado, caja de acrílico, residuos electrónicos, resina y piedra" },
          text: {
            en: "Composed of four boxes: an unfolded box that maps the history of technological advertising on Wilson Avenue, two boxes with speculative diagrams, and an acrylic box with the map of the intervened places, housing a resin stone inside.",
            es: "Compuesta por cuatro cajas: una caja desplegada que traza un mapa histórico de la publicidad tecnológica en la avenida Wilson, dos cajas con diagramas especulativos y una caja de acrílico con el mapa de los lugares intervenidos, que alberga una piedra de resina en su interior."
          },
          videos: [],
          images: [
            { src: "projectsimages/ot-export4.webp", alt: { en: "Boxes on steel tables among paper reels", es: "Cajas sobre mesas de acero entre bobinas de papel" } },
            { src: "projectsimages/ot-export1.webp", alt: { en: "Unfolded box among paper reels", es: "Caja desplegada entre bobinas de papel" }, caption: { en: "Box 1. Unfolded box", es: "Caja 1. Caja desplegada" } },
            { src: "projectsimages/ot-export2.webp", alt: { en: "Unfolded box detail", es: "Detalle de la caja desplegada" } },
            { src: "projectsimages/ot-export3.webp", alt: { en: "Map of technological advertising on Wilson Avenue", es: "Mapa de la publicidad tecnológica en la avenida Wilson" } },
            { src: "projectsimages/ot-export5.webp", alt: { en: "Boxes with speculative diagrams", es: "Cajas con diagramas especulativos" }, caption: { en: "Boxes 2 and 3. Speculative diagrams", es: "Cajas 2 y 3. Diagramas especulativos" } },
            { src: "projectsimages/tecnofuturos7.webp", alt: { en: "Cardboard box with speculative diagrams", es: "Caja de cartón con diagramas especulativos" } },
            { src: "projectsimages/ot-export6.webp", alt: { en: "Acrylic box among paper reels", es: "Caja de acrílico entre bobinas de papel" }, caption: { en: "Box 4. Acrylic box with the map of the intervened places", es: "Caja 4. Caja de acrílico con el mapa de los lugares intervenidos" } },
            { src: "projectsimages/ot-export7.webp", alt: { en: "Acrylic box with the resin stone inside", es: "Caja de acrílico con la piedra de resina dentro" } },
            { src: "projectsimages/ot-export8.webp", alt: { en: "Resin stone with electronic waste", es: "Piedra de resina con residuos electrónicos" } },
            { src: "projectsimages/tecnofuturos8.webp", alt: { en: "Stone, resin and electronic waste", es: "Piedra, resina y residuos electrónicos" } }
          ]
        }
      ]
    },
    {
      id: "ecosistemas-minerales",
      thumb: "projectsimages/thumbs/ecosistemas-minerales.webp",   // miniatura de la tabla
      year: "2020",
      category: "individual",
      title: { en: "Ecosistemas Minerales", es: "Ecosistemas Minerales" },
      keywords: { en: "Silicon // Non-living beings // Matter", es: "Silicio // Seres no vivos // Materia" },
      long: {
        en: "Faced with a cybermedia context, in which the sophistication of technology enters human life, it is necessary to rethink the role of the technological components that surround us as part of a complex system beyond their use. These, in turn, could act as catalysts for sustainable thinking between human and non-human agencies. Silicon is the central axis of this project, an installation based on the relationships generated from the raw material and as technology. Matter expands between woven sediments, whispers in code between circuits and rocks, and reappears as an invading agent in our body.\n\nFrom the dust in our flesh come minerals that return to the earth. The layers settle and return to our hands transformed into technological matter. What if what moves us is nothing more than the collaboration of these agents in deep strata that pulsate under our skin?\n\nA virtual installation made during the pandemic, composed of four pieces: a 3D visualization, two sensors made with Arduino, an artbook and a series of four posters.",
        es: "Frente a un contexto de cybermedia, en el que la sofisticación de la tecnología ingresa en la vida humana, es necesario repensar el rol de los componentes tecnológicos que nos rodean como parte de un sistema complejo más allá de su utilización. Estos, a su vez, apuntarían a funcionar como catalizadores para un pensamiento sostenible entre agencias humanas y no humanas. El silicio se posiciona como el eje central de este proyecto, una instalación a partir de las relaciones generadas desde la materia en bruto y como tecnología. La materia se expande entre sedimentos tejidos, susurra en código entre circuitos y rocas, y reaparece como un agente invasor en nuestro cuerpo.\n\nDel polvo de nuestra carne surgen minerales que regresan a la tierra. Las capas se asientan y vuelven a nuestras manos transformadas en materia tecnológica. ¿Y si lo que nos mueve no fuera más que la colaboración de estos agentes en estratos profundos que pulsan bajo nuestra piel?\n\nUna instalación virtual realizada durante la pandemia, compuesta por cuatro piezas: una visualización 3D, dos sensores armados con Arduino, un libro de artista y una serie de cuatro afiches."
      },
      credits: {
        medium:    { en: "Virtual installation: 3D model, Arduino circuits, artbook, posters", es: "Instalación virtual: modelo 3D, circuitos Arduino, libro de artista, afiches" },
        exhibited: { en: "TRAKL/ACERO, Trakl, Lima (PE), 2022", es: "TRAKL/ACERO, Trakl, Lima (PE), 2022" }
      },
      links: [
        { label: { en: "3D model on Sketchfab", es: "Modelo 3D en Sketchfab" }, url: "https://sketchfab.com/3d-models/ecosistemas-minerales-2020-instalacion-da92ee2e6c9542e2a7a5c6ef29f5a9d7" },
        { label: { en: "Si 14 on Issuu", es: "Si 14 en Issuu" }, url: "https://issuu.com/geraldinesantillana/docs/si_14_23a25a382f0c96" }
      ],
      videos: [],
      images: [
        { src: "projectsimages/eco-diagrama.webp", alt: { en: "Diagram of the four pieces of the installation", es: "Diagrama de las cuatro piezas de la instalación" }, caption: { en: "The four pieces of the installation", es: "Las cuatro piezas de la instalación" } }
      ],
      pieces: [
        {
          title: { en: "3D visualization", es: "Visualización 3D" },
          year: "2020",
          medium: { en: "Virtual installation, 3D model", es: "Instalación virtual, modelo 3D" },
          text: {
            en: "The complete installation, built as a 3D model during the pandemic. Drag to move around the space.",
            es: "La instalación completa, construida como modelo 3D durante la pandemia. Arrastra para recorrer el espacio."
          },
          videos: [ { url: "https://sketchfab.com/3d-models/ecosistemas-minerales-2020-instalacion-da92ee2e6c9542e2a7a5c6ef29f5a9d7", title: { en: "Ecosistemas minerales (2020). 3D model, Sketchfab", es: "Ecosistemas minerales (2020). Modelo 3D, Sketchfab" } } ],
          images: [
            { src: "projectsimages/eco-3d-1.webp", alt: { en: "Render of the virtual installation", es: "Render de la instalación virtual" } },
            { src: "projectsimages/eco-3d-2.webp", alt: { en: "Render of the virtual installation with posters", es: "Render de la instalación virtual con afiches" } }
          ]
        },
        {
          title: { en: "Girasol y Theremin", es: "Girasol y Theremin" },
          year: "2020",
          medium: { en: "Two Arduino circuits and projection of the microscopic view of minerals containing silicon. 15 × 15 × 10 cm and 20 × 15 × 10 cm", es: "Dos circuitos Arduino y proyección de la vista microscópica de minerales que contienen silicio. 15 × 15 × 10 cm y 20 × 15 × 10 cm" },
          text: {
            en: "A pair of light-sensitive Arduino sensors, built from open tutorials shared online: one emits sound, the other follows the light like a solar panel. Both react to videos of the microscopic image of silicon minerals, distorted through code. Technological silicon in the Arduino and raw silicon in the image hold an intimate conversation in a language only the sensors can read.",
            es: "Un par de sensores Arduino sensibles a la luz, construidos a partir de tutoriales abiertos compartidos en internet: uno emite sonido y el otro sigue la luz como un panel solar. Ambos reaccionan a videos de la imagen microscópica de minerales de silicio, distorsionada a través del código. El silicio tecnológico del Arduino y el silicio en bruto de la imagen sostienen una conversación íntima en un lenguaje que solo los sensores pueden leer."
          },
          videos: [ { url: "https://youtu.be/LsNO2GLnKGw" } ],
          images: [
            { src: "projectsimages/eco-girasol.webp", alt: { en: "Girasol, Arduino sensor with projection", es: "Girasol, sensor Arduino con proyección" } },
            { src: "projectsimages/eco-theremin.webp", alt: { en: "Theremin, Arduino sensor with projection", es: "Theremin, sensor Arduino con proyección" } }
          ]
        },
        {
          title: { en: "Si 14", es: "Si 14" },
          year: "2020",
          medium: { en: "Artbook with diagrams and visual results of the project, 20 × 20 cm", es: "Libro de artista con diagramas y resultados visuales del proyecto, 20 × 20 cm" },
          text: {
            en: "The non-human narratives of the project, gathered in a publication.",
            es: "Las narrativas no humanas del proyecto, reunidas en una publicación."
          },
          videos: [],
          images: [
            { src: "projectsimages/eco-si14-1.webp", alt: { en: "Open pages of the artbook Si 14", es: "Páginas abiertas del libro Si 14" } },
            { src: "projectsimages/eco-si14-2.webp", alt: { en: "Pages of Si 14", es: "Páginas de Si 14" } }
          ],
          links: []
        },
        {
          title: { en: "S/T", es: "S/T" },
          year: "2020",
          medium: { en: "Vinyl printing on transparent mica, 87 × 50 cm", es: "Impresión en vinilo sobre mica transparente, 87 × 50 cm" },
          text: {
            en: "Four posters that propose silicon as an infectious agent: Expedition/Navigation, Extraction/Contagion, Invasion/Replication, Liberation.",
            es: "Cuatro afiches que proponen el silicio como un agente infeccioso: Expedición/Navegación, Extracción/Contagio, Invasión/Replicación, Liberación."
          },
          videos: [],
          images: [
            { src: "projectsimages/eco-trakl1.webp", alt: { en: "Four posters hanging in a dark room at Trakl", es: "Cuatro afiches colgados en una sala oscura en Trakl" }, caption: { en: "TRAKL/ACERO, Trakl, Lima (PE), 2022", es: "TRAKL/ACERO, Trakl, Lima (PE), 2022" } },
            { src: "projectsimages/eco-trakl2.webp", alt: { en: "Two posters hanging from clips", es: "Dos afiches colgados con pinzas" } },
            { src: "projectsimages/eco-afiche1.webp", alt: { en: "Poster Expedition/Navigation", es: "Afiche Expedición/Navegación" }, caption: { en: "Expedition/Navigation", es: "Expedición/Navegación" } },
            { src: "projectsimages/eco-afiche2.webp", alt: { en: "Poster Extraction/Contagion", es: "Afiche Extracción/Contagio" }, caption: { en: "Extraction/Contagion", es: "Extracción/Contagio" } },
            { src: "projectsimages/eco-afiche3.webp", alt: { en: "Poster Invasion/Replication", es: "Afiche Invasión/Replicación" }, caption: { en: "Invasion/Replication", es: "Invasión/Replicación" } },
            { src: "projectsimages/eco-afiche4.webp", alt: { en: "Poster Liberation", es: "Afiche Liberación" }, caption: { en: "Liberation", es: "Liberación" } }
          ]
        }
      ]
    },
    {
      id: "400-blossoms",
      thumb: "projectsimages/thumbs/400-blossoms.webp",   // miniatura de la tabla
      year: "2020",
      category: "collective",
      title: { en: "400 Blossoms", es: "400 Blossoms" },
      keywords: { en: "Identity // Ecosystem // Technology", es: "Identidad // Ecosistema // Tecnología" },
      long: {
        en: "400 Blossoms is a compilation of 400 YouTube videos from different communities created on the platform: ASMR, makeup, music YouTubers, bondage, animals, reviews and video games, among others. The virtual plane becomes a place where more and more people seek to show themselves and find community. This mapping of performances within alternative spaces shows the non-homogeneity within identities and communities.\n\nHuman nature seeks to relate, interact and communicate constantly with others who share interests, desires or experiences, and technology opened up a new field for this. Change comes from the human ability to adapt and to consolidate alternative spaces, another type of ecosystem formed by technology. Here, the technological resource becomes a space that embraces variations in the construction of human identity.",
        es: "400 Blossoms es una compilación de 400 videos de YouTube de distintas comunidades creadas en la plataforma: ASMR, maquillaje, youtubers musicales, bondage, animales, reseñas y videojuegos, entre otros. El plano virtual se vuelve un lugar en el que cada vez más personas buscan mostrarse y encontrar comunidad. Este mapeo de performances dentro de espacios alternativos muestra la heterogeneidad dentro de las identidades y comunidades.\n\nLa naturaleza humana busca relacionarse, interactuar y comunicarse constantemente con otras personas que comparten intereses, deseos o experiencias, y la tecnología abrió un nuevo campo para ello. El cambio surge de la capacidad humana de adaptarse y de consolidar espacios alternativos, otro tipo de ecosistema formado por la tecnología. Aquí, el recurso tecnológico se vuelve un espacio que acoge variaciones en la construcción de la identidad humana."
      },
      credits: {
        medium: { en: "Video, 59’’", es: "Video, 59’’" },
        team:   { en: "BEVY Colectivo: Yesareth Zorilla, Jimena Laguna, Sofía Sotomayor and Geraldine Santillana", es: "BEVY Colectivo: Yesareth Zorilla, Jimena Laguna, Sofía Sotomayor y Geraldine Santillana" },
        exhibited: { en: "Dissident Bodies, Vol. 1, One Gee in Fog, Geneva (CH)", es: "Dissident Bodies, Vol. 1, One Gee in Fog, Ginebra (CH)" }
      },
      links: [
        { label: { en: "One Gee in Fog: Dissident Bodies", es: "One Gee in Fog: Dissident Bodies" }, url: "https://onegeeinfog.com/expositions/dissident-bodies" }
      ],
      videos: [ { url: "https://www.youtube.com/watch?v=1CfKujsA4Ak" } ],
      images: [
        { src: "projectsimages/blossoms1.webp", alt: { en: "Grid of stills from 400 YouTube videos", es: "Cuadrícula de fotogramas de 400 videos de YouTube" } },
        { src: "projectsimages/blossoms-archivo.webp", alt: { en: "Folder of screenshots collected from YouTube videos", es: "Carpeta de capturas recopiladas de videos de YouTube" }, caption: { en: "Research material: screenshots from the compiled videos", es: "Material de investigación: capturas de los videos compilados" } },
        { src: "projectsimages/blossoms-bevy.webp", alt: { en: "BEVY collage with the text queer identity as a response to the technological", es: "Collage de BEVY con el texto queer identity as a response to the technological" } },
        { src: "projectsimages/blossoms-flyer.webp", alt: { en: "Flyer of Dissident Bodies, Vol. 1 with the artists names on a transparent bag", es: "Flyer de Dissident Bodies, Vol. 1 con los nombres de los artistas sobre una bolsa transparente" }, caption: { en: "Flyer of Dissident Bodies, Vol. 1 at One Gee in Fog, Geneva (CH). Design: Diego Orihuela", es: "Flyer de Dissident Bodies, Vol. 1 en One Gee in Fog, Ginebra (CH). Diseño: Diego Orihuela" } }
      ],
      pieces: []
    },
    {
      id: "orquidarium",
      thumb: "projectsimages/thumbs/orquidarium.webp",   // miniatura de la tabla
      year: "2019",
      category: "individual",
      title: { en: "Orquidarium", es: "Orquidarium" },
      keywords: { en: "Orchids // Beauty // Anthropocentrism", es: "Orquídeas // Belleza // Antropocentrismo" },
      long: {
        en: "The world of orchids becomes a case study to discuss issues such as conservation, beauty and anthropocentrism. Orchids have been objects of contemplation, consumption and reproduction since the beginning of European colonialism, finally becoming exotic objects brought to other territories to be domesticated.\n\nOrquidarium unfolds in three moments: hybridization, conservation and contemplation. Each one shows a form of human control over the orchid, and a way in which the orchid, or what grows on it, escapes that control.",
        es: "El mundo de las orquídeas se convierte en un caso de estudio para discutir temas como la conservación, la belleza y el antropocentrismo. Desde el inicio del colonialismo europeo, las orquídeas han sido objetos de contemplación, consumo y reproducción, hasta convertirse en objetos exóticos llevados a otros territorios para ser domesticados.\n\nOrquidarium se plantea en tres momentos: hibridación, conservación y contemplación. Cada uno muestra una forma de control humano sobre la orquídea, y una manera en que la orquídea, o lo que crece en ella, escapa a ese control."
      },
      credits: {
        medium:    { en: "Installation. Acrylic plates, fungal cultures, paper, surgical tubes and water", es: "Instalación. Placas de acrílico, cultivos de hongos, papel, tubos quirúrgicos y agua" },
        place:     { en: "Painting Specialty project, Pontificia Universidad Católica del Perú, Lima (PE), 2019", es: "Proyecto de la Especialidad de Pintura, Pontificia Universidad Católica del Perú, Lima (PE), 2019" },
        exhibited: { en: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022", es: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022" }
      },
      links: [],
      videos: [ { url: "https://vimeo.com/899276129" } ],
      images: [
        { src: "projectsimages/orq-instalacion.webp", alt: { en: "Orquidarium, installation view", es: "Orquidarium, vista de la instalación" }, caption: { en: "From left to right: genealogy of acrylic plates and surgical tubes, reliquary with acrylic plates, reliquary with a paper orchid covered with agar and fungal cultures", es: "De izquierda a derecha: genealogía de placas de acrílico y tubos quirúrgicos, relicario con placas de acrílico y relicario con una orquídea de papel cubierta de agar y cultivos de hongos" } },
        { src: "projectsimages/orq-instalacion2.webp", alt: { en: "Orquidarium, second installation view", es: "Orquidarium, segunda vista de la instalación" } },
        { src: "projectsimages/orq-reckless1.webp", alt: { en: "Orquidarium at Reckless Galería: reliquary in a wall niche among acrylic orchid plates", es: "Orquidarium en Reckless Galería: relicario en un nicho de la pared entre placas de acrílico con orquídeas" }, caption: { en: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022", es: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022" } },
        { src: "projectsimages/orq-reckless2.webp", alt: { en: "Glass reliquary with the orchid sculpture at Reckless Galería", es: "Relicario de vidrio con la escultura de orquídea en Reckless Galería" } }
      ],
      pieces: [
        {
          title: { en: "Hybridization: genealogy", es: "Hibridación: genealogía" },
          year: "2019",
          medium: { en: "Genealogy of the hybrid orchid Bratonia Kauai's Choice (204 × 105 cm), 11 transparent acrylic plates (21 × 21 × 1.5 cm), surgical tubes, colored ice", es: "Genealogía de la orquídea híbrida Bratonia Kauai's Choice (204 × 105 cm), 11 placas de acrílico transparente (21 × 21 × 1,5 cm), tubos quirúrgicos, hielo de colores" },
          text: {
            en: "A genealogy of the hybrid species Bratonia Kauai's Choice, made of acrylic plates shaped like each parent species. Colored ice melts and runs through surgical tubes until it reaches the hybrid: the need to preserve the shape of the orchid. The failures and drips in the tube system reflect an emancipatory vision against these mechanisms of manipulation.",
            es: "Una genealogía de la especie híbrida Bratonia Kauai's Choice, hecha de placas de acrílico con la forma de cada especie progenitora. El hielo de colores se derrite y recorre tubos quirúrgicos hasta llegar al híbrido: la necesidad de preservar la forma de la orquídea. Las fallas y goteos del sistema de tubos reflejan una visión emancipadora frente a estos mecanismos de manipulación."
          },
          videos: [],
          images: [
            { src: "projectsimages/orq-proceso3.webp", alt: { en: "Genealogy of acrylic plates and surgical tubes", es: "Genealogía de placas de acrílico y tubos quirúrgicos" } },
            { src: "projectsimages/orq-proceso1.webp", alt: { en: "Detail of acrylic plates and tubes", es: "Detalle de placas de acrílico y tubos" } },
            { src: "projectsimages/orq-proceso2.webp", alt: { en: "Detail of surgical tubes with colored water", es: "Detalle de tubos quirúrgicos con agua de color" } },
            { src: "projectsimages/orq-genealogia.webp", alt: { en: "Diagram of the genealogy of Bratonia Kauai's Choice", es: "Diagrama de la genealogía de Bratonia Kauai's Choice" }, caption: { en: "Diagram of the Bratonia Kauai's Choice genealogy", es: "Diagrama de la genealogía de Bratonia Kauai's Choice" } }
          ]
        },
        {
          title: { en: "Conservation: reliquary", es: "Conservación: relicario" },
          year: "2019",
          medium: { en: "Glass and melamine furniture with every hybrid orchid in the genealogy, 125 × 48 × 48 cm", es: "Mueble de vidrio y melamina con cada orquídea híbrida de la genealogía, 125 × 48 × 48 cm" },
          text: {
            en: "The genealogy is accompanied by a reliquary that preserves three frozen species, ready to be acquired.",
            es: "La genealogía va acompañada de un relicario que conserva tres especies congeladas, listas para ser adquiridas."
          },
          videos: [],
          images: [
            { src: "projectsimages/orq-mueble1.webp", alt: { en: "Glass and melamine reliquary with three hybrid orchids", es: "Relicario de vidrio y melamina con tres orquídeas híbridas" } },
            { src: "projectsimages/orq-mueble2.webp", alt: { en: "Detail of the lit reliquary with acrylic orchids", es: "Detalle del relicario iluminado con orquídeas de acrílico" } }
          ]
        },
        {
          title: { en: "Contemplation: paper orchid with mold", es: "Contemplación: orquídea de papel con moho" },
          year: "2019",
          medium: { en: "Aluminum wire and paper sculpture covered with potato dextrose agar and fungal cultures (40 × 20 × 12 cm), in a glass reliquary (65 × 27 × 27 cm)", es: "Escultura de alambre de aluminio y papel cubierta con agar papa dextrosa y cultivos de hongos (40 × 20 × 12 cm), dentro de un relicario de vidrio (65 × 27 × 27 cm)" },
          text: {
            en: "The fungus Botrytis cinerea, an undesirable agent that makes orchids sick, is what forms the beauty of the orchid in this piece: another emancipatory vision in the face of human control.",
            es: "El hongo Botrytis cinerea, un agente indeseable que enferma a las orquídeas, es el que forma la belleza de la orquídea en esta pieza: otra visión emancipadora frente al control humano."
          },
          videos: [],
          images: [
            { src: "projectsimages/orq-escultura-moho.webp", alt: { en: "Paper orchid sculpture with mold", es: "Escultura de orquídea de papel con moho" } },
            { src: "projectsimages/orq-relicario.webp", alt: { en: "Glass reliquary with the paper orchid", es: "Relicario de vidrio con la orquídea de papel" } },
            { src: "projectsimages/orq-detalle2.webp", alt: { en: "Detail of the mold growing on the sculpture", es: "Detalle del moho creciendo sobre la escultura" }, caption: { en: "Process documentation: details", es: "Documentación de proceso: detalles" } },
            { src: "projectsimages/orq-detalle1.webp", alt: { en: "Detail of the mold on the paper petals", es: "Detalle del moho sobre los pétalos de papel" } },
            { src: "projectsimages/orq-petri.webp", alt: { en: "Eight Petri dishes with fungal cultures", es: "Ocho placas de Petri con cultivos de hongos" }, caption: { en: "Process documentation: fungal cultures from fruit mold in Petri dishes with potato dextrose agar", es: "Documentación de proceso: cultivos de hongos a partir del moho de frutas en placas de Petri con agar papa dextrosa" } },
            { src: "projectsimages/orq-petri2.webp", alt: { en: "Petri dishes with fungal cultures on a white shelf", es: "Placas de Petri con cultivos de hongos sobre una repisa blanca" } },
            { src: "projectsimages/orq-dibujo-alambre.webp", alt: { en: "Aluminum wire structure of the sculpture", es: "Estructura de alambre de aluminio de la escultura" }, caption: { en: "Process documentation: aluminum structure", es: "Documentación de proceso: estructura de aluminio" } }
          ]
        }
      ]
    },
    {
      id: "fragile",
      thumb: "projectsimages/thumbs/fragile.webp",   // miniatura de la tabla
      year: "2019",
      category: "individual",
      title: { en: "Fragile", es: "Fragile" },
      keywords: { en: "Romantic love // Fiction // Scenography", es: "Amor romántico // Ficción // Escenografía" },
      long: {
        en: "Fragile focuses on human interrelationships of a romantic nature and the fictions created from them, with an eagerness to tear apart appearances. Here, revealing the mythical aspect of love takes the form of three models of an intimate domestic space.\n\nThe models are photographed with a play of light that suggests three moments of the day as a sequence. Each model sits inside a cardboard box marked “Fragile” and “Handle with care”. The staging is built with a deceptive realism: at first glance the photographs give the impression of a false reality, a fiction that is easy to destroy but solid enough to hold an emotional value.",
        es: "Fragile se centra en las relaciones humanas de carácter romántico y en las ficciones que se crean a partir de ellas, con el afán de desgarrar las apariencias. Aquí, revelar el aspecto mítico del amor toma la forma de tres maquetas de un espacio doméstico íntimo.\n\nLas maquetas se fotografían con un juego de luz que sugiere tres momentos del día como una secuencia. Cada maqueta está dentro de una caja de cartón con las advertencias “Frágil” y “Manipular con cuidado”. La puesta en escena se construye con un realismo engañoso: a primera vista, las fotografías dan la impresión de una realidad falsa, una ficción fácil de destruir pero lo bastante sólida como para contener un valor emocional."
      },
      credits: {
        medium: { en: "Installation. Series of three photographs (120 × 70 cm) and three miniature models of bedrooms inside cardboard boxes (30 × 30 × 40 cm)", es: "Instalación. Serie de tres fotografías (120 × 70 cm) y tres maquetas de dormitorios dentro de cajas de cartón (30 × 30 × 40 cm)" },
        place:  { en: "Painting Specialty project, Pontificia Universidad Católica del Perú, Lima (PE), 2019", es: "Proyecto de la Especialidad de Pintura, Pontificia Universidad Católica del Perú, Lima (PE), 2019" }
      },
      links: [],
      videos: [],
      images: [
        { src: "projectsimages/fragile1.webp", alt: { en: "Three photographs of the models above three closed cardboard boxes", es: "Tres fotografías de las maquetas sobre tres cajas de cartón cerradas" }, caption: { en: "Installation view, PUCP, 2019", es: "Vista de la instalación, PUCP, 2019" } },
        { src: "projectsimages/fragile-caja.webp", alt: { en: "Open cardboard box with a bedroom model inside, in front of its photograph", es: "Caja de cartón abierta con la maqueta de un dormitorio dentro, frente a su fotografía" } },
        { src: "projectsimages/fragile-cajas.webp", alt: { en: "Cardboard boxes marked fragile on a table", es: "Cajas de cartón marcadas como frágiles sobre una mesa" } },
        { src: "projectsimages/fragile-foto3.webp", alt: { en: "Photograph of the bedroom model in morning light", es: "Fotografía de la maqueta del dormitorio con luz de mañana" }, caption: { en: "Photo enlargements on board, 120 × 70 cm", es: "Ampliaciones fotográficas sobre tablero, 120 × 70 cm" } },
        { src: "projectsimages/fragile-foto2.webp", alt: { en: "Photograph of the bedroom model in warm afternoon light", es: "Fotografía de la maqueta del dormitorio con luz cálida de tarde" } },
        { src: "projectsimages/fragile-foto1.webp", alt: { en: "Photograph of the bedroom model at night", es: "Fotografía de la maqueta del dormitorio de noche" } },
        { src: "projectsimages/fragile-proceso.webp", alt: { en: "Unfolded walls and floor of a model with miniature furniture", es: "Paredes y piso desplegados de una maqueta con muebles en miniatura" }, caption: { en: "Process documentation: balsa wood sticks and paper. Making each detail by hand becomes an intimate and real approach to a fictitious and temporary space.", es: "Documentación de proceso: palitos de balsa y papel. Fabricar cada detalle a mano se vuelve una aproximación íntima y real a un espacio ficticio y temporal." } },
        { src: "projectsimages/fragile2.webp", alt: { en: "Detail of the bed in the dark model", es: "Detalle de la cama en la maqueta a oscuras" }, caption: { en: "Additional photographs", es: "Fotografías adicionales" } },
        { src: "projectsimages/fragile3.webp", alt: { en: "Detail of a chair and door in the dark model", es: "Detalle de una silla y una puerta en la maqueta a oscuras" } }
      ],
      pieces: []
    }
  ],

  /* ---------------------------------------------------------
     ARCHIVE
     type: "publication", "diagram" o "notes"
     --------------------------------------------------------- */
  archive: [
    {
      year: "2026",
      type: "publication",
      title: { en: "Interspecies Reproductive Technologies: Pill and Fish (MA thesis)", es: "Interspecies Reproductive Technologies: Pill and Fish (tesis de maestría)" },
      text: { en: "MA thesis, Ecology Futures, AKV|St. Joost. Presented in the installation as a birth control pill leaflet.", es: "Tesis de maestría, Ecology Futures, AKV|St. Joost. Presentada en la instalación como prospecto de la píldora anticonceptiva." },
      link: "",
      image: "projectsimages/pillandfish5.webp"
    },
    {
      year: "2025",
      type: "publication",
      title: { en: "Björk desmantela una TV: tecnología, obsolescencia y reformateo como praxis ecológica", es: "Björk desmantela una TV: tecnología, obsolescencia y reformateo como praxis ecológica" },
      text: { en: "Essay with Diego Orihuela in the peer-reviewed journal Textos Arte, Vol. 10, Faculty of Art and Design, PUCP. Lima, Peru. ISSN 2305-9613.", es: "Ensayo con Diego Orihuela en la revista arbitrada Textos Arte, Vol. 10, Facultad de Arte y Diseño, PUCP. Lima, Perú. ISSN 2305-9613." },
      link: "https://repositorio.pucp.edu.pe/collections/699c42d3-5cac-4c41-972c-0223822ac7c2/search",
      image: ""
    },
    {
      year: "2024",
      type: "publication",
      title: { en: "Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles", es: "Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles" },
      text: { en: "Essay in the edited volume Constelaciones: Interdisciplinary Congress of Art, Science and Technology, UTEC Press, August 2024. Lima, Peru. ISBN 978-612-48515-7-5.", es: "Ensayo en el libro Constelaciones: Congreso Interdisciplinario de Arte, Ciencia y Tecnología, UTEC Press, agosto de 2024. Lima, Perú. ISBN 978-612-48515-7-5." },
      link: "https://repositorio.utec.edu.pe/handle/20.500.12815/367",
      image: ""
    },
    {
      year: "2023",
      type: "publication",
      title: { en: "Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico", es: "Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico" },
      text: { en: "Essay in the edited volume 3 Laboratorio de Proyectos de Arte y Diseño, July 2023. Lima, Peru. ISBN 978-612-47401-8-3.", es: "Ensayo en el libro 3 Laboratorio de Proyectos de Arte y Diseño, julio de 2023. Lima, Perú. ISBN 978-612-47401-8-3." },
      link: "https://repositorio.pucp.edu.pe/items/48ec6f0d-9d58-40c7-af2b-6bedccec61fb",
      image: ""
    },
    {
      year: "2022",
      type: "publication",
      title: { en: "Objetos Tecnofuturos: Materia, producción y tiempos fósiles (BA thesis)", es: "Objetos Tecnofuturos: Materia, producción y tiempos fósiles (tesis de bachillerato)" },
      text: { en: "Bachelor thesis, Pontificia Universidad Católica del Perú, August 2022. Lima, Peru.", es: "Tesis de bachillerato, Pontificia Universidad Católica del Perú, agosto de 2022. Lima, Perú." },
      link: "http://hdl.handle.net/20.500.12404/23079",
      image: ""
    },
    {
      year: "2026",
      type: "diagram",
      title: { en: "Anatomy of Memory", es: "Anatomy of Memory" },
      text: { en: "Mapping diagram with Marta Matulić, made during the Speculative Kitchens Workshop Residency (Metamedij, Pula), comparing two landscapes of memory through water, soil, vegetation, sound, wind, taste and more.", es: "Diagrama de mapeo con Marta Matulić, hecho durante la Residencia Speculative Kitchens Workshop (Metamedij, Pula), que compara dos paisajes de la memoria a través del agua, el suelo, la vegetación, el sonido, el viento, el gusto y más." },
      link: "#p/anatomy-of-memory",
      image: "projectsimages/anatomy-diagram.webp"
    },
    {
      year: "2026",
      type: "diagram",
      title: { en: "Non-instructions for using your tablet dispenser", es: "Non-instructions for using your tablet dispenser (no-instrucciones para usar tu dispensador)" },
      text: { en: "Diagram for the speculative birth control pill dispenser, part of Interspecies Reproductive Technologies: Pill and Fish.", es: "Diagrama para el dispensador especulativo de píldoras anticonceptivas, parte de Interspecies Reproductive Technologies: Pill and Fish." },
      link: "#p/pill-and-fish",
      image: "projectsimages/non-instructions.webp"
    },
    {
      year: "2026",
      type: "diagram",
      title: { en: "Cycle diagram", es: "Diagrama del ciclo" },
      text: { en: "Diagram of a 31-day reproductive cycle, part of Interspecies Reproductive Technologies: Pill and Fish.", es: "Diagrama de un ciclo reproductivo de 31 días, parte de Interspecies Reproductive Technologies: Pill and Fish." },
      link: "#p/pill-and-fish",
      image: "projectsimages/cycle-diagram.webp"
    },
    {
      year: "2022",
      type: "diagram",
      title: { en: "Speculative diagrams — Exportaciones sedimentarias", es: "Diagramas especulativos — Exportaciones sedimentarias" },
      text: { en: "Speculative diagrams printed on cardboard boxes, part of Objetos Tecnofuturos.", es: "Diagramas especulativos impresos en cajas de cartón, parte de Objetos Tecnofuturos." },
      link: "#p/objetos-tecnofuturos",
      image: "projectsimages/tecnofuturos7.webp"
    }
  ]
};
