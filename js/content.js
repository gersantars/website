/* =========================================================
   CONTENIDO DE LA WEB  ·  SITE CONTENT
   ---------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar
   textos, proyectos, CV, archivo y noticias.

   Cada texto tiene dos versiones:  { en: "...", es: "..." }
   Si dejas un campo vacío ("") o lo borras, simplemente
   no se muestra en la web.

   Ver README.md para más detalles.
   ========================================================= */

const SITE = {

  name: "Geraldine Santillana Armas",
  place: { en: "(Lima, 1998)", es: "(Lima, 1998)" },

  /* ---------------------------------------------------------
     NEWS · línea que corre arriba de la página
     Borra o añade elementos. Si la lista está vacía, la línea
     desaparece.
     --------------------------------------------------------- */
  news: [
    { en: "research-based practice",  es: "práctica basada en investigación" },
    { en: "art & science",            es: "arte y ciencia" },
    { en: "non-human narratives",     es: "narrativas no humanas" },
    { en: "materials as political beings", es: "materiales como seres políticos" },
    { en: "extraction & toxicity",    es: "extracción y toxicidad" },
    { en: "DIY & material experimentation", es: "DIY y experimentación material" },
    { en: "fiction as method",        es: "la ficción como método" },
    { en: "interspecies empathy",     es: "empatía entre especies" }
  ],

  /* ---------------------------------------------------------
     ABOUT · BIO
     bio = texto corto en tercera persona
     statement = texto de artista en primera persona
     --------------------------------------------------------- */
  bio: {
    en: [
      "Peruvian artist and researcher working with research-based artistic practices, art and science methodologies, and non-human narratives. She holds an MFA in Ecology Futures from AKV|St. Joost (NL) and received the EKP Excellence in Research Award 2026. She has worked as a research assistant, co-directed a self-managed cultural space, and has been part of research and cultural production teams in Peru."
    ],
    es: [
      "Artista e investigadora peruana que trabaja con prácticas artísticas basadas en la investigación, metodologías de arte y ciencia, y narrativas no humanas. Tiene un MFA en Ecology Futures por AKV|St. Joost (Países Bajos) y recibió el EKP Excellence in Research Award 2026. Ha trabajado como asistente de investigación, codirigió un espacio cultural autogestionado y ha formado parte de equipos de investigación y producción cultural en el Perú."
    ]
  },

  statement: {
    en: [
      "I approach technology and non-living entities, materials often perceived as inert, as political beings that pass through our bodies and shape shared realities. My work focuses on recognizing these often invisible beings as vessels of time and materialities, unfolding their own stories where technology leaves traces and subtle forms of power. They carry histories of extraction, violence, and desire, and working with them requires embracing exposure, contagion and uncertainty as part of the process.",
      "My practice grows from a scientific curiosity through hybrid methodologies such as DIY methods and material experimentation. Through projects rooted in specific territories and/or beings, fiction becomes a tool to imagine possibilities, premonitions, and forms of empathy across species and systems. Perhaps by paying attention to matter, we can find ways to rematerialize and move through the porous boundaries that once separated us."
    ],
    es: [
      "Me acerco a la tecnología y a las entidades no vivas, materiales que suelen percibirse como inertes, como seres políticos que atraviesan nuestros cuerpos y dan forma a realidades compartidas. Mi trabajo busca reconocer a estos seres, muchas veces invisibles, como contenedores de tiempo y materialidades, desplegando sus propias historias allí donde la tecnología deja huellas y formas sutiles de poder. Cargan historias de extracción, violencia y deseo, y trabajar con ellos exige asumir la exposición, el contagio y la incertidumbre como parte del proceso.",
      "Mi práctica nace de una curiosidad científica y se desarrolla a través de metodologías híbridas como el DIY y la experimentación con materiales. En proyectos arraigados en territorios y/o seres específicos, la ficción se vuelve una herramienta para imaginar posibilidades, premoniciones y formas de empatía entre especies y sistemas. Quizás, prestando atención a la materia, podamos encontrar maneras de rematerializarnos y movernos a través de los límites porosos que alguna vez nos separaron."
    ]
  },

  /* ---------------------------------------------------------
     ABOUT · CV
     Cada sección tiene un título y una lista de entradas.
     Completa las secciones marcadas con "COMPLETAR".
     Si una sección no tiene entradas, no se muestra.
     --------------------------------------------------------- */
  cv: [
    {
      title: { en: "Education", es: "Formación" },
      items: [
        { year: "2026", en: "MFA Ecology Futures, AKV|St. Joost School of Art & Design (Avans), 's-Hertogenbosch, NL", es: "MFA Ecology Futures, AKV|St. Joost School of Art & Design (Avans), 's-Hertogenbosch, Países Bajos" }
        // COMPLETAR: pregrado / bachillerato, por ejemplo:
        // { year: "20XX", en: "BA ..., University, Lima, PE", es: "Bachiller en ..., Universidad, Lima, Perú" }
      ]
    },
    {
      title: { en: "Exhibitions", es: "Exposiciones" },
      items: [
        { year: "2027", en: "Group exhibition, SIGN projectspace, Groningen, NL (upcoming)", es: "Exposición colectiva, SIGN projectspace, Groningen, Países Bajos (próximamente)" },
        { year: "2026", en: "St. Joost School of Art & Design Graduation Show, NL", es: "Graduation Show, St. Joost School of Art & Design, Países Bajos" }
        // COMPLETAR: otras exposiciones
      ]
    },
    {
      title: { en: "Awards & Grants", es: "Premios y becas" },
      items: [
        { year: "2026", en: "EKP Excellence in Research Award, AKV|St. Joost, NL", es: "EKP Excellence in Research Award, AKV|St. Joost, Países Bajos" }
      ]
    },
    {
      title: { en: "Residencies", es: "Residencias" },
      items: [
        // COMPLETAR
      ]
    },
    {
      title: { en: "Research & Cultural Management", es: "Investigación y gestión cultural" },
      items: [
        // COMPLETAR: asistencia de investigación, espacio cultural autogestionado, etc.
      ]
    }
  ],

  // Si quieres que se pueda descargar tu CV en PDF, sube el archivo
  // (por ejemplo a la carpeta "files/") y pon la ruta aquí:
  cvPdf: "",            // ejemplo: "files/CV-Geraldine-Santillana-Armas.pdf"

  /* ---------------------------------------------------------
     ABOUT · CONTACT
     --------------------------------------------------------- */
  contact: {
    email: "",          // COMPLETAR, ejemplo: "nombre@gmail.com"
    instagram: "",      // COMPLETAR, solo el usuario, sin @
    other: []           // opcional: [{ label: "Vimeo", url: "https://vimeo.com/..." }]
  },

  /* ---------------------------------------------------------
     PROJECTS
     category: "individual", "collective" o "mediation"
     id: palabra corta sin espacios (se usa en el enlace)
     images: la primera es la que aparece en la tabla
     long: texto largo de "See more" (si está vacío, se usa el corto)
     credits: ficha técnica; deja "" lo que no aplique
     --------------------------------------------------------- */
  projects: [
    {
      id: "pill-and-fish",
      year: "2026",
      category: "individual",
      title: { en: "Interspecies Reproductive Technologies: Pill and Fish", es: "Interspecies Reproductive Technologies: Pill and Fish" },
      keywords: { en: "Estradiol // Zebrafish // Reproduction", es: "Estradiol // Pez cebra // Reproducción" },
      short: {
        en: "An artistic research project that takes the birth control pill as a technology connecting my body with zebrafish through estradiol. Contraceptive residues in water can alter the reproductive development of fish, opening questions about toxicity, bodies, identity and how scientific and medical infrastructures shape reproductive time across species.",
        es: "Un proyecto de investigación artística que toma la píldora anticonceptiva como una tecnología que conecta mi cuerpo con el pez cebra a través del estradiol. Los residuos de anticonceptivos en el agua pueden alterar el desarrollo reproductivo de los peces, abriendo preguntas sobre toxicidad, cuerpos, identidad y sobre cómo las infraestructuras científicas y médicas moldean el tiempo reproductivo entre especies."
      },
      long: { en: "", es: "" },
      credits: {
        medium:   { en: "Video installation and thesis", es: "Videoinstalación y tesis" },
        place:    { en: "Graduation Show, St. Joost School of Art & Design", es: "Graduation Show, St. Joost School of Art & Design" },
        team:     { en: "", es: "" },
        note:     { en: "EKP Excellence in Research Award 2026", es: "EKP Excellence in Research Award 2026" }
      },
      images: [
        // COMPLETAR: sube fotos a projectsimages/ y añádelas aquí, por ejemplo:
        // { src: "projectsimages/pillandfish1.webp", alt: { en: "...", es: "..." } }
      ]
    },
    {
      id: "ecosistemas-minerales",
      year: "2020–2021",
      category: "individual",
      title: { en: "Ecosistemas Minerales", es: "Ecosistemas Minerales" },
      keywords: { en: "Silicon // Ecosystem // Matter", es: "Silicio // Ecosistema // Materia" },
      short: {
        en: "From the dust in our flesh come minerals that return to the earth. The layers settle and return to our hands transformed into technological matter. What if what moves us is nothing more than the collaboration of these agents in deep strata that pulsate under our skin?",
        es: "Del polvo de nuestra carne surgen minerales que regresan a la tierra. Las capas se asientan y vuelven a nuestras manos transformadas en materia tecnológica. ¿Y si lo que nos mueve no fuera más que la colaboración de estos agentes en estratos profundos que pulsan bajo nuestra piel?"
      },
      long: { en: "", es: "" },
      credits: {
        medium: { en: "", es: "" },
        place:  { en: "", es: "" },
        team:   { en: "", es: "" },
        note:   { en: "", es: "" }
      },
      images: [
        { src: "projectsimages/ecosistemasminerales1.webp", alt: { en: "Ecosistemas Minerales, view of the installation space", es: "Ecosistemas Minerales, vista del espacio de la instalación" } },
        { src: "projectsimages/ecosistemasminerales2.webp", alt: { en: "Ecosistemas Minerales, detail", es: "Ecosistemas Minerales, detalle" } }
      ]
    },
    {
      id: "orquidarium",
      year: "2019",
      category: "individual",
      title: { en: "Orquidarium", es: "Orquidarium" },
      keywords: { en: "Orchids // Nature // Beauty", es: "Orquídeas // Naturaleza // Belleza" },
      short: {
        en: "The world of orchids becomes a case study to discuss issues such as conservation, beauty and anthropocentrism. Orchids have been objects of contemplation, consumption and reproduction since the beginning of European colonialism, finally becoming exotic objects brought to other territories to be domesticated.",
        es: "El mundo de las orquídeas se convierte en un caso de estudio para discutir temas como la conservación, la belleza y el antropocentrismo. Desde el inicio del colonialismo europeo, las orquídeas han sido objetos de contemplación, consumo y reproducción, hasta convertirse en objetos exóticos llevados a otros territorios para ser domesticados."
      },
      long: { en: "", es: "" },
      credits: {
        medium: { en: "", es: "" },
        place:  { en: "", es: "" },
        team:   { en: "", es: "" },
        note:   { en: "", es: "" }
      },
      images: [
        { src: "projectsimages/orquidarium2.webp", alt: { en: "Orquidarium", es: "Orquidarium" } },
        { src: "projectsimages/orquidarium1.webp", alt: { en: "Orquidarium, detail", es: "Orquidarium, detalle" } }
      ]
    },
    {
      id: "fragile",
      year: "2019",
      category: "individual",
      title: { en: "Fragile", es: "Fragile" },
      keywords: { en: "Scenography // Love // Fiction", es: "Escenografía // Amor // Ficción" },
      short: {
        en: "Fragile focuses on human interrelationships of a romantic nature and the fictions created from them, with an eagerness to tear apart appearances. Here, revealing the mythical aspect of love takes the form of three models of an intimate domestic space.",
        es: "Fragile se centra en las relaciones humanas de carácter romántico y en las ficciones que se crean a partir de ellas, con el afán de desgarrar las apariencias. Aquí, revelar el aspecto mítico del amor toma la forma de tres maquetas de un espacio doméstico íntimo."
      },
      long: { en: "", es: "" },
      credits: {
        medium: { en: "", es: "" },
        place:  { en: "", es: "" },
        team:   { en: "", es: "" },
        note:   { en: "", es: "" }
      },
      images: [
        { src: "projectsimages/fragile1.webp", alt: { en: "Fragile, one of the three models of a domestic space", es: "Fragile, una de las tres maquetas de un espacio doméstico" } },
        { src: "projectsimages/fragile2.webp", alt: { en: "Fragile, detail", es: "Fragile, detalle" } }
      ]
    }
  ],

  /* ---------------------------------------------------------
     ARCHIVE
     type: "publication", "diagram" o "notes"
     link: enlace externo o PDF (opcional)
     image: imagen (opcional), útil para diagramas
     --------------------------------------------------------- */
  archive: [
    {
      year: "2026",
      type: "publication",
      title: { en: "Interspecies Reproductive Technologies: Pill and Fish (MFA thesis)", es: "Interspecies Reproductive Technologies: Pill and Fish (tesis de maestría)" },
      text: {
        en: "Master's thesis, MFA Ecology Futures, AKV|St. Joost.",
        es: "Tesis de maestría, MFA Ecology Futures, AKV|St. Joost."
      },
      link: "",   // COMPLETAR si quieres compartir el PDF
      image: ""
    }
    // COMPLETAR: diagramas, notas, otras publicaciones
  ]
};
