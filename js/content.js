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
    video: "videos/about-background3.mp4",         // video de fondo en movimiento
    poster: "aboutimages/about-poster.webp",       // imagen mientras carga el video
    fill: true,                                    // true = el video llena toda la portada; false = centrado sobre negro
    dim: 0.38,                                     // cuánto se oscurece el video (0 = nada, 1 = negro)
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
      "Geraldine Santillana Armas (Lima, 1998) is a Peruvian artist and researcher based in the Netherlands. She unpacks technologies and materials, such as a contraceptive pill, copper wire or an analog television, to trace the living relations they carry: zebrafish absorbing synthetic hormones, plants growing in mine-polluted soil, minerals turned into machines. Working between art and science, she borrows laboratory methods like sampling, specimens and diagrams, and bends them through DIY processes and speculative fiction, testing where each discipline's boundaries lie. Her work takes the form of installations, videos and diagrams. Alongside her artistic practice, she works in cultural management and curation: she co-founded and co-directed Micelia, a self-managed cultural space in Lima, where she curated group exhibitions, and has worked as a research assistant for Contemporáneas Perú. She holds an MA in Ecology Futures from AKV|St. Joost (NL), where she received the EKP Excellence in Research Award 2026, and a BFA in Painting from PUCP (PE)."
    ],
    es: [
      "Geraldine Santillana Armas (Lima, 1998) es artista e investigadora peruana basada en Países Bajos. Desempaqueta tecnologías y materiales, como una píldora anticonceptiva, un cable de cobre o un televisor analógico, para rastrear las relaciones vivas que cargan: peces cebra que absorben hormonas sintéticas, plantas que crecen en suelos contaminados por la minería, minerales convertidos en máquinas. Trabajando entre el arte y la ciencia, toma métodos de laboratorio como el muestreo, los especímenes y los diagramas, y los tuerce mediante procesos DIY y ficción especulativa, poniendo a prueba los límites de cada disciplina. Su trabajo toma forma de instalaciones, videos y diagramas. Paralelamente a su práctica artística, trabaja en gestión cultural y curaduría: cofundó y codirigió Micelia, un espacio cultural autogestionado en Lima, donde curó exposiciones colectivas, y ha trabajado como asistente de investigación para Contemporáneas Perú. Tiene un MA en Ecology Futures por AKV|St. Joost (Países Bajos), donde recibió el EKP Excellence in Research Award 2026, y es Bachiller en Arte con mención en Pintura por la PUCP (PE)."
    ]
  },

  statement: {
    en: [
      "I approach technologies and materials as political beings. A pill, a cable or a television is never just a product: it carries the places it was extracted from, the hands that made it and the bodies it will pass through. My work unfolds these stories, the traces of extraction and desire that stay inside things long after we stop noticing them.",
      "Working with them means acknowledging my own exposure, as a body that takes these pills and uses these devices. But the weight of contamination falls unevenly, most heavily on those who extract, assemble and discard them. In my work, I try to make these complexities visible in space.",
       "My practice grows from scientific curiosity, DIY methods and material experiments. I treat technologies often seen as inert as living, entangled bodies that leak, 
   reproduce and age with us. Fiction is the tool I use to imagine other ways these entanglements could go: other reproductive temporalities and forms of care between species and machines. 
   Perhaps by paying attention to matter, we can find ways to rematerialize and move through the porous boundaries that once separated us."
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
            { src: "projectsimages/aleaciones1.webp", alt: { en: "Copper plant sculpture on a light table", es: "Escultura vegetal de cobre sobre mesa de luz" } }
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
            { src: "projectsimages/aleaciones6.webp", alt: { en: "Photographs of the selected plant species", es: "Fotografías de las especies vegetales seleccionadas" } }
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
      videos: [],
      images: [
        { src: "projectsimages/ot-hangar1.webp", alt: { en: "Warehouse in Zapallal at night", es: "Almacén en Zapallal de noche" }, caption: { en: "Warehouse in Zapallal, Lima, where the installation took place", es: "Almacén en Zapallal, Lima, donde se montó la instalación" } },
        { src: "projectsimages/tecnofuturos3.webp", alt: { en: "Analog television and electronic waste", es: "Televisor analógico y residuos electrónicos" } }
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
      year: "2020–2021",
      category: "individual",
      title: { en: "Ecosistemas Minerales", es: "Ecosistemas Minerales" },
      keywords: { en: "Silicon // Ecosystem // Matter", es: "Silicio // Ecosistema // Materia" },
      long: {
        en: "From the dust in our flesh come minerals that return to the earth. The layers settle and return to our hands transformed into technological matter. What if what moves us is nothing more than the collaboration of these agents in deep strata that pulsate under our skin?",
        es: "Del polvo de nuestra carne surgen minerales que regresan a la tierra. Las capas se asientan y vuelven a nuestras manos transformadas en materia tecnológica. ¿Y si lo que nos mueve no fuera más que la colaboración de estos agentes en estratos profundos que pulsan bajo nuestra piel?"
      },
      credits: {
        exhibited: { en: "TRAKL/ACERO, Trakl, Lima (PE), 2022", es: "TRAKL/ACERO, Trakl, Lima (PE), 2022" }
      },
      links: [],
      videos: [],
      images: [
        { src: "projectsimages/ecosistemasminerales1.webp", alt: { en: "Ecosistemas Minerales, view of the installation space", es: "Ecosistemas Minerales, vista del espacio de la instalación" } },
        { src: "projectsimages/ecosistemasminerales2.webp", alt: { en: "Ecosistemas Minerales, detail", es: "Ecosistemas Minerales, detalle" } }
      ],
      pieces: []
    },
    {
      id: "orquidarium",
      thumb: "projectsimages/thumbs/orquidarium.webp",   // miniatura de la tabla
      year: "2019",
      category: "individual",
      title: { en: "Orquidarium", es: "Orquidarium" },
      keywords: { en: "Orchids // Nature // Beauty", es: "Orquídeas // Naturaleza // Belleza" },
      long: {
        en: "The world of orchids becomes a case study to discuss issues such as conservation, beauty and anthropocentrism. Orchids have been objects of contemplation, consumption and reproduction since the beginning of European colonialism, finally becoming exotic objects brought to other territories to be domesticated.",
        es: "El mundo de las orquídeas se convierte en un caso de estudio para discutir temas como la conservación, la belleza y el antropocentrismo. Desde el inicio del colonialismo europeo, las orquídeas han sido objetos de contemplación, consumo y reproducción, hasta convertirse en objetos exóticos llevados a otros territorios para ser domesticados."
      },
      credits: {
        exhibited: { en: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022", es: "(No) me importa: Desborde emocional, Reckless Galería, Lima (PE), 2022" }
      },
      links: [],
      videos: [],
      images: [
        { src: "projectsimages/orquidarium2.webp", alt: { en: "Orquidarium", es: "Orquidarium" } },
        { src: "projectsimages/orquidarium1.webp", alt: { en: "Orquidarium, detail", es: "Orquidarium, detalle" } }
      ],
      pieces: []
    },
    {
      id: "fragile",
      thumb: "projectsimages/thumbs/fragile.webp",   // miniatura de la tabla
      year: "2019",
      category: "individual",
      title: { en: "Fragile", es: "Fragile" },
      keywords: { en: "Scenography // Love // Fiction", es: "Escenografía // Amor // Ficción" },
      long: {
        en: "Fragile focuses on human interrelationships of a romantic nature and the fictions created from them, with an eagerness to tear apart appearances. Here, revealing the mythical aspect of love takes the form of three models of an intimate domestic space.",
        es: "Fragile se centra en las relaciones humanas de carácter romántico y en las ficciones que se crean a partir de ellas, con el afán de desgarrar las apariencias. Aquí, revelar el aspecto mítico del amor toma la forma de tres maquetas de un espacio doméstico íntimo."
      },
      credits: {},
      links: [],
      videos: [],
      images: [
        { src: "projectsimages/fragile1.webp", alt: { en: "Fragile, one of the three models of a domestic space", es: "Fragile, una de las tres maquetas de un espacio doméstico" } },
        { src: "projectsimages/fragile2.webp", alt: { en: "Fragile, detail", es: "Fragile, detalle" } }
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
      year: "2022",
      type: "notes",
      title: { en: "Zombies / Fossils", es: "Zombis / Fósiles" },
      text: {
        en: "Media never fully die. A discarded television, a broken machine or a mineralized component keeps a conversation going in the background: they still have agency, and their skeletons hold information about the place they were extracted from and the place they were made. Zombie and fossil name this persistence of matter in dead media, and the possibility of reading other times in them: objects of tomorrow that become fossils of the future. In dialogue with Jussi Parikka.",
        es: "Los medios no mueren del todo. Un televisor desechado, una máquina averiada o un componente mineralizado mantienen una conversación en segundo plano: aún tienen agencia, y sus esqueletos conservan información del lugar del que fueron extraídos y en el que fueron fabricados. Lo zombi y lo fósil nombran esa permanencia de la materia en los medios muertos, y la posibilidad de leer en ellos otros tiempos: objetos del mañana que se vuelven fósiles del futuro. En diálogo con Jussi Parikka."
      },
      links: [
        { label: { en: "Objetos Tecnofuturos", es: "Objetos Tecnofuturos" }, url: "#p/objetos-tecnofuturos" },
        { label: { en: "Model of a speculative greenhouse for fossil plants", es: "Modelo especulativo de un invernadero para plantas fósiles" }, url: "#p/speculative-greenhouse" }
      ],
      link: "",
      image: "projectsimages/ot-parlante2.webp"
    },
    {
      year: "2022",
      type: "notes",
      title: { en: "Matter and agency", es: "Materia y agencia" },
      text: {
        en: "Matter is not only a resource or a support: it takes part. Minerals, metals, hormones and waste act in events we usually consider human, and leave traces in the bodies and territories they pass through. This question, which I first worked on through Jane Bennett's notion of thing-power, remains at the center of my practice: how to recognize the active participation of non-human forces in each event.",
        es: "La materia no es solo recurso ni soporte: participa. Minerales, metales, hormonas y residuos actúan en eventos que solemos considerar humanos, y dejan huellas en los cuerpos y territorios que atraviesan. Esta pregunta, que trabajé por primera vez a partir de la noción de cosa-poder de Jane Bennett, sigue en el centro de mi práctica: cómo reconocer la participación activa de fuerzas no humanas en cada evento."
      },
      links: [
        { label: { en: "Ecosistemas Minerales", es: "Ecosistemas Minerales" }, url: "#p/ecosistemas-minerales" },
        { label: { en: "Aleaciones vivas", es: "Aleaciones vivas" }, url: "#p/aleaciones-vivas" },
        { label: { en: "Pill and Fish", es: "Pill and Fish" }, url: "#p/pill-and-fish" }
      ],
      link: "",
      image: "projectsimages/ot-export8.webp"
    },
    {
      year: "2022",
      type: "notes",
      title: { en: "Translators", es: "Traductores" },
      text: {
        en: "Technical media work as translators between matter and the human: they turn minerals, metals and signals into data, images and sound. A television is also tin, cobalt, copper and gold extracted from somewhere, and the history of media is entangled with that of our cities, their streets and their economic networks. Following this translation backwards, from the image to the mineral, is one of the ways I unpack technologies. In dialogue with Jussi Parikka and Shannon Mattern.",
        es: "Los medios técnicos funcionan como traductores entre la materia y lo humano: convierten minerales, metales y señales en datos, imágenes y sonido. Un televisor es también estaño, cobalto, cobre y oro extraídos de algún lugar, y la historia de los medios está entrelazada con la de nuestras ciudades, sus calles y sus redes económicas. Seguir esa traducción en sentido inverso, de la imagen al mineral, es una de las formas en que desempaqueto las tecnologías. En diálogo con Jussi Parikka y Shannon Mattern."
      },
      links: [
        { label: { en: "Objetos Tecnofuturos", es: "Objetos Tecnofuturos" }, url: "#p/objetos-tecnofuturos" },
        { label: { en: "Open Disc Wormhole", es: "Open Disc Wormhole" }, url: "#p/open-disc-wormhole" }
      ],
      link: "",
      image: "projectsimages/ot-diagrama2.webp"
    },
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
      link: "",
      image: ""
    },
    {
      year: "2024",
      type: "publication",
      title: { en: "Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles", es: "Objetos Tecnofuturos: Materia, Producción y Tiempos Fósiles" },
      text: { en: "Essay in the edited volume Constelaciones: Interdisciplinary Congress of Art, Science and Technology, UTEC Press, August 2024. Lima, Peru. ISBN 978-612-48515-7-5.", es: "Ensayo en el libro Constelaciones: Congreso Interdisciplinario de Arte, Ciencia y Tecnología, UTEC Press, agosto de 2024. Lima, Perú. ISBN 978-612-48515-7-5." },
      link: "",
      image: ""
    },
    {
      year: "2023",
      type: "publication",
      title: { en: "Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico", es: "Objetos Tecnofuturos: espacios sensibles de resistencia frente al colapso tecnológico" },
      text: { en: "Essay in the edited volume 3 Laboratorio de Proyectos de Arte y Diseño, July 2023. Lima, Peru. ISBN 978-612-47401-8-3.", es: "Ensayo en el libro 3 Laboratorio de Proyectos de Arte y Diseño, julio de 2023. Lima, Perú. ISBN 978-612-47401-8-3." },
      link: "",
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
