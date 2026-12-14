import { DiscFolderCard, PortfolioData } from '../types/portfolio';

/**
 * PORTADES DE LES 3 CARPETES DEL DISC INICIAL
 * ------------------------------------------
 * Al disc giratori principal s'hi mostren aquestes 3 carpetes en joc amb el granate #5a0616.
 */
export const DISC_FOLDERS: DiscFolderCard[] = [
  {
    id: 'classe',
    index: '01',
    title: {
      ca: 'Treballs de Classe',
      es: 'Trabajos de Clase',
      en: 'Class Works',
    },
    subtitle: {
      ca: 'Blanquerna (URL) · 08 Projectes',
      es: 'Blanquerna (URL) · 08 Proyectos',
      en: 'Blanquerna (URL) · 08 Projects',
    },
    description: {
      ca: 'SHE J&B, Montaje animal, Place Branding Els Pirineus (4 en 1), Historia de un beso, Exercici Illustrator, El que passa desapercebut, Exercici Nom i GIF de les Muntanyes.',
      es: 'SHE J&B, Montaje animal, Place Branding Els Pirineus (4 en 1), Historia de un beso, Exercici Illustrator, El que passa desapercebut, Exercici Nom y GIF de las Montañas.',
      en: 'SHE J&B, Animal Montage, Place Branding Els Pirineus (4-in-1), Historia de un beso, Illustrator Portrait, Unnoticed Light & Shadows, Name Type & Mountains Loop.',
    },
    badge: {
      ca: 'Carpeta 01 · Grau en Publicitat, RRPP i Màrqueting',
      es: 'Carpeta 01 · Grado en Publicidad, RRPP y Marketing',
      en: 'Folder 01 · Advertising, PR & Marketing Degree',
    },
    coverImage: '/images/folder-classe.svg',
    targetSection: 'projectes',
    targetFolder: 'classe',
  },
  {
    id: 'extra',
    index: '02',
    title: {
      ca: 'Treballs Extra',
      es: 'Trabajos Extra',
      en: 'Extra Works',
    },
    subtitle: {
      ca: 'Campanyes & Encàrrecs · 06 Projectes',
      es: 'Campañas & Encargos · 06 Proyectos',
      en: 'Campaigns & Commissions · 06 Projects',
    },
    description: {
      ca: 'Rebranding Benetton, Banderoles Càritas, Revista VIBAZ, Postal de Nadal Idilia, Drop 020 Milfshakes i My Way.',
      es: 'Rebranding Benetton, Banderolas Cáritas, Revista VIBAZ, Postal de Navidad Idilia, Drop 020 Milfshakes y My Way.',
      en: 'Benetton Rebranding, Cáritas Street Banners, VIBAZ Magazine, Idilia Christmas Card, Milfshakes Drop 020 & My Way.',
    },
    badge: {
      ca: 'Carpeta 02 · Projectes creatius i col·laboracions',
      es: 'Carpeta 02 · Proyectos creativos y colaboraciones',
      en: 'Folder 02 · Creative & extracurricular projects',
    },
    coverImage: '/images/folder-extra.svg',
    targetSection: 'projectes',
    targetFolder: 'extra',
  },
  {
    id: 'cv',
    index: '03',
    title: {
      ca: 'CV',
      es: 'CV',
      en: 'CV',
    },
    subtitle: {
      ca: 'Trajectòria, Experiència & PDF',
      es: 'Trayectoria, Experiencia & PDF',
      en: 'Background, Experience & PDF',
    },
    description: {
      ca: 'Experiència laboral a Ràdio Falset, Gelateria de Falset i entrenadora de patinatge, formació a Blanquerna (URL), idiomes i CV original descarregable.',
      es: 'Experiencia laboral en Ràdio Falset, Gelateria de Falset y entrenadora de patinaje, formación en Blanquerna (URL), idiomas y CV original descargable.',
      en: 'Experience at Ràdio Falset, Gelateria de Falset and skating coaching, Blanquerna (URL) studies, languages, and downloadable PDF CV.',
    },
    badge: {
      ca: 'Carpeta 03 · Perfil professional',
      es: 'Carpeta 03 · Perfil profesional',
      en: 'Folder 03 · Professional profile',
    },
    coverImage: '/images/folder-cv.svg',
    targetSection: 'cv',
  },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Carla Gascó Brull',
    shortName: 'Carla Gascó',
    degree: {
      ca: '3r any de Publicitat, Relacions Públiques i Màrqueting · Blanquerna (URL)',
      es: '3.er año de Publicidad, Relaciones Públicas y Marketing · Blanquerna (URL)',
      en: '3rd Year Advertising, Public Relations & Marketing · Blanquerna (URL)',
    },
    university: 'Universitat Ramon Llull — Blanquerna',
    universityUrl: 'https://www.blanquerna.edu',
    city: 'Falset / Barcelona',
    email: 'carlagasbru@gmail.com',
    phone: '644 329 822',
    whatsappUrl: 'https://wa.me/34644329822',
    linkedinUrl: 'https://www.linkedin.com',
    instagramUrl: 'https://www.instagram.com',
    portraitImage: '/treballs/carla-portrait.webp',
    cvImage: '/treballs/pages/cv-carla/page-01.webp',
    cvPdfUrl: '/treballs/files/cv-carla.pdf',
    heroTitleStart: {
      ca: 'portafolis',
      es: 'portafolis',
      en: 'portafolis',
    },
    heroTitleItalic: {
      ca: '',
      es: '',
      en: '',
    },
    heroSubtitle: {
      ca: 'Portafoli acadèmic i creatiu de Carla Gascó Brull: campanyes publicitàries, place branding, direcció d’art i projectes estratègics desenvolupats a Blanquerna (URL).',
      es: 'Portfolio académico y creativo de Carla Gascó Brull: campañas publicitarias, place branding, dirección de arte y proyectos estratégicos desarrollados en Blanquerna (URL).',
      en: 'Academic and creative portfolio by Carla Gascó Brull: advertising campaigns, place branding, art direction, and strategic projects at Blanquerna (URL).',
    },
    manifestoQuote: {
      ca: 'Em considero una persona responsable, eficient i amb ganes d’aprendre, convençuda que la bona publicitat neix d’observar allò que passa desapercebut per convertir-ho en històries que connecten.',
      es: 'Me considero una persona responsable, eficiente y con ganas de aprender, convencida de que la buena publicidad nace de observar lo que pasa desapercibido para convertirlo en historias que conectan.',
      en: 'I see myself as responsible, proactive, and eager to learn, convinced that great advertising starts by noticing everyday details and turning them into stories that connect.',
    },
    aboutParagraphs: {
      ca: [
        'Sóc la Carla Gascó Brull, estudiant de 3r any del Grau en Publicitat, Relacions Públiques i Màrqueting a la Universitat Ramon Llull — Blanquerna.',
        'Em considero una persona responsable, puntual, eficient i amb facilitat per treballar en equip. Tinc ganes d’adquirir experiència laboral i aportar el màxim en cada projecte en què participo.',
        'Combino la meva formació universitària amb col·laboracions en comunicació i mitjans locals (com Ràdio Falset), campanyes creatives, disseny gràfic i experiència directa d’atenció al públic i docència esportiva.',
        'Estic oberta a nous reptes i motivada per continuar creixent en entorns de comunicació, màrqueting i direcció creativa.',
      ],
      es: [
        'Soy Carla Gascó Brull, estudiante de 3.er año del Grado en Publicidad, Relaciones Públicas y Marketing en la Universitat Ramon Llull — Blanquerna.',
        'Me considero una persona responsable, puntual, eficiente y con facilidad para trabajar en equipo. Tengo ganas de adquirir experiencia laboral y aportar lo máximo en cada proyecto en el que participo.',
        'Combino mi formación universitaria con colaboraciones en comunicación y medios locales (como Ràdio Falset), campañas creativas, diseño gráfico y experiencia directa en atención al público y docencia deportiva.',
        'Estoy abierta a nuevos retos y motivada para seguir creciendo en entornos de comunicación, marketing y dirección creativa.',
      ],
      en: [
        'I am Carla Gascó Brull, a 3rd-year Advertising, Public Relations and Marketing student at Universitat Ramon Llull — Blanquerna.',
        'I am a responsible, punctual, and collaborative person eager to gain hands-on professional experience and contribute value to every project.',
        'I combine my university studies with local media work (such as Ràdio Falset), creative campaigns, graphic design, and customer-facing and coaching experience.',
        'Open to new challenges and motivated to keep growing in marketing, communications, and creative direction.',
      ],
    },
    availability: {
      badge: {
        ca: 'Estudiant a Blanquerna (URL) · Portafoli 2026',
        es: 'Estudiante en Blanquerna (URL) · Portfolio 2026',
        en: 'Blanquerna (URL) Student · Portfolio 2026',
      },
      period: {
        ca: '3r any de Publicitat, RRPP i Màrqueting — Universitat Ramon Llull',
        es: '3.er año de Publicidad, RRPP y Marketing — Universitat Ramon Llull',
        en: '3rd Year Advertising, PR & Marketing — Universitat Ramon Llull',
      },
      schedule: {
        ca: 'Disponibilitat per a projectes creatius, pràctiques i col·laboracions',
        es: 'Disponibilidad para proyectos creativos, prácticas y colaboraciones',
        en: 'Available for creative projects, internships, and collaborations',
      },
      hours: {
        ca: 'Falset (Priorat) i Barcelona · Presencial o híbrid',
        es: 'Falset (Priorat) y Barcelona · Presencial o híbrido',
        en: 'Falset (Priorat) & Barcelona · On-site or hybrid',
      },
    },
  },
  projects: [
    // =========================================================================
    // CARPETA 1: TREBALLS DE CLASSE (8 PROJECTES)
    // =========================================================================
    {
      id: 'classe-01-she-jb',
      index: '01',
      slug: 'she-jb',
      folder: 'classe',
      title: 'SHE · J&B',
      category: {
        ca: 'Campanya Exterior & Direcció d’Art',
        es: 'Campaña Exterior & Dirección de Arte',
        en: 'Outdoor Campaign & Art Direction',
      },
      subject: {
        ca: 'Treballs de Classe · Blanquerna (URL)',
        es: 'Trabajos de Clase · Blanquerna (URL)',
        en: 'Class Works · Blanquerna (URL)',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Superlona exterior de Nadal inspirada en l’espot «She» de J&B: «Que ser tú no sea un acto de valentía, sino un motivo de celebración».',
        es: 'Superlona exterior de Navidad inspirada en el spot «She» de J&B: «Que ser tú no sea un acto de valentía, sino un motivo de celebración».',
        en: 'Large-format outdoor billboard inspired by J&B’s “She” spot: turning self-expression from bravery into celebration.',
      },
      tagline: {
        ca: 'Convertir un gest íntim en un missatge públic de llibertat i celebració.',
        es: 'Convertir un gesto íntimo en un mensaje público de libertad y celebración.',
        en: 'Turning an intimate gesture into a public message of freedom and celebration.',
      },
      coverImage: '/treballs/pages/she-jb/page-03.webp',
      pdfUrl: '/treballs/files/she-jb.pdf',
      accentColor: '#5a0616',
      tags: ['Publicitat Exterior', 'Copywriting', 'Direcció d’Art'],
      subSections: {
        ca: ['Portada SHE J&B', 'Peça gràfica', 'Superlona urbana', 'Explicació conceptual'],
        es: ['Portada SHE J&B', 'Pieza gráfica', 'Superlona urbana', 'Explicación conceptual'],
        en: ['SHE J&B Cover', 'Key Visual', 'Urban Superlona', 'Creative Rationale'],
      },
      challenge: {
        ca: 'Crear una superlona senzilla i contundent partint de la idea que ser un mateix no hauria de requerir valentia, sinó ser una realitat acceptada i celebrada per tothom.',
        es: 'Crear una superlona sencilla y contundente partiendo de la idea de que ser uno mismo no debería requerir valentía, sino ser una realidad aceptada y celebrada por todos.',
        en: 'Create a bold yet minimalist outdoor banner around the idea that being yourself shouldn’t require courage—it should simply be celebrated.',
      },
      insight: {
        ca: 'Jugar amb el contrast entre «valentia» (que denuncia una problemàtica social) i «celebració» (que transmet un missatge positiu i connecta amb el Nadal i la marca).',
        es: 'Jugar con el contraste entre «valentía» (que denuncia una problemática social) y «celebración» (que transmite un mensaje positivo y conecta con la Navidad y la marca).',
        en: 'Contrasting “bravery” (denouncing social prejudice) with “celebration” (connecting warmly with Christmas and the J&B brand).',
      },
      strategy: {
        ca: 'Fotograma de l’espot original on l’avi es maquilla sense mostrar el rostre complet perquè l’espectador no jutgi l’acció segons el gènere. Tipografia gruixuda en majúscules per llegibilitat a distància, groc corporatiu J&B a les paraules clau i vermell del pintallavis connectat amb el logotip de SHE.',
        es: 'Fotograma del spot original donde el abuelo se maquilla sin mostrar su rostro completo para evitar prejuicios de género. Tipografía gruesa en mayúsculas para lectura lejana, amarillo corporativo J&B en palabras clave y rojo del pintalabios conectado con el logo SHE.',
        en: 'Cropped frame from the original spot showing the grandfather applying lipstick without revealing his full face to avoid gender bias, paired with bold uppercase type, J&B yellow highlights, and lipstick red echoing the SHE wordmark.',
      },
      results: {
        ca: [
          'Superlona adaptada a façana urbana de gran format.',
          'Contrast emocional directe entre denuncia social i celebració nadalenca.',
          'Integració cromàtica coherent entre J&B i el traç vermell de SHE.',
        ],
        es: [
          'Superlona adaptada a fachada urbana de gran formato.',
          'Contraste emocional directo entre denuncia social y celebración navideña.',
          'Integración cromática coherente entre J&B y el trazo rojo de SHE.',
        ],
        en: [
          'Large-format building facade superlona mockup.',
          'Clear emotional contrast between social awareness and festive celebration.',
          'Cohesive brand color pairing between J&B yellow and SHE red.',
        ],
      },
      deliverables: [
        {
          id: 'she-p1',
          title: { ca: 'Portada · SHE J&B', es: 'Portada · SHE J&B', en: 'Cover · SHE J&B' },
          caption: { ca: 'Pàgina 01 — Presentació del projecte.', es: 'Página 01 — Presentación del proyecto.', en: 'Page 01 — Project cover.' },
          image: '/treballs/pages/she-jb/page-01.webp',
        },
        {
          id: 'she-p2',
          title: { ca: 'Peça Gràfica Principal', es: 'Pieza Gráfica Principal', en: 'Primary Key Visual' },
          caption: { ca: 'Pàgina 02 — «Que ser tú no sea un acto de valentía, sino un motivo de celebración».', es: 'Página 02 — «Que ser tú no sea un acto de valentía, sino un motivo de celebración».', en: 'Page 02 — Main campaign typography and cropped frame.' },
          image: '/treballs/pages/she-jb/page-02.webp',
        },
        {
          id: 'she-p3',
          title: { ca: 'Mockup Superlona Urbana', es: 'Mockup Superlona Urbana', en: 'Urban Facade Mockup' },
          caption: { ca: 'Pàgina 03 — Aplicació exterior en façana.', es: 'Página 03 — Aplicación exterior en fachada.', en: 'Page 03 — Outdoor architectural placement.' },
          image: '/treballs/pages/she-jb/page-03.webp',
        },
        {
          id: 'she-p4',
          title: { ca: 'Explicació del Concepte', es: 'Explicación del Concepto', en: 'Concept Rationale' },
          caption: { ca: 'Pàgina 04 — Justificació tipogràfica i conceptual.', es: 'Página 04 — Justificación tipográfica y conceptual.', en: 'Page 04 — Copywriting and visual choices.' },
          image: '/treballs/pages/she-jb/page-04.webp',
        },
      ],
    },
    {
      id: 'classe-02-montaje-animal',
      index: '02',
      slug: 'montaje-animal',
      folder: 'classe',
      title: 'Montaje animal',
      category: {
        ca: 'Fotomuntatge & Edició Digital',
        es: 'Fotomontaje & Edición Digital',
        en: 'Photomontage & Digital Art',
      },
      subject: {
        ca: 'Treballs de Classe · Edició i Collage',
        es: 'Trabajos de Clase · Edición y Collage',
        en: 'Class Works · Digital Editing',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Composició híbrida que fusiona expressivitat humana en blanc i negre amb un tret animal en color.',
        es: 'Composición híbrida que fusiona expresividad humana en blanco y negro con un rasgo animal en color.',
        en: 'Hybrid photomontage fusing a black-and-white human portrait with a full-color animal expression.',
      },
      tagline: {
        ca: 'Contrast entre fotografia monocroma i textura animal en primer pla.',
        es: 'Contraste entre fotografía monocroma y textura animal en primer plano.',
        en: 'High-contrast fusion of monochrome portraiture and vibrant animal texture.',
      },
      coverImage: '/treballs/pages/montaje-animal/page-01.webp',
      pdfUrl: '/treballs/files/montaje-animal.pdf',
      accentColor: '#5a0616',
      tags: ['Fotomuntatge', 'Photoshop', 'Expressivitat'],
      subSections: {
        ca: ['Retrat monocrom', 'Integració animal', 'Contrast cromàtic'],
        es: ['Retrato monocromo', 'Integración animal', 'Contraste cromático'],
        en: ['Monochrome portrait', 'Animal integration', 'Color contrast'],
      },
      challenge: {
        ca: 'Construir una imatge d’impacte immediat combinant dues naturaleses oposades mitjançant el contrast de color, escala i gest facial.',
        es: 'Construir una imagen de impacto inmediato combinando dos naturalezas opuestas mediante el contraste de color, escala y gesto facial.',
        en: 'Build an immediate visual punch by combining human and animal expressions through scale, tone, and gesture.',
      },
      insight: {
        ca: 'Trencar un retrat en blanc i negre amb un fragment en color directament sobre l’expressió trenca la lectura passiva i atrau tota l’atenció al centre.',
        es: 'Romper un retrato en blanco y negro con un fragmento en color directamente sobre la expresión rompe la lectura pasiva y atrae toda la atención al centro.',
        en: 'Interrupting a monochrome portrait with a color fragment on the mouth breaks visual expectations immediately.',
      },
      strategy: {
        ca: 'Superposició angular en primer pla d’una boca animal rugint sobre un retrat amb els ulls tancats i il·luminació de flaix directe.',
        es: 'Superposición angular en primer plano de una boca animal sobre un retrato con ojos cerrados e iluminación de flash directo.',
        en: 'Angled foreground collage of an animal roar over a flash-lit portrait with closed eyes.',
      },
      results: {
        ca: ['Peça visual única centrada en l’impacte gestual i el contrast B/N + color.'],
        es: ['Pieza visual única centrada en el impacto gestual y el contraste B/N + color.'],
        en: ['Single bold visual study exploring gesture and B&W-to-color contrast.'],
      },
      deliverables: [
        {
          id: 'ma-p1',
          title: { ca: 'Fotomuntatge Final', es: 'Fotomontaje Final', en: 'Final Photomontage' },
          caption: { ca: 'Làmina completa en alta resolució.', es: 'Lámina completa en alta resolución.', en: 'Full high-resolution composition.' },
          image: '/treballs/pages/montaje-animal/page-01.webp',
        },
      ],
    },
    {
      id: 'classe-03-place-branding-pirineus',
      index: '03',
      slug: 'place-branding-els-pirineus',
      folder: 'classe',
      title: 'Place Branding Els Pirineus',
      category: {
        ca: 'Place Branding · 4 Projectes Integrats',
        es: 'Place Branding · 4 Proyectos Integrados',
        en: 'Place Branding · 4 Integrated Projects',
      },
      subject: {
        ca: 'Treballs de Classe · Brief, Logotip, Manual i Cartells',
        es: 'Trabajos de Clase · Brief, Logotipo, Manual y Carteles',
        en: 'Class Works · Brief, Logo, Brand Book & Posters',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Projecte integral de marca territorial per als Pirineus format per 4 entregables connectats: Brief Creatiu, Desenvolupament de Logotip, Manual de Marca i Cartells Pirineus.',
        es: 'Proyecto integral de marca territorial para los Pirineos compuesto por 4 entregables conectados: Brief Creativo, Desarrollo de Logotipo, Manual de Marca y Carteles Pirineos.',
        en: 'Comprehensive territorial branding project for Els Pirineus uniting 4 connected deliverables: Creative Brief, Logo Process, Brand Guidelines, and Posters.',
      },
      tagline: {
        ca: '«A prop de casa» — 3 muntanyes, una identitat territorial i 4 peces completes.',
        es: '«A prop de casa» — 3 montañas, una identidad territorial y 4 piezas completas.',
        en: '“Close to home” — 3 mountains, one territorial identity, and 4 complete deliverables.',
      },
      coverImage: '/images/cover-pirineus.svg',
      pdfUrl: '/treballs/files/pirineus-manual.pdf',
      accentColor: '#5a0616',
      tags: ['Place Branding', 'Els Pirineus', 'Identitat Visual', 'Cartells'],
      subSections: {
        ca: [
          'Brief Creatiu — Els Pirineus',
          'Els Pirineus — Logotip',
          'Els Pirineus — Manual de Marca',
          'Cartells Pirineus',
        ],
        es: [
          'Brief Creativo — Els Pirineus',
          'Els Pirineus — Logotipo',
          'Els Pirineus — Manual de Marca',
          'Carteles Pirineos',
        ],
        en: [
          'Creative Brief — Els Pirineus',
          'Els Pirineus — Logo Process',
          'Els Pirineus — Brand Manual',
          'Cartells Pirineus (Posters)',
        ],
      },
      challenge: {
        ca: 'Posicionar els Pirineus com una alternativa d’aventura i paisatges espectaculars igual que els Alps o les Dolomites, però «a prop de casa», dirigit a joves i adults de 18 a 40 anys.',
        es: 'Posicionar los Pirineos como una alternativa de aventura y paisajes espectaculares equiparable a los Alpes o Dolomitas, pero «cerca de casa», dirigido a jóvenes y adultos de 18 a 40 años.',
        en: 'Position the Pyrenees as a breathtaking mountain destination on par with the Alps or Dolomites—right “close to home” for 18–40-year-old outdoor enthusiasts.',
      },
      insight: {
        ca: 'Sovint busquem paisatges impressionants a l’estranger pensant que cal viatjar lluny, quan tenim cims, llacs, senderisme i escalada igual d’espectaculars molt a prop.',
        es: 'A menudo buscamos paisajes impresionantes en el extranjero pensando que hace falta viajar lejos, cuando tenemos cumbres, lagos y rutas igual de espectaculares muy cerca.',
        en: 'People often assume awe-inspiring peaks require long-haul trips abroad, overlooking identical natural drama right next door.',
      },
      strategy: {
        ca: 'Creació d’una identitat basada en tres muntanyes geomètriques superposades en verds naturals (Pantone 7476 C, 416 C, 5855 C, 4192 C) i tipografia Montserrat / Bebas Neue, desplegada del Brief Creatiu al Manual de Marca i als 3 cartells d’acció: DESAFIA’T, EXPLORA i CONNECTA.',
        es: 'Creación de una identidad basada en tres montañas geométricas superpuestas en verdes naturales (Pantone 7476 C, 416 C, 5855 C, 4192 C) y tipografía Montserrat / Bebas Neue, desplegada desde el Brief Creativo hasta el Manual de Marca y los 3 carteles: DESAFIA’T, EXPLORA y CONNECTA.',
        en: 'Crafted an identity anchored by three overlapping geometric mountains in natural alpine greens (Pantone 7476 C, 416 C, 5855 C, 4192 C) and Montserrat/Bebas Neue typography—spanning Brief, Logo Sketches, Brand Book, and 3 outdoor posters: DESAFIA’T, EXPLORA, and CONNECTA.',
      },
      results: {
        ca: [
          '4 lliuraments complets integrats: Brief Creatiu, Procés de Logotip, Manual de Marca i Cartells Pirineus.',
          'Sistema cromàtic corporatiu documentat amb codis Pantone, CMYK, RGB i HTML.',
          'Campanya exterior en opis amb els verbs imperatius DESAFIA’T, EXPLORA i CONNECTA sota el lema «A prop de casa».',
        ],
        es: [
          '4 entregas completas integradas: Brief Creativo, Proceso de Logotipo, Manual de Marca y Carteles Pirineos.',
          'Sistema cromático corporativo documentado con códigos Pantone, CMYK, RGB y HTML.',
          'Campaña exterior en mupis con los verbos imperativos DESAFIA’T, EXPLORA y CONNECTA bajo el lema «A prop de casa».',
        ],
        en: [
          '4 complete integrated chapters: Creative Brief, Logo Design, Brand Manual, and Cartells Pirineus.',
          'Documented corporate palette with Pantone, CMYK, RGB, and HTML specifications.',
          '3-poster OOH citylight campaign featuring DESAFIA’T, EXPLORA, and CONNECTA.',
        ],
      },
      deliverables: [
        {
          id: 'pir-del-1',
          title: { ca: '01 · Brief Creatiu', es: '01 · Brief Creativo', en: '01 · Creative Brief' },
          caption: { ca: 'Estratègia, target 18–40 anys i promesa de marca.', es: 'Estrategia, target 18–40 años y promesa de marca.', en: 'Strategy, 18–40 target & brand promise.' },
          image: '/treballs/pages/pirineus-brief/page-01.webp',
        },
        {
          id: 'pir-del-2',
          title: { ca: '02 · Procés del Logotip', es: '02 · Proceso del Logotipo', en: '02 · Logo Exploration' },
          caption: { ca: 'Esbossos manuals, inspiració i 5 propostes gràfiques.', es: 'Bocetos manuales, inspiración y 5 propuestas gráficas.', en: 'Hand sketches, moodboard & 5 logo routes.' },
          image: '/treballs/pages/pirineus-logotip/page-01.webp',
        },
        {
          id: 'pir-del-3',
          title: { ca: '03 · Manual de Marca', es: '03 · Manual de Marca', en: '03 · Brand Guidelines' },
          caption: { ca: 'Logotip de les 3 muntanyes, Pantones, retícula i usos.', es: 'Logotipo de las 3 montañas, Pantones, retícula y usos.', en: '3-mountain emblem, Pantone specs & usage rules.' },
          image: '/treballs/pages/pirineus-manual/page-01.webp',
        },
        {
          id: 'pir-del-4',
          title: { ca: '04 · Cartells Pirineus', es: '04 · Carteles Pirineos', en: '04 · Cartells Pirineus' },
          caption: { ca: 'Mockup triple d’opis: DESAFIA’T, EXPLORA, CONNECTA.', es: 'Mockup triple de mupis: DESAFIA’T, EXPLORA, CONNECTA.', en: 'Triple OOH street display: DESAFIA’T, EXPLORA, CONNECTA.' },
          image: '/treballs/pages/pirineus-cartells/page-05.webp',
        },
      ],
      bundledParts: [
        {
          id: 'part-brief',
          index: '01',
          title: {
            ca: 'Brief Creatiu — Els Pirineus',
            es: 'Brief Creativo — Els Pirineus',
            en: 'Creative Brief — Els Pirineus',
          },
          subtitle: {
            ca: 'Grup A6: Mariano Escalante, Aina Font de Rubinat i Carla Gascó',
            es: 'Grupo A6: Mariano Escalante, Aina Font de Rubinat y Carla Gascó',
            en: 'Group A6: Mariano Escalante, Aina Font de Rubinat & Carla Gascó',
          },
          description: {
            ca: 'Definició de producte, objectiu de comunicació, públic objectiu (18–40 anys aficionats a la muntanya), promesa central («no cal anar tan lluny»), reason why i to inspirador, natural, proper i motivador.',
            es: 'Definición de producto, objetivo de comunicación, público objetivo (18–40 años aficionados a la montaña), promesa central («no hace falta ir tan lejos»), reason why y tono inspirador, natural, cercano y motivador.',
            en: 'Product overview, communication objective, target audience (18–40 outdoor lovers), core promise (“no need to go far”), reason why, and natural/inspiring tone.',
          },
          pdfUrl: '/treballs/files/pirineus-brief.pdf',
          pages: [
            '/treballs/pages/pirineus-brief/page-01.webp',
            '/treballs/pages/pirineus-brief/page-02.webp',
            '/treballs/pages/pirineus-brief/page-03.webp',
          ],
        },
        {
          id: 'part-logotip',
          index: '02',
          title: {
            ca: 'Els Pirineus — Logotip',
            es: 'Els Pirineus — Logotipo',
            en: 'Els Pirineus — Logo Process',
          },
          subtitle: {
            ca: 'Carla Gascó Brull · Esbossos, inspiració i 5 rutes gràfiques',
            es: 'Carla Gascó Brull · Bocetos, inspiración y 5 rutas gráficas',
            en: 'Carla Gascó Brull · Sketches, inspiration & 5 logo concepts',
          },
          description: {
            ca: 'Recorregut creatiu des dels esbossos en paper i el moodboard geogràfic fins a 5 propostes formals: silueta de la serralada, caminants, formes orgàniques de llac i muntanya, i empremta dactilar amb isolínies topogràfiques.',
            es: 'Recorrido creativo desde los bocetos en papel y el moodboard geográfico hasta 5 propuestas formales: silueta de la cordillera, senderistas, formas orgánicas y huella dactilar con isolíneas topográficas.',
            en: 'Creative journey from hand sketches and topographic inspiration to 5 logo explorations: mountain ridge silhouettes, hikers, organic lake forms, and contour-line fingerprints.',
          },
          pages: [
            '/treballs/pages/pirineus-logotip/page-01.webp',
            '/treballs/pages/pirineus-logotip/page-02.webp',
            '/treballs/pages/pirineus-logotip/page-03.webp',
            '/treballs/pages/pirineus-logotip/page-04.webp',
            '/treballs/pages/pirineus-logotip/page-05.webp',
            '/treballs/pages/pirineus-logotip/page-06.webp',
            '/treballs/pages/pirineus-logotip/page-07.webp',
            '/treballs/pages/pirineus-logotip/page-08.webp',
          ],
        },
        {
          id: 'part-manual',
          index: '03',
          title: {
            ca: 'Els Pirineus — Manual de Marca',
            es: 'Els Pirineus — Manual de Marca',
            en: 'Els Pirineus — Brand Manual',
          },
          subtitle: {
            ca: 'Identitat definitiva de les 3 muntanyes superposades',
            es: 'Identidad definitiva de las 3 montañas superpuestas',
            en: 'Final 3-mountain overlapping visual identity',
          },
          description: {
            ca: 'Manual corporatiu complet: àrea de protecció i mida mínima (16,4 mm), paleta oficial (Pantone 7476 C, 416 C, 5855 C, 4192 C), família tipogràfica Montserrat i normes d’usos correctes i incorrectes.',
            es: 'Manual corporativo completo: área de protección y tamaño mínimo (16,4 mm), paleta oficial (Pantone 7476 C, 416 C, 5855 C, 4192 C), tipografía Montserrat y usos correctos e incorrectos.',
            en: 'Complete brand guidelines: clear space & minimum size (16.4 mm), official Pantone palette (7476 C, 416 C, 5855 C, 4192 C), Montserrat type family, and dos/don’ts.',
          },
          pdfUrl: '/treballs/files/pirineus-manual.pdf',
          pages: [
            '/treballs/pages/pirineus-manual/page-01.webp',
            '/treballs/pages/pirineus-manual/page-02.webp',
            '/treballs/pages/pirineus-manual/page-03.webp',
            '/treballs/pages/pirineus-manual/page-04.webp',
            '/treballs/pages/pirineus-manual/page-05.webp',
            '/treballs/pages/pirineus-manual/page-06.webp',
            '/treballs/pages/pirineus-manual/page-07.webp',
            '/treballs/pages/pirineus-manual/page-08.webp',
          ],
        },
        {
          id: 'part-cartells',
          index: '04',
          title: {
            ca: 'Cartells Pirineus',
            es: 'Carteles Pirineos',
            en: 'Cartells Pirineus',
          },
          subtitle: {
            ca: 'Campanya exterior «A PROP DE CASA» · DESAFIA’T · EXPLORA · CONNECTA',
            es: 'Campaña exterior «A PROP DE CASA» · DESAFIA’T · EXPLORA · CONNECTA',
            en: 'Outdoor campaign “A PROP DE CASA” · DESAFIA’T · EXPLORA · CONNECTA',
          },
          description: {
            ca: 'Trilogia de cartells minimalistes amb tipografia Bebas Neue en els tres verds de les muntanyes del logotip: escalada en gel (DESAFIA’T), llac d’alta muntanya (EXPLORA) i senderisme (CONNECTA), amb aplicació real en opis i justificació retòrica.',
            es: 'Trilogía de carteles minimalistas con tipografía Bebas Neue en los tres verdes del logotipo: escalada en hielo (DESAFIA’T), lago de alta montaña (EXPLORA) y senderismo (CONNECTA), con aplicación real en mupis y justificación retórica.',
            en: 'Minimalist poster trilogy set in Bebas Neue using the three greens of the logo: ice climbing (DESAFIA’T), alpine lake (EXPLORA), and hiking (CONNECTA), with street mockup and rhetorical rationale.',
          },
          pages: [
            '/treballs/pages/pirineus-cartells/page-01.webp',
            '/treballs/pages/pirineus-cartells/page-02.webp',
            '/treballs/pages/pirineus-cartells/page-03.webp',
            '/treballs/pages/pirineus-cartells/page-04.webp',
            '/treballs/pages/pirineus-cartells/page-05.webp',
            '/treballs/pages/pirineus-cartells/page-06.webp',
          ],
        },
      ],
    },
    {
      id: 'classe-04-historia-beso',
      index: '04',
      slug: 'historia-de-un-beso',
      folder: 'classe',
      title: 'Historia de un beso',
      category: {
        ca: 'Campanya Publicitària · Spotify',
        es: 'Campaña Publicitaria · Spotify',
        en: 'Advertising Campaign · Spotify',
      },
      subject: {
        ca: 'Treballs de Classe · Storytelling Musical',
        es: 'Trabajos de Clase · Storytelling Musical',
        en: 'Class Works · Music Storytelling',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Campanya en 3 actes per a Spotify basada en l’escena del primer petó de «A tres metros sobre el cielo» amb codis escanejables.',
        es: 'Campaña en 3 actos para Spotify basada en la escena del primer beso de «A tres metros sobre el cielo» con códigos escaneables.',
        en: 'Three-act Spotify campaign built around a cinematic first-kiss sequence with scannable Spotify codes.',
      },
      tagline: {
        ca: '«Fueron 3 canciones y se besaron» — La música com a fil narratiu d’una emoció.',
        es: '«Fueron 3 canciones y se besaron» — La música como hilo narrativo de una emoción.',
        en: '“It took 3 songs and they kissed” — Music as romantic storytelling.',
      },
      coverImage: '/images/cover-historia-beso.jpeg',
      pdfUrl: '/treballs/files/historia-beso.pdf',
      accentColor: '#5a0616',
      tags: ['Spotify', 'Storytelling', 'Campanya Gràfica'],
      subSections: {
        ca: ['Can’t Take My Eyes Off You', 'I Wanna Be Yours', 'Kiss Me', 'Explicació'],
        es: ['Can’t Take My Eyes Off You', 'I Wanna Be Yours', 'Kiss Me', 'Explicación'],
        en: ['Can’t Take My Eyes Off You', 'I Wanna Be Yours', 'Kiss Me', 'Rationale'],
      },
      challenge: {
        ca: 'Demostrar com Spotify connecta la música amb les emocions humanes explicant una història d’amor completa en tres anuncis seqüencials.',
        es: 'Demostrar cómo Spotify conecta la música con las emociones humanas contando una historia de amor completa en tres anuncios secuenciales.',
        en: 'Show how Spotify connects music with emotion by telling an entire romantic story across three sequential ads.',
      },
      insight: {
        ca: 'Les cançons actuen com a banda sonora de moments irrepetibles: la mirada, l’acostament i el petó tenen cadascun la seva pròpia melodia.',
        es: 'Las canciones actúan como banda sonora de momentos irrepetibles: la mirada, el acercamiento y el beso tienen cada uno su propia melodía.',
        en: 'Songs serve as the soundtrack to pivotal moments: the glance, the closeness, and the kiss each have their own track.',
      },
      strategy: {
        ca: 'Tríptic fotogràfic en blanc i negre d’estètica cinematogràfica protagonitzat per tres títols i codis Spotify escanejables: «Can’t Take My Eyes Off You», «I Wanna Be Yours» i «Kiss Me», culminant amb el claim «fueron 3 canciones y se besaron».',
        es: 'Tríptico fotográfico en blanco y negro de estética cinematográfica protagonizado por tres títulos y códigos Spotify escaneables: «Can’t Take My Eyes Off You», «I Wanna Be Yours» y «Kiss Me», culminando con el claim «fueron 3 canciones y se besaron».',
        en: 'Cinematic black-and-white photo triptych paired with scannable Spotify codes for “Can’t Take My Eyes Off You”, “I Wanna Be Yours”, and “Kiss Me”, closing with “fueron 3 canciones y se besaron”.',
      },
      results: {
        ca: [
          'Sèrie de 3 peces interactives amb codis reals de Spotify.',
          'Narrativa progressiva en tres temps: mirada, acostament i petó.',
        ],
        es: [
          'Serie de 3 piezas interactivas con códigos reales de Spotify.',
          'Narrativa progresiva en tres tiempos: mirada, acercamiento y beso.',
        ],
        en: [
          'Interactive 3-part print series with scannable Spotify codes.',
          'Progressive three-beat arc: glance, closeness, and kiss.',
        ],
      },
      deliverables: [
        {
          id: 'hb-1',
          title: { ca: 'Portada · Spotify', es: 'Portada · Spotify', en: 'Cover · Spotify' },
          caption: { ca: 'Pàgina 01 — Presentació de la campanya.', es: 'Página 01 — Presentación de la campaña.', en: 'Page 01 — Campaign cover.' },
          image: '/treballs/pages/historia-beso/page-01.webp',
        },
        {
          id: 'hb-2',
          title: { ca: '01 · Can’t Take My Eyes Off You', es: '01 · Can’t Take My Eyes Off You', en: '01 · Can’t Take My Eyes Off You' },
          caption: { ca: 'Acte I — La mirada.', es: 'Acto I — La mirada.', en: 'Act I — The glance.' },
          image: '/treballs/pages/historia-beso/page-02.webp',
        },
        {
          id: 'hb-3',
          title: { ca: '02 · I Wanna Be Yours', es: '02 · I Wanna Be Yours', en: '02 · I Wanna Be Yours' },
          caption: { ca: 'Acte II — L’acostament.', es: 'Acto II — El acercamiento.', en: 'Act II — Getting closer.' },
          image: '/treballs/pages/historia-beso/page-03.webp',
        },
        {
          id: 'hb-4',
          title: { ca: '03 · Kiss Me', es: '03 · Kiss Me', en: '03 · Kiss Me' },
          caption: { ca: 'Acte III — El petó · «Fueron 3 canciones y se besaron».', es: 'Acto III — El beso · «Fueron 3 canciones y se besaron».', en: 'Act III — The kiss.' },
          image: '/treballs/pages/historia-beso/page-04.webp',
        },
        {
          id: 'hb-5',
          title: { ca: 'Explicació de la Campanya', es: 'Explicación de la Campaña', en: 'Campaign Rationale' },
          caption: { ca: 'Pàgina 05 — Memòria conceptual.', es: 'Página 05 — Memoria conceptual.', en: 'Page 05 — Conceptual notes.' },
          image: '/treballs/pages/historia-beso/page-05.webp',
        },
      ],
    },
    {
      id: 'classe-05-exercici-illustrator',
      index: '05',
      slug: 'exercici-illustrator',
      folder: 'classe',
      title: 'Exercici Illustrator',
      category: {
        ca: 'Il·lustració Vectorial',
        es: 'Ilustración Vectorial',
        en: 'Vector Illustration',
      },
      subject: {
        ca: 'Treballs de Classe · Adobe Illustrator',
        es: 'Trabajos de Clase · Adobe Illustrator',
        en: 'Class Works · Adobe Illustrator',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Autoretrat vectorial desenvolupat a Adobe Illustrator mitjançant capes geomètriques de llum, volum i ombra.',
        es: 'Autorretrato vectorial desarrollado en Adobe Illustrator mediante capas geométricas de luz, volumen y sombra.',
        en: 'Vector self-portrait crafted in Adobe Illustrator using layered geometric highlights and shadows.',
      },
      tagline: {
        ca: 'Síntesi de trets facials, cabell en plans i paleta càlida i oliva.',
        es: 'Síntesis de rasgos faciales, cabello en planos y paleta cálida y oliva.',
        en: 'Clean facial synthesis, layered hair volumes, and warm olive tones.',
      },
      coverImage: '/treballs/exercici-illustrator.webp',
      accentColor: '#5a0616',
      tags: ['Adobe Illustrator', 'Vector', 'Retrat'],
      subSections: {
        ca: ['Vectorització a ploma', 'Plans de llum i ombra', 'Acabat cromàtic'],
        es: ['Vectorización a pluma', 'Planos de luz y sombra', 'Acabado cromático'],
        en: ['Pen tool vectoring', 'Light & shadow planes', 'Color finish'],
      },
      challenge: {
        ca: 'Traducció d’un retrat fotogràfic a il·lustració vectorial plana mantenint l’expressió natural i la profunditat sense degradats complexos.',
        es: 'Traducción de un retrato fotográfico a ilustración vectorial plana manteniendo la expresión natural y la profundidad sin degradados complejos.',
        en: 'Translate a portrait photograph into flat vector illustration while preserving natural expression and depth.',
      },
      insight: {
        ca: 'Descomposar el rostre i els cabells en blocs de color ben jerarquitzats aporta volum immediat i un estil editorial net.',
        es: 'Descomponer el rostro y el cabello en bloques de color bien jerarquizados aporta volumen inmediato y un estilo editorial limpio.',
        en: 'Breaking skin and hair into structured color planes creates clean editorial depth.',
      },
      strategy: {
        ca: 'Treball detallat amb l’eina ploma per definir mirades, joies minimalistes i capes tonals al cabell i la pell.',
        es: 'Trabajo detallado con la herramienta pluma para definir mirada, joyería minimalista y capas tonales en cabello y piel.',
        en: 'Detailed pen-tool paths defining eyes, delicate necklaces, and tonal hair layers.',
      },
      results: {
        ca: ['Il·lustració vectorial escalable sense pèrdua de qualitat.'],
        es: ['Ilustración vectorial escalable sin pérdida de calidad.'],
        en: ['Infinitely scalable editorial vector portrait.'],
      },
      deliverables: [
        {
          id: 'ill-1',
          title: { ca: 'Retrat Vectorial Final', es: 'Retrato Vectorial Final', en: 'Final Vector Portrait' },
          caption: { ca: 'Exercici d’Adobe Illustrator · Carla Gascó.', es: 'Ejercicio de Adobe Illustrator · Carla Gascó.', en: 'Adobe Illustrator artwork · Carla Gascó.' },
          image: '/treballs/exercici-illustrator.webp',
        },
      ],
    },
    {
      id: 'classe-06-passa-desapercebut',
      index: '06',
      slug: 'el-que-passa-desapercebut',
      folder: 'classe',
      title: 'El que passa desapercebut',
      category: {
        ca: 'Assaig Fotogràfic & Narrativa Visual',
        es: 'Ensayo Fotográfico & Narrativa Visual',
        en: 'Photo Essay & Visual Storytelling',
      },
      subject: {
        ca: 'Treballs de Classe · Fotografia Urbana',
        es: 'Trabajos de Clase · Fotografía Urbana',
        en: 'Class Works · Urban Photography',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Recull fotogràfic centrat en les llums, les ombres i els reflexos quotidians del trajecte de casa a la universitat.',
        es: 'Recopilación fotográfica centrada en las luces, sombras y reflejos cotidianos del trayecto de casa a la universidad.',
        en: 'Photo essay capturing everyday light, shadows, and reflections along the daily commute to university.',
      },
      tagline: {
        ca: 'Donar protagonisme als detalls invisibles que sempre ens acompanyen.',
        es: 'Dar protagonismo a los detalles invisibles que siempre nos acompañan.',
        en: 'Giving center stage to the quiet reflections and shadows we walk past every day.',
      },
      coverImage: '/images/cover-passa-desapercebut.jpeg',
      pdfUrl: '/treballs/files/passa-desapercebut.pdf',
      accentColor: '#5a0616',
      tags: ['Fotografia', 'Observació', 'Narrativa'],
      subSections: {
        ca: ['Portada', 'Text conceptual', 'Sèrie I (8 fotos)', 'Sèrie II (4 fotos)'],
        es: ['Portada', 'Texto conceptual', 'Serie I (8 fotos)', 'Serie II (4 fotos)'],
        en: ['Cover', 'Artist statement', 'Series I (8 photos)', 'Series II (4 photos)'],
      },
      challenge: {
        ca: 'Trobar un fil conductor poètic en un recorregut rutinari i demostrar que la mirada creativa transforma l’entorn habitual.',
        es: 'Encontrar un hilo conductor poético en un recorrido rutinario y demostrar que la mirada creativa transforma el entorno habitual.',
        en: 'Find a poetic thread within a routine daily commute and transform familiar streets through careful observation.',
      },
      insight: {
        ca: 'L’ombra sempre ens acompanya fins que desapareix la llum, i els reflexos ens retornen una altra versió de nosaltres i de la ciutat.',
        es: 'La sombra siempre nos acompaña hasta que desaparece la luz, y los reflejos nos devuelven otra versión de nosotros y de la ciudad.',
        en: 'Shadows follow us whenever light exists, while reflections return unexpected versions of ourselves and the city.',
      },
      strategy: {
        ca: 'Sèrie de 12 fotografies capturades sobre vidres, ascensors, reixes modernistes, voreres de Barcelona, retrovisors i baranes metàl·liques.',
        es: 'Serie de 12 fotografías capturadas sobre cristales, ascensores, rejas modernistas, aceras de Barcelona, retrovisores y barandillas metálicas.',
        en: '12-photograph grid documenting glass panes, elevators, wrought-iron gates, Barcelona sidewalks, mirrors, and chrome handrails.',
      },
      results: {
        ca: [
          '12 fotografies organitzades en doble graella editorial.',
          'Assaig escrit en primera persona reflexionant sobre llum i identitat.',
        ],
        es: [
          '12 fotografías organizadas en doble cuadrícula editorial.',
          'Ensayo escrito en primera persona reflexionando sobre luz e identidad.',
        ],
        en: [
          '12 curated photographs presented in dual editorial grids.',
          'First-person visual essay on light, shadow, and perception.',
        ],
      },
      deliverables: [
        {
          id: 'pd-1',
          title: { ca: 'Portada', es: 'Portada', en: 'Cover' },
          caption: { ca: 'Pàgina 01 — El que passa desapercebut.', es: 'Página 01 — El que passa desapercebut.', en: 'Page 01 — Cover.' },
          image: '/treballs/pages/passa-desapercebut/page-01.webp',
        },
        {
          id: 'pd-2',
          title: { ca: 'Text Conceptual', es: 'Texto Conceptual', en: 'Statement' },
          caption: { ca: 'Pàgina 02 — Reflexió sobre llums, ombres i reflexos.', es: 'Página 02 — Reflexión sobre luces, sombras y reflejos.', en: 'Page 02 — Essay text.' },
          image: '/treballs/pages/passa-desapercebut/page-02.webp',
        },
        {
          id: 'pd-3',
          title: { ca: 'Sèrie Fotogràfica I', es: 'Serie Fotográfica I', en: 'Photo Grid I' },
          caption: { ca: 'Pàgina 03 — 8 captures del trajecte urbà.', es: 'Página 03 — 8 capturas del trayecto urbano.', en: 'Page 03 — 8 street captures.' },
          image: '/treballs/pages/passa-desapercebut/page-03.webp',
        },
        {
          id: 'pd-4',
          title: { ca: 'Sèrie Fotogràfica II', es: 'Serie Fotográfica II', en: 'Photo Grid II' },
          caption: { ca: 'Pàgina 04 — 4 captures finals de reflexos i ombres.', es: 'Página 04 — 4 capturas finales de reflejos y sombras.', en: 'Page 04 — 4 closing captures.' },
          image: '/treballs/pages/passa-desapercebut/page-04.webp',
        },
      ],
    },
    {
      id: 'classe-07-exercici-nom',
      index: '07',
      slug: 'exercici-nom',
      folder: 'classe',
      title: 'Exercici Nom',
      category: {
        ca: 'Disseny Tipogràfic & Identitat Personal',
        es: 'Diseño Tipográfico & Identidad Personal',
        en: 'Typographic Design & Personal Mark',
      },
      subject: {
        ca: 'Treballs de Classe · Adobe Illustrator (.ai)',
        es: 'Trabajos de Clase · Adobe Illustrator (.ai)',
        en: 'Class Works · Adobe Illustrator (.ai)',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Logotip tipogràfic personal construït sobre el nom «carla» jugant amb la fusió formal de les lletres finals.',
        es: 'Logotipo tipográfico personal construido sobre el nombre «carla» jugando con la fusión formal de las letras finales.',
        en: 'Personal typographic wordmark built on “carla” with an intentional structural twist on the final letters.',
      },
      tagline: {
        ca: 'Signatura tipogràfica minimalista en dos tons i doble lectura visual.',
        es: 'Firma tipográfica minimalista en dos tonos y doble lectura visual.',
        en: 'Minimalist two-tone personal wordmark with clever typographic duality.',
      },
      coverImage: '/treballs/pages/exercici-nom/page-01.webp',
      accentColor: '#5a0616',
      tags: ['Tipografia', 'Illustrator', 'Logotip Personal'],
      subSections: {
        ca: ['Construcció tipogràfica', 'Contrast cromàtic', 'Arxiu vectorial .ai'],
        es: ['Construcción tipográfica', 'Contraste cromático', 'Archivo vectorial .ai'],
        en: ['Type construction', 'Color contrast', 'Vector .ai master'],
      },
      challenge: {
        ca: 'Crear una marca tipogràfica personal reconeixible a partir del propi nom sense ornaments innecessaris.',
        es: 'Crear una marca tipográfica personal reconocible a partir del propio nombre sin adornos innecesarios.',
        en: 'Create a memorable personal typographic mark solely from letterforms.',
      },
      insight: {
        ca: 'Modificar subtilment el traç de les dues últimes lletres («la» / «19») converteix una paraula quotidiana en un signe d’identitat únic.',
        es: 'Modificar sutilmente el trazo de las dos últimas letras («la» / «19») convierte una palabra cotidiana en un signo de identidad único.',
        en: 'Altering the closing letterforms turns a familiar name into an unmistakable signature mark.',
      },
      strategy: {
        ca: 'Combinació de negre sòlid («car») i marró terra («la» / «19») en cursiva dinàmica amb un equilibri net sobre fons blanc.',
        es: 'Combinación de negro sólido («car») y marrón tierra («la» / «19») en cursiva dinámica con equilibrio limpio sobre fondo blanco.',
        en: 'Dynamic italic letterforms pairing solid ink (“car”) with warm earth brown (“la” / “19”).',
      },
      results: {
        ca: ['Original vectorial en format Adobe Illustrator (.ai) integrat al portafoli.'],
        es: ['Original vectorial en formato Adobe Illustrator (.ai) integrado en el portfolio.'],
        en: ['Native Adobe Illustrator (.ai) typographic mark integrated directly.'],
      },
      deliverables: [
        {
          id: 'nom-1',
          title: { ca: 'Signatura Tipogràfica «carla»', es: 'Firma Tipográfica «carla»', en: 'Personal Wordmark “carla”' },
          caption: { ca: 'Render directe des de l’arxiu original Exercici nom.ai.', es: 'Render directo desde el archivo original Exercici nom.ai.', en: 'Direct render from Exercici nom.ai.' },
          image: '/treballs/pages/exercici-nom/page-01.webp',
        },
      ],
    },
    {
      id: 'classe-08-gif-muntanyes',
      index: '08',
      slug: 'gif-muntanyes-pirineus',
      folder: 'classe',
      title: 'GIF de les Muntanyes · Els Pirineus',
      category: {
        ca: 'Motion Graphics & Animació',
        es: 'Motion Graphics & Animación',
        en: 'Motion Graphics & Loop Animation',
      },
      subject: {
        ca: 'Treballs de Classe · Identitat Animada',
        es: 'Trabajos de Clase · Identidad Animada',
        en: 'Class Works · Animated Identity',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Animació en bucle que mostra la transformació dels Pirineus al llarg de les quatre estacions i la nit sota el logotip de les 3 muntanyes.',
        es: 'Animación en bucle que muestra la transformación de los Pirineos a lo largo de las cuatro estaciones y la noche bajo el logotipo de las 3 montañas.',
        en: 'Seamless loop animation illustrating the Pyrenees across all four seasons and night under the 3-mountain emblem.',
      },
      tagline: {
        ca: 'Hivern, primavera, estiu, tardor i nit estrellada en un sol paisatge viu.',
        es: 'Invierno, primavera, verano, otoño y noche estrellada en un solo paisaje vivo.',
        en: 'Winter, spring, summer, autumn, and starry night in one continuous loop.',
      },
      coverImage: '/images/cover-pirineus.svg',
      videoSrc: '/treballs/pirineus-muntanyes.mp4',
      accentColor: '#5a0616',
      tags: ['Motion', 'GIF Loop', 'Els Pirineus'],
      subSections: {
        ca: ['Transició estacional', 'Integració del logo', 'Bucle continu'],
        es: ['Transición estacional', 'Integración del logo', 'Bucle continuo'],
        en: ['Seasonal cycle', 'Logo integration', 'Seamless loop'],
      },
      challenge: {
        ca: 'Donar vida a la marca «Els Pirineus» demostrant que és una destinació atractiva durant tot l’any i no només a l’hivern.',
        es: 'Dar vida a la marca «Els Pirineus» demostrando que es un destino atractivo durante todo el año y no solo en invierno.',
        en: 'Bring the “Els Pirineus” identity to life by proving it is a vibrant year-round destination beyond winter.',
      },
      insight: {
        ca: 'Un paisatge il·lustrat que canvia cromàticament entre estacions comunica diversitat natural i dinamisme en només cinc segons.',
        es: 'Un paisaje ilustrado que cambia cromáticamente entre estaciones comunica diversidad natural y dinamismo en solo cinco segundos.',
        en: 'An illustrated landscape cycling through seasonal palettes communicates year-round richness in five seconds.',
      },
      strategy: {
        ca: 'Cicle visual continu amb avets, llac, sol i cel que muten de la neu hivernal a la primavera florida, tardor ocre i nit, amb adaptació en negatiu blanc del logotip.',
        es: 'Ciclo visual continuo con abetos, lago, sol y cielo que mutan de la nieve invernal a la primavera florida, otoño ocre y noche, con adaptación en negativo blanco del logotipo.',
        en: 'Continuous illustrated transition from snowy winter to spring blossoms, warm autumn, and starry night with inverted white logo state.',
      },
      results: {
        ca: ['Peça animada en bucle llesta per a xarxes socials i capçaleres digitals.'],
        es: ['Pieza animada en bucle lista para redes sociales y cabeceras digitales.'],
        en: ['Looping motion piece ready for social channels and digital banners.'],
      },
      deliverables: [
        {
          id: 'gif-1',
          title: { ca: 'Escena Animada · 4 Estacions', es: 'Escena Animada · 4 Estaciones', en: 'Animated Loop · 4 Seasons' },
          caption: { ca: 'Reproducció en bucle integrada dins de la fitxa superior.', es: 'Reproducción en bucle integrada en la ficha superior.', en: 'Live looping preview shown at the top of this case study.' },
          image: '/images/cover-pirineus.svg',
        },
      ],
    },

    // =========================================================================
    // CARPETA 2: TREBALLS EXTRA (5 PROJECTES)
    // =========================================================================
    {
      id: 'extra-01-rebranding-benetton',
      index: '09',
      slug: 'rebranding-benetton',
      folder: 'extra',
      title: 'Rebranding Benetton',
      category: {
        ca: 'Rebranding & Estratègia de Marca',
        es: 'Rebranding & Estrategia de Marca',
        en: 'Rebranding & Brand Strategy',
      },
      subject: {
        ca: 'Treballs Extra · Projecte de Marca',
        es: 'Trabajos Extra · Proyecto de Marca',
        en: 'Extra Works · Brand Project',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Proposta de rebranding per a United Colors of Benetton orientada a recuperar rellevància cultural, contemporaneïtat visual i connexió amb el públic jove.',
        es: 'Propuesta de rebranding para United Colors of Benetton orientada a recuperar relevancia cultural, contemporaneidad visual y conexión con el público joven.',
        en: 'Strategic rebranding proposal for United Colors of Benetton aimed at restoring cultural relevance and contemporary appeal.',
      },
      tagline: {
        ca: 'Actualització del llegat cromàtic i social de Benetton cap a una estètica editorial actual.',
        es: 'Actualización del legado cromático y social de Benetton hacia una estética editorial actual.',
        en: 'Updating Benetton’s iconic color and social heritage into a modern editorial language.',
      },
      coverImage: '/images/cover-benetton.jpeg',
      accentColor: '#5a0616',
      tags: ['Rebranding', 'Moda', 'Estratègia'],
      subSections: {
        ca: ['Diagnosi de marca', 'Nou posicionament', 'Sistema visual'],
        es: ['Diagnóstico de marca', 'Nuevo posicionamiento', 'Sistema visual'],
        en: ['Brand audit', 'New positioning', 'Visual system'],
      },
      challenge: {
        ca: 'Reconnectar una marca històrica de moda amb les noves generacions sense perdre el seu ADN reivindicatiu i cromàtic.',
        es: 'Reconectar una marca histórica de moda con las nuevas generaciones sin perder su ADN reivindicativo y cromático.',
        en: 'Reconnect a historic fashion label with younger consumers without losing its bold, inclusive DNA.',
      },
      insight: {
        ca: 'La generació actual demana autenticitat i qualitat atemporal més enllà de l’impacte publicitari puntual.',
        es: 'La generación actual demanda autenticidad y calidad atemporal más allá del impacto publicitario puntual.',
        en: 'Today’s audience values genuine craft and timeless identity over shock-value messaging.',
      },
      strategy: {
        ca: 'Depuració de la identitat visual, tipografia editorial contundent i nova narrativa centrada en la diversitat real i el color com a expressió.',
        es: 'Depuración de la identidad visual, tipografía editorial contundente y nueva narrativa centrada en la diversidad real y el color como expresión.',
        en: 'Refined editorial typography, focused color accents, and authentic diversity storytelling.',
      },
      results: {
        ca: ['Proposta integral de reposicionament i aplicacions de marca per a Benetton.'],
        es: ['Propuesta integral de reposicionamiento y aplicaciones de marca para Benetton.'],
        en: ['Comprehensive brand repositioning and visual system proposal.'],
      },
      deliverables: [
        {
          id: 'ben-1',
          title: { ca: 'Identitat & Reposicionament', es: 'Identidad & Reposicionamiento', en: 'Identity & Repositioning' },
          caption: { ca: 'Portada conceptual del rebranding Benetton.', es: 'Portada conceptual del rebranding Benetton.', en: 'Benetton rebranding concept board.' },
          image: '/images/cover-benetton.jpeg',
        },
      ],
    },
    {
      id: 'extra-02-banderoles-caritas',
      index: '10',
      slug: 'banderoles-caritas',
      folder: 'extra',
      title: 'Banderoles Càritas',
      category: {
        ca: 'Disseny Exterior & Comunicació Social',
        es: 'Diseño Exterior & Comunicación Social',
        en: 'Outdoor Design & Social Communication',
      },
      subject: {
        ca: 'Treballs Extra · Suport Urbà',
        es: 'Trabajos Extra · Soporte Urbano',
        en: 'Extra Works · Urban OOH',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Disseny d’una sèrie de banderoles urbanes per a Càritas pensades per generar proximitat, dignitat i crida a l’acció solidària a peu de carrer.',
        es: 'Diseño de una serie de banderolas urbanas para Cáritas pensadas para generar cercanía, dignidad y llamada a la acción solidaria a pie de calle.',
        en: 'Series of vertical urban street banners for Cáritas designed to foster empathy, dignity, and local solidarity.',
      },
      tagline: {
        ca: 'Impacte visual vertical per transformar l’espai públic en un missatge solidari.',
        es: 'Impacto visual vertical para transformar el espacio público en un mensaje solidario.',
        en: 'Vertical street presence turning everyday avenues into spaces of solidarity.',
      },
      coverImage: '/images/cover-caritas.jpeg',
      accentColor: '#5a0616',
      tags: ['Banderoles', 'Tercer Sector', 'OOH'],
      subSections: {
        ca: ['Format vertical', 'Jerarquia de missatge', 'Cromàtica solidària'],
        es: ['Formato vertical', 'Jerarquía de mensaje', 'Cromática solidaria'],
        en: ['Vertical format', 'Message hierarchy', 'Color & tone'],
      },
      challenge: {
        ca: 'Captar l’atenció dels vianants en un suport vertical elevat amb lectura molt ràpida i un to humà allunyat del dramatisme excessiu.',
        es: 'Captar la atención de los peatones en un soporte vertical elevado con lectura muy rápida y un tono humano alejado del dramatismo excesivo.',
        en: 'Capture pedestrian attention on elevated vertical banners with instant readability and warm dignity.',
      },
      insight: {
        ca: 'Els missatges directes en tons càlids i vermell/granate generen empatia immediata i reforcen la identitat reconeixible de Càritas.',
        es: 'Los mensajes directos en tonos cálidos y rojo/granate generan empatía inmediata y refuerzan la identidad reconocible de Cáritas.',
        en: 'Direct human copy paired with warm crimson tones builds immediate recognition and trust.',
      },
      strategy: {
        ca: 'Composició modular en tres banderoles complementàries amb blocs de color contrastats i tipografia neta d’alta llegibilitat urbana.',
        es: 'Composición modular en tres banderolas complementarias con bloques de color contrastados y tipografía limpia de alta legibilidad urbana.',
        en: 'Modular three-banner rhythm with high-contrast blocks and legible street typography.',
      },
      results: {
        ca: ['Sèrie de banderoles exteriors preparada per a campanya de ciutat.'],
        es: ['Serie de banderolas exteriores preparada para campaña de ciudad.'],
        en: ['Citywide vertical street-banner series ready for deployment.'],
      },
      deliverables: [
        {
          id: 'car-1',
          title: { ca: 'Sèrie de Banderoles Càritas', es: 'Serie de Banderolas Cáritas', en: 'Cáritas Banner Series' },
          caption: { ca: 'Composició modular dels suports verticals.', es: 'Composición modular de los soportes verticales.', en: 'Modular vertical street-banner layout.' },
          image: '/images/cover-caritas.jpeg',
        },
      ],
    },
    {
      id: 'extra-03-revista-vibaz',
      index: '11',
      slug: 'revista-vibaz',
      folder: 'extra',
      title: 'Revista VIBAZ',
      category: {
        ca: 'Disseny Editorial · Encàrrec Universitari',
        es: 'Diseño Editorial · Encargo Universitario',
        en: 'Editorial Design · University Commission',
      },
      subject: {
        ca: 'Treballs Extra · Jornades Universitàries Gen Z',
        es: 'Trabajos Extra · Jornadas Universitarias Gen Z',
        en: 'Extra Works · Gen Z Campus Magazine',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Vibaz és una revista que vam crear per encàrrec de la universitat per donar a conèixer les seves jornades, amb una proposta visual i comunicativa enfocada a la Generació Z, especialment a joves d’entre 19 i 25 anys.',
        es: 'Vibaz es una revista que creamos por encargo de la universidad para dar a conocer sus jornadas, con una propuesta visual y comunicativa enfocada a la Generación Z, especialmente a jóvenes de entre 19 y 25 años.',
        en: 'Vibaz is a magazine created by university commission to showcase its annual conferences, with a visual and communication concept aimed at Gen Z (ages 19–25).',
      },
      tagline: {
        ca: '«Vivaz» + «Z» — Estètica futurista, paleta vibrant i expressió lliure per a joves de 19 a 25 anys.',
        es: '«Vivaz» + «Z» — Estética futurista, paleta vibrante y expresión libre para jóvenes de 19 a 25 años.',
        en: '“Vivaz” + “Z” — Futuristic editorial aesthetic, bold colors, and authentic Gen Z voice.',
      },
      coverImage: '/images/cover-vivaz.jpeg',
      pdfUrl: '/treballs/files/revista-vivaz.pdf',
      accentColor: '#5a0616',
      tags: ['Revista Editorial', 'Generació Z', 'Blanquerna'],
      subSections: {
        ca: ['Naming «Vivaz + Z»', 'Identitat futurista', 'Paleta blau/groc/taronja/verd', 'To i valors'],
        es: ['Naming «Vivaz + Z»', 'Identidad futurista', 'Paleta azul/amarillo/naranja/verde', 'Tono y valores'],
        en: ['“Vivaz + Z” naming', 'Futuristic identity', 'Vivid color palette', 'Tone & values'],
      },
      challenge: {
        ca: 'Vibaz és una revista que vam crear per encàrrec de la universitat per donar a conèixer les seves jornades, amb una proposta visual i comunicativa enfocada a la Generació Z, especialment a joves d’entre 19 i 25 anys.',
        es: 'Vibaz es una revista que creamos por encargo de la universidad para dar a conocer sus jornadas, con una propuesta visual y comunicativa enfocada a la Generación Z, especialmente a jóvenes de entre 19 y 25 años.',
        en: 'Commissioned by the university to promote its conferences, Vibaz needed to engage 19–25-year-old Gen Z students with a fresh editorial format.',
      },
      insight: {
        ca: 'El nom combina el concepte de «vivaz», que transmet energia i dinamisme, amb la lletra «Z», en referència al públic objectiu.',
        es: 'El nombre combina el concepto de «vivaz», que transmite energía y dinamismo, con la letra «Z», en referencia al público objetivo.',
        en: 'The name merges “vivaz” (energy and dynamism) with the letter “Z” as a direct nod to the target generation.',
      },
      strategy: {
        ca: 'La seva identitat visual aposta per una estètica futurista i innovadora, amb una paleta de colors vius (blau, groc, taronja i verd). El to és informal, lúdic i proper, i transmet valors com l’autenticitat, la passió, la innovació i l’expressió lliure.',
        es: 'Su identidad visual apuesta por una estética futurista e innovadora, con una paleta de colores vivos (azul, amarillo, naranja y verde). El tono es informal, lúdico y cercano, y transmite valores como la autenticidad, la pasión, la innovación y la expresión libre.',
        en: 'Its visual identity embraces a futuristic aesthetic with a vivid palette (blue, yellow, orange, and green) and an informal, playful, approachable tone celebrating authenticity, passion, innovation, and free expression.',
      },
      results: {
        ca: [
          'Revista creada per encàrrec universitari per difondre les jornades del campus.',
          'Sistema visual futurista en blau, groc, taronja i verd adreçat a joves de 19 a 25 anys.',
          'Posicionament basat en l’autenticitat, la passió, la innovació i l’expressió lliure.',
        ],
        es: [
          'Revista creada por encargo universitario para difundir las jornadas del campus.',
          'Sistema visual futurista en azul, amarillo, naranja y verde dirigido a jóvenes de 19 a 25 años.',
          'Posicionamiento basado en la autenticidad, la pasión, la innovación y la expresión libre.',
        ],
        en: [
          'University-commissioned magazine built to promote campus conference days.',
          'Futuristic visual system in blue, yellow, orange, and green for ages 19–25.',
          'Editorial voice rooted in authenticity, passion, innovation, and free expression.',
        ],
      },
      deliverables: [
        {
          id: 'vib-1',
          title: { ca: 'Identitat & Portada VIBAZ', es: 'Identidad & Portada VIBAZ', en: 'VIBAZ Cover & Palette' },
          caption: { ca: 'Estètica futurista amb la paleta blau, groc, taronja i verd.', es: 'Estética futurista con la paleta azul, amarillo, naranja y verde.', en: 'Futuristic Gen-Z layout in blue, yellow, orange, and green.' },
          image: '/images/cover-vivaz.jpeg',
        },
      ],
    },
    {
      id: 'extra-04-postal-idilia',
      index: '12',
      slug: 'postal-nadal-idilia',
      folder: 'extra',
      title: 'Postal de Nadal · Idilia',
      category: {
        ca: 'Creativitat Corporativa & Campanya Digital',
        es: 'Creatividad Corporativa & Campaña Digital',
        en: 'Corporate Campaign & Digital Card',
      },
      subject: {
        ca: 'Treballs Extra · Idilia Foods (Grup creatiu)',
        es: 'Trabajos Extra · Idilia Foods (Grupo creativo)',
        en: 'Extra Works · Idilia Foods (Creative Team)',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Proposta de postal de Nadal bilingüe i pack de stickers per a Idilia Foods (Carla Gascó, Berta Gutiérrez, Giulia Altavilla i Maria Carrasco).',
        es: 'Propuesta de postal de Navidad bilingüe y pack de stickers para Idilia Foods (Carla Gascó, Berta Gutiérrez, Giulia Altavilla y Maria Carrasco).',
        en: 'Bilingual holiday greeting card and sticker-pack activation for Idilia Foods (team project with Carla Gascó).',
      },
      tagline: {
        ca: '«Nosotros te ayudamos con el primer paso. Tú creas el momento.»',
        es: '«Nosotros te ayudamos con el primer paso. Tú creas el momento.»',
        en: '“We help you with the first step. You create the moment.”',
      },
      coverImage: '/images/cover-idilia.jpeg',
      pdfUrl: '/treballs/files/idilia-postal.pdf',
      accentColor: '#5a0616',
      tags: ['Idilia Foods', 'Nadal', 'Email & LinkedIn'],
      subSections: {
        ca: ['Insight & Concepte', 'Postal ES & EN', 'Mockups Mail & LinkedIn', 'Tancament'],
        es: ['Insight & Concepto', 'Postal ES & EN', 'Mockups Mail & LinkedIn', 'Cierre'],
        en: ['Insight & Concept', 'ES & EN Cards', 'Mail & LinkedIn Mockups', 'Closing'],
      },
      challenge: {
        ca: 'Crear una felicitació de Nadal per a Idilia Foods que superi la postal corporativa passiva i es converteixi en un gest real de connexió entre persones.',
        es: 'Crear una felicitación de Navidad para Idilia Foods que supere la postal corporativa pasiva y se convierta en un gesto real de conexión entre personas.',
        en: 'Design a holiday campaign for Idilia Foods that goes beyond a static card to spark genuine human reconnection.',
      },
      insight: {
        ca: '«A veces, no nos faltan ganas de hablar. Nos falta una excusa para dar el primer paso.»',
        es: '«A veces, no nos faltan ganas de hablar. Nos falta una excusa para dar el primer paso.»',
        en: '“Sometimes we don’t lack the desire to talk—we just need an excuse to take the first step.”',
      },
      strategy: {
        ca: 'Postal il·lustrada amb escena nadalenca compartida entorn de marques d’Idilia (ColaCao, Nocilla, Paladín), versió en espanyol i anglès amb botó de descàrrega d’stickers digitals i desplegament en Email Marketing i LinkedIn.',
        es: 'Postal ilustrada con escena navideña compartida en torno a marcas de Idilia (ColaCao, Nocilla, Paladín), versión en español e inglés con descarga de stickers digitales y despliegue en Email Marketing y LinkedIn.',
        en: 'Illustrated holiday scene featuring Idilia products (ColaCao, Nocilla, Paladín), bilingual ES/EN cards with downloadable sticker packs, and Email & LinkedIn rollouts.',
      },
      results: {
        ca: [
          'Disseny complet de la postal en espanyol i en anglès.',
          'Mockups reals d’enviament per correu electrònic (mòbil i escriptori) i publicació a LinkedIn.',
          'Activació participativa: «Nosotros ponemos la idea. Tú solo tienes que enviarlo.»',
        ],
        es: [
          'Diseño completo de la postal en español y en inglés.',
          'Mockups reales de envío por correo electrónico (móvil y escritorio) y publicación en LinkedIn.',
          'Activación participativa: «Nosotros ponemos la idea. Tú solo tienes que enviarlo.»',
        ],
        en: [
          'Bilingual Spanish and English interactive holiday card designs.',
          'Email marketing (mobile & desktop) and LinkedIn social post mockups.',
          'Participatory call-to-action built around shareable festive stickers.',
        ],
      },
      deliverables: [
        {
          id: 'id-1',
          title: { ca: 'Insight · Primer Pas', es: 'Insight · Primer Paso', en: 'Insight · First Step' },
          caption: { ca: 'Pàgina 02 — «Nos falta una excusa para dar el primer paso».', es: 'Página 02 — «Nos falta una excusa para dar el primer paso».', en: 'Page 02 — Core human insight.' },
          image: '/treballs/pages/idilia-postal/page-02.webp',
        },
        {
          id: 'id-2',
          title: { ca: 'Concepte Creatiu', es: 'Concepto Creativo', en: 'Creative Concept' },
          caption: { ca: 'Pàgina 03 — «Nosotros somos el impulso».', es: 'Página 03 — «Nosotros somos el impulso».', en: 'Page 03 — Creative platform.' },
          image: '/treballs/pages/idilia-postal/page-03.webp',
        },
        {
          id: 'id-3',
          title: { ca: 'Postal Versió Espanyol', es: 'Postal Versión Español', en: 'Spanish Card Version' },
          caption: { ca: 'Pàgina 05 — Postal il·lustrada amb CTA d’stickers.', es: 'Página 05 — Postal ilustrada con CTA de stickers.', en: 'Page 05 — Illustrated card with sticker CTA.' },
          image: '/treballs/pages/idilia-postal/page-05.webp',
        },
        {
          id: 'id-4',
          title: { ca: 'Postal Versió Anglès', es: 'Postal Versión Inglés', en: 'English Card Version' },
          caption: { ca: 'Pàgina 06 — Adaptació internacional «Happy Holidays!».', es: 'Página 06 — Adaptación internacional «Happy Holidays!».', en: 'Page 06 — English edition.' },
          image: '/treballs/pages/idilia-postal/page-06.webp',
        },
        {
          id: 'id-5',
          title: { ca: 'Mockups Mail & LinkedIn', es: 'Mockups Mail & LinkedIn', en: 'Mail & LinkedIn Mockups' },
          caption: { ca: 'Pàgina 07 — Aplicació multicanal.', es: 'Página 07 — Aplicación multicanal.', en: 'Page 07 — Multi-channel rollout.' },
          image: '/treballs/pages/idilia-postal/page-07.webp',
        },
      ],
    },
    {
      id: 'extra-05-drop020-milfshakes',
      index: '13',
      slug: 'drop-020-milfshakes',
      folder: 'extra',
      title: 'Drop 020 · Milfshakes',
      category: {
        ca: 'Estratègia de Màrqueting & Drop Culture',
        es: 'Estrategia de Marketing & Drop Culture',
        en: 'Marketing Strategy & Drop Culture',
      },
      subject: {
        ca: 'Treballs Extra · Llançament Experiencial (Maig 2025)',
        es: 'Trabajos Extra · Lanzamiento Experiencial (Mayo 2025)',
        en: 'Extra Works · Experiential Launch (May 2025)',
      },
      year: '2025',
      clientOrBrief: {
        ca: 'Estratègia de comunicació i màrqueting per al «Drop 020 — Mystery Schrödinger Box» de Milfshakes en col·laboració amb Felipe Pantone.',
        es: 'Estrategia de comunicación y marketing para el «Drop 020 — Mystery Schrödinger Box» de Milfshakes en colaboración con Felipe Pantone.',
        en: 'Marketing and communications strategy for Milfshakes’ “Drop 020 — Mystery Schrödinger Box” in collaboration with Felipe Pantone.',
      },
      tagline: {
        ca: '«Serà la curiositat qui matarà l’art?» — FOMO, misteri quàntic i una caixa sense retorn.',
        es: '«¿Será la curiosidad quien matará el arte?» — FOMO, misterio cuántico y una caja sin retorno.',
        en: '“Will curiosity kill the art?” — FOMO, quantum mystery, and an irreversible unboxing choice.',
      },
      coverImage: '/images/cover-milfshakes.jpeg',
      pdfUrl: '/treballs/files/milfshakes-drop020.pdf',
      accentColor: '#5a0616',
      tags: ['Milfshakes', 'Estratègia FOMO', 'Felipe Pantone'],
      subSections: {
        ca: ['Què és Milfshakes?', 'Mystery Schrödinger Box', 'Felipe Pantone x Milfshakes', 'Estratègia de comunicació'],
        es: ['¿Qué es Milfshakes?', 'Mystery Schrödinger Box', 'Felipe Pantone x Milfshakes', 'Estrategia de comunicación'],
        en: ['What is Milfshakes?', 'Mystery Schrödinger Box', 'Felipe Pantone x Milfshakes', 'Comms Strategy'],
      },
      challenge: {
        ca: 'Idear un drop exclusiu per a Milfshakes que superi el producte físic convencional i converteixi l’acte de comprar —i decidir si obrir la caixa— en un fenomen cultural viral.',
        es: 'Idear un drop exclusivo para Milfshakes que supere el producto físico convencional y convierta el acto de comprar —y decidir si abrir la caja— en un fenómeno cultural viral.',
        en: 'Design an exclusive Milfshakes drop that transcends standard merch by turning the decision to open—or preserve—the box into a viral dilemma.',
      },
      insight: {
        ca: 'El valor simbòlic del misteri i el FOMO (Fear Of Missing Out) creixen exponencialment quan una experiència és irrepetible, secreta i sense marxa enrere.',
        es: 'El valor simbólico del misterio y el FOMO (Fear Of Missing Out) crecen exponencialmente cuando una experiencia es irrepetible, secreta y sin marcha atrás.',
        en: 'Mystery and FOMO peak when an experience is strictly limited, secret, and irreversible.',
      },
      strategy: {
        ca: 'Caixa misteriosa dissenyada amb Felipe Pantone inspirada en el gat de Schrödinger: si no l’obres conserves una obra d’art intacta; si l’obres es destrueix i només revela o un nom o unes coordenades secretes. Estratègia de pistes ocultes, control de distribució i tres fases de teasers a Instagram, TikTok i YouTube.',
        es: 'Caja misteriosa diseñada con Felipe Pantone inspirada en el gato de Schrödinger: si no la abres conservas una obra de arte intacta; si la abres se destruye y solo revela un nombre o unas coordenadas secretas. Estrategia de pistas ocultas, control de distribución y tres fases de teasers en Instagram, TikTok y YouTube.',
        en: 'Felipe Pantone mystery box inspired by Schrödinger’s cat: keep it sealed as an intact artwork, or break it open to reveal either a mystery name or secret coordinates. Supported by hidden clues and 3-phase social teasers across IG, TikTok, and YouTube.',
      },
      results: {
        ca: [
          'Presentació estratègica completa de 19 diapositives (valors, mecànica, distribució i teasers).',
          'Mecànica innovadora de doble elecció irreversible (obra d’art vs. experiència secreta).',
          'Pla audiovisual en 3 fases: teaser inicial, teaser explicatiu i vídeo revelatiu.',
        ],
        es: [
          'Presentación estratégica completa de 19 diapositivas (valores, mecánica, distribución y teasers).',
          'Mecánica innovadora de doble elección irreversible (obra de arte vs. experiencia secreta).',
          'Plan audiovisual en 3 fases: teaser inicial, teaser explicativo y vídeo revelador.',
        ],
        en: [
          'Complete 19-slide marketing and communications strategy deck.',
          'Original two-path irreversible unboxing mechanic.',
          '3-phase social video teaser roadmap for Instagram, TikTok, and YouTube.',
        ],
      },
      deliverables: [
        {
          id: 'ms-1',
          title: { ca: 'Portada · Drop 020', es: 'Portada · Drop 020', en: 'Cover · Drop 020' },
          caption: { ca: 'Maig 2025 — Drop 020 Milfshakes.', es: 'Mayo 2025 — Drop 020 Milfshakes.', en: 'May 2025 — Drop 020.' },
          image: '/images/cover-milfshakes.jpeg',
        },
        {
          id: 'ms-2',
          title: { ca: 'Personatge & Identitat Drop 020', es: 'Personaje & Identidad Drop 020', en: 'Drop 020 Mascot Visual' },
          caption: { ca: 'Diapositiva 02 — Visual principal del llançament.', es: 'Diapositiva 02 — Visual principal del lanzamiento.', en: 'Slide 02 — Key mascot visual.' },
          image: '/treballs/pages/milfshakes-drop020/page-02.webp',
        },
        {
          id: 'ms-3',
          title: { ca: 'Mystery Schrödinger Box', es: 'Mystery Schrödinger Box', en: 'Mystery Schrödinger Box' },
          caption: { ca: 'Diapositiva 06 — Concepte central quàntic.', es: 'Diapositiva 06 — Concepto central cuántico.', en: 'Slide 06 — Core quantum concept.' },
          image: '/treballs/pages/milfshakes-drop020/page-06.webp',
        },
        {
          id: 'ms-4',
          title: { ca: 'Dues Opcions: Nom o Coordenades', es: 'Dos Opciones: Nombre o Coordenadas', en: 'Two Paths: Name or Coordinates' },
          caption: { ca: 'Diapositiva 10 — Mecànica sense retorn.', es: 'Diapositiva 10 — Mecánica sin retorno.', en: 'Slide 10 — Irreversible unboxing mechanic.' },
          image: '/treballs/pages/milfshakes-drop020/page-10.webp',
        },
        {
          id: 'ms-5',
          title: { ca: 'Felipe Pantone x Milfshakes', es: 'Felipe Pantone x Milfshakes', en: 'Felipe Pantone x Milfshakes' },
          caption: { ca: 'Diapositiva 11 — «Serà la curiositat qui matarà l’art?».', es: 'Diapositiva 11 — «¿Será la curiosidad quien matará el arte?».', en: 'Slide 11 — Artist collaboration.' },
          image: '/treballs/pages/milfshakes-drop020/page-11.webp',
        },
        {
          id: 'ms-6',
          title: { ca: 'Estratègia de Màrqueting & FOMO', es: 'Estrategia de Marketing & FOMO', en: 'Marketing & FOMO Strategy' },
          caption: { ca: 'Diapositiva 14 — Control de distribució i hype.', es: 'Diapositiva 14 — Control de distribución y hype.', en: 'Slide 14 — Scarcity & hype.' },
          image: '/treballs/pages/milfshakes-drop020/page-14.webp',
        },
        {
          id: 'ms-7',
          title: { ca: 'La Caixa · Chromadynamica', es: 'La Caja · Chromadynamica', en: 'The Box · Chromadynamica' },
          caption: { ca: 'Diapositiva 16 — Disseny de l’objecte col·leccionable.', es: 'Diapositiva 16 — Diseño del objeto coleccionable.', en: 'Slide 16 — Collectible box artwork.' },
          image: '/treballs/pages/milfshakes-drop020/page-16.webp',
        },
        {
          id: 'ms-8',
          title: { ca: 'Estratègia de Comunicació', es: 'Estrategia de Comunicación', en: 'Communication Strategy' },
          caption: { ca: 'Diapositiva 17 — Teasers en xarxes i filtracions controlades.', es: 'Diapositiva 17 — Teasers en redes y filtraciones controladas.', en: 'Slide 17 — Social teasers & controlled leaks.' },
          image: '/treballs/pages/milfshakes-drop020/page-17.webp',
        },
      ],
    },
    {
      id: 'extra-06-my-way',
      index: '14',
      slug: 'my-way',
      folder: 'extra',
      title: 'MyWay',
      category: {
        ca: 'Creació de marca pròpia',
        es: 'Creación de marca propia',
        en: 'Original brand creation',
      },
      subject: {
        ca: 'Treballs Extra · Branding i Moda',
        es: 'Trabajos Extra · Branding y Moda',
        en: 'Extra Works · Branding & Fashion',
      },
      year: '2026',
      clientOrBrief: {
        ca: 'Creació d’una marca pròpia de moda centrada en tops personalitzables que permeten expressar la identitat de qui els porta.',
        es: 'Creación de una marca propia de moda centrada en tops personalizables que permiten expresar la identidad de quien los lleva.',
        en: 'An original fashion brand built around customizable tops that let wearers express their individuality.',
      },
      tagline: {
        ca: 'Creació de marca pròpia',
        es: 'Creación de marca propia',
        en: 'Creation of an original brand',
      },
      coverImage: '/images/cover-my-way.jpeg',
      pdfUrl: '/treballs/files/my-way.pdf',
      accentColor: '#5a0616',
      tags: ['Branding', 'Moda', 'Identitat Visual'],
      subSections: {
        ca: ['Concepte i target', 'Identitat visual', 'Producte i materials', 'Comunicació'],
        es: ['Concepto y público', 'Identidad visual', 'Producto y materiales', 'Comunicación'],
        en: ['Concept & audience', 'Visual identity', 'Product & materials', 'Communication'],
      },
      challenge: {
        ca: 'Crear una marca de moda reconeixible i propera per a noies de 16 a 25 anys, amb un producte adaptable a diferents estils i personalitats.',
        es: 'Crear una marca de moda reconocible y cercana para chicas de 16 a 25 años, con un producto adaptable a distintos estilos y personalidades.',
        en: 'Create a distinctive, approachable fashion brand for women aged 16–25, with a product adaptable to different styles and personalities.',
      },
      insight: {
        ca: 'La roba és una forma quotidiana d’expressió personal; poder escollir els detalls converteix cada peça en una declaració pròpia.',
        es: 'La ropa es una forma cotidiana de expresión personal; poder elegir los detalles convierte cada prenda en una declaración propia.',
        en: 'Clothing is an everyday form of self-expression; choosing the details makes each piece feel personal.',
      },
      strategy: {
        ca: 'My Way proposa tops personalitzables amb diferents models, colors i aplicacions de pedreria. La identitat es desplega també en materials, packaging, procés de producció, preus i comunicació digital.',
        es: 'My Way propone tops personalizables con distintos modelos, colores y aplicaciones de pedrería. La identidad también se desarrolla en materiales, packaging, proceso de producción, precios y comunicación digital.',
        en: 'My Way offers customizable tops in different styles and colors with rhinestone details, supported by a considered approach to materials, packaging, production, pricing, and digital communication.',
      },
      results: {
        ca: [
          'Proposta de marca pròpia amb identitat visual, producte i packaging.',
          'Oferta de tops personalitzables pensada per a l’expressió individual.',
          'Presentació de target, producció, preus i pla de comunicació.',
        ],
        es: [
          'Propuesta de marca propia con identidad visual, producto y packaging.',
          'Oferta de tops personalizables pensada para la expresión individual.',
          'Presentación de público, producción, precios y plan de comunicación.',
        ],
        en: [
          'Original brand proposal spanning visual identity, product, and packaging.',
          'Customizable tops designed for individual expression.',
          'Audience, production, pricing, and communication plan presented.',
        ],
      },
      deliverables: [
        {
          id: 'my-way-1',
          title: { ca: 'Identitat visual MyWay', es: 'Identidad visual MyWay', en: 'MyWay visual identity' },
          caption: { ca: 'Logotip i lema «Confess at your own way».', es: 'Logotipo y lema «Confess at your own way».', en: 'Logo and “Confess at your own way” tagline.' },
          image: '/images/cover-my-way.jpeg',
        },
      ],
    },
  ],
  timeline: [
    {
      id: 'edu-1',
      type: 'education',
      role: {
        ca: '3r any de Publicitat, Relacions Públiques i Màrqueting',
        es: '3.er año de Publicidad, Relaciones Públicas y Marketing',
        en: '3rd Year: Advertising, Public Relations & Marketing',
      },
      organization: 'Universitat Ramon Llull — Blanquerna',
      period: 'Actualment',
      location: 'Barcelona',
      summary: {
        ca: 'Formació universitària en estratègia publicitària, direcció d’art, branding, disseny gràfic i relacions públiques.',
        es: 'Formación universitaria en estrategia publicitaria, dirección de arte, branding, diseño gráfico y relaciones públicas.',
        en: 'University degree in advertising strategy, art direction, branding, graphic design, and public relations.',
      },
    },
    {
      id: 'exp-1',
      type: 'experience',
      role: {
        ca: 'Col·laboració amb Ràdio Falset',
        es: 'Colaboración con Ràdio Falset',
        en: 'Media Contributor · Ràdio Falset',
      },
      organization: 'Ràdio Falset',
      period: 'Desembre 2025',
      location: 'Falset',
      summary: {
        ca: 'Cobertura d’esdeveniments i participació en tasques de redacció, edició bàsica d’àudio i locució en directe.',
        es: 'Cobertura de eventos y participación en tareas de redacción, edición básica de audio y locución en directo.',
        en: 'Event coverage, copywriting, basic audio editing, and live on-air broadcasting.',
      },
    },
    {
      id: 'exp-2',
      type: 'experience',
      role: {
        ca: 'Atenció al Client i Gestió · Gelateria de Falset',
        es: 'Atención al Cliente y Gestión · Gelateria de Falset',
        en: 'Customer Service · Gelateria de Falset',
      },
      organization: 'Gelateria de Falset',
      period: 'Juliol 2024 — Juliol 2025',
      location: 'Falset',
      summary: {
        ca: 'Atenció directa amb el client, servei de gelats, batuts i altres productes, gestió de caixa i cobrament, i neteja i manteniment de l’espai de treball.',
        es: 'Atención directa al cliente, servicio de helados, batidos y otros productos, gestión de caja y cobro, y mantenimiento del espacio de trabajo.',
        en: 'Direct customer service, product preparation, cash handling, and maintaining workspace standards.',
      },
    },
    {
      id: 'exp-3',
      type: 'experience',
      role: {
        ca: 'Entrenadora de patinatge artístic extraescolar',
        es: 'Entrenadora de patinaje artístico extraescolar',
        en: 'Extracurricular Figure Skating Coach',
      },
      organization: 'Escola Antoni Vilanova (AMPA)',
      period: 'Curs 2023 / 2024',
      location: 'Falset',
      summary: {
        ca: 'Planificació i preparació de sessions de patinatge, ensenyament de tècniques bàsiques i figures, i supervisió i orientació de nens i nenes entre 7 i 12 anys.',
        es: 'Planificación y preparación de sesiones de patinaje, enseñanza de técnicas básicas y figuras, y supervisión de niños y niñas de 7 a 12 años.',
        en: 'Session planning, teaching foundational figure skating techniques, and mentoring children aged 7–12.',
      },
    },
    {
      id: 'edu-2',
      type: 'education',
      role: {
        ca: 'Batxillerat Social i ESO',
        es: 'Bachillerato Social y ESO',
        en: 'Social Sciences Baccalaureate & Secondary School',
      },
      organization: 'Institut Priorat',
      period: '2018 — 2024',
      location: 'Falset',
      summary: {
        ca: 'Batxillerat Social (2022–2024) i Estudis de Secundària Obligatòria (2018–2022).',
        es: 'Bachillerato Social (2022–2024) y Estudios de Secundaria Obligatoria (2018–2022).',
        en: 'Social Sciences Baccalaureate (2022–2024) and Compulsory Secondary Education (2018–2022).',
      },
    },
  ],
  languages: [
    {
      language: { ca: 'Català', es: 'Catalán', en: 'Catalan' },
      level: { ca: 'Natiu', es: 'Nativo', en: 'Native' },
      note: {
        ca: 'Domini nadiu oral i escrit en comunicació i creativitat.',
        es: 'Dominio nativo oral y escrito en comunicación y creatividad.',
        en: 'Native fluency across spoken and written communication.',
      },
    },
    {
      language: { ca: 'Castellà', es: 'Castellano', en: 'Spanish' },
      level: { ca: 'Natiu', es: 'Nativo', en: 'Native' },
      note: {
        ca: 'Redacció de campanyes, briefs i presentacions.',
        es: 'Redacción de campañas, briefs y presentaciones.',
        en: 'Native fluency for campaigns, briefs, and pitching.',
      },
    },
    {
      language: { ca: 'Anglès', es: 'Inglés', en: 'English' },
      level: { ca: 'B2', es: 'B2', en: 'B2 (Upper-Intermediate)' },
      note: {
        ca: 'Adaptació de peces publicitàries i briefs internacionals.',
        es: 'Adaptación de piezas publicitarias y briefs internacionales.',
        en: 'Campaign adaptation and international project briefs.',
      },
    },
  ],
  tools: {
    id: 'tools',
    title: {
      ca: 'Eines Digitals i Creatives',
      es: 'Herramientas Digitales y Creativas',
      en: 'Digital & Creative Stack',
    },
    items: [
      {
        name: 'Adobe Illustrator & Photoshop',
        detail: {
          ca: 'Logotips, il·lustració vectorial, fotomuntatges i cartelleria',
          es: 'Logotipos, ilustración vectorial, fotomontajes y cartelería',
          en: 'Logos, vector portrait art, photomontage & posters',
        },
      },
      {
        name: 'Adobe InDesign & Maquetació',
        detail: {
          ca: 'Manuals de marca, revistes editorials i dossiers de campanya',
          es: 'Manuales de marca, revistas editoriales y dosieres de campaña',
          en: 'Brand manuals, editorial magazines & campaign decks',
        },
      },
      {
        name: 'Edició d’Àudio & Locució',
        detail: {
          ca: 'Experiència pràctica en cobertura, redacció i edició a Ràdio Falset',
          es: 'Experiencia práctica en cobertura, redacción y edición en Ràdio Falset',
          en: 'Hands-on coverage, scripting & audio editing at Ràdio Falset',
        },
      },
      {
        name: 'Canva, Figma & Motion bàsic',
        detail: {
          ca: 'Presentacions estratègiques, mockups socials i animacions en bucle',
          es: 'Presentaciones estratégicas, mockups sociales y animaciones en bucle',
          en: 'Strategy decks, social mockups & loop animations',
        },
      },
    ],
  },
  competencies: {
    id: 'competencies',
    title: {
      ca: 'Competències i Valors Personals',
      es: 'Competencias y Valores Personales',
      en: 'Personal & Strategic Strengths',
    },
    items: [
      {
        name: 'Responsabilitat i Puntualitat',
        detail: {
          ca: 'Compromís constant amb els terminis i la qualitat de cada entrega',
          es: 'Compromiso constante con los plazos y la calidad de cada entrega',
          en: 'Consistent reliability with deadlines and deliverable craft',
        },
      },
      {
        name: 'Treball en Equip i Lideratge',
        detail: {
          ca: 'Facilitat de col·laboració demostrada en projectes universitaris i docència',
          es: 'Facilidad de colaboración demostrada en proyectos universitarios y docencia',
          en: 'Proven collaboration across university teams and coaching',
        },
      },
      {
        name: 'Pensament Creatiu & Estratègia',
        detail: {
          ca: 'Des del brief i l’insight fins al copy i la direcció visual',
          es: 'Desde el brief y el insight hasta el copy y la dirección visual',
          en: 'From brief and insight through copywriting and art direction',
        },
      },
      {
        name: 'Atenció al Client & Comunicació',
        detail: {
          ca: 'Tracte proper, gestió àgil i adaptabilitat davant nous reptes',
          es: 'Trato cercano, gestión ágil y adaptabilidad ante nuevos retos',
          en: 'Approachable communication, adaptability & problem-solving',
        },
      },
    ],
  },
};
