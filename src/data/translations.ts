import { Language } from '../types/portfolio';

export interface UITranslations {
  nav: {
    home: string;
    projects: string;
    about: string;
    cv: string;
    skills: string;
    contact: string;
    menu: string;
    close: string;
    writeMe: string;
    editMode: string;
  };
  hero: {
    scrollCue: string;
    exploreProjects: string;
    aboutMe: string;
    arcHint: string;
    openFolder: string;
    activeFolder: string;
    previous: string;
    next: string;
  };
  projects: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    folderAll: string;
    folderClasse: string;
    folderExtra: string;
    viewCvShortcut: string;
    viewAllCards: string;
    viewIndex: string;
    projectCounter: string;
    bundledBadge: string;
    bundledAllTab: string;
    openOriginalPdf: string;
    tocChallenge: string;
    tocInsight: string;
    tocStrategy: string;
    tocDeliverables: string;
    tocResults: string;
    challengeLabel: string;
    insightLabel: string;
    strategyLabel: string;
    deliverablesLabel: string;
    resultsLabel: string;
    enlargeImage: string;
    nextProject: string;
    backToProjects: string;
    allProjects: string;
    addProjectCta: string;
  };
  about: {
    sectionLabel: string;
    pillarsTitle: string;
    pillars: {
      title: string;
      desc: string;
    }[];
    portraitPlaceholderHint: string;
  };
  cv: {
    sectionLabel: string;
    sectionTitle: string;
    filterAll: string;
    filterExperience: string;
    filterEducation: string;
    previewModalBtn: string;
    printPdfBtn: string;
    downloadPdfBtn: string;
    viewOriginalCvBtn: string;
    modalTitle: string;
    availabilityLabel: string;
  };
  skills: {
    sectionLabel: string;
    sectionTitle: string;
    languagesLabel: string;
  };
  contact: {
    sectionLabel: string;
    sectionTitle: string;
    subtitle: string;
    copyEmail: string;
    copied: string;
    directChannels: string;
    availabilityTitle: string;
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    sendButton: string;
    sentTitle: string;
    sentDesc: string;
    sendAnother: string;
    copyright: string;
  };
  editor: {
    title: string;
    subtitle: string;
    tabProfile: string;
    tabAddProject: string;
    tabExport: string;
    saveNotice: string;
    projectTitle: string;
    projectCategory: string;
    projectSubject: string;
    projectYear: string;
    projectFolder: string;
    projectTagline: string;
    projectChallenge: string;
    projectStrategy: string;
    projectCoverUrl: string;
    uploadCover: string;
    addProjectBtn: string;
    resetDemoBtn: string;
    exportJsonBtn: string;
    deleteProject: string;
  };
}

export const UI_COPY: Record<Language, UITranslations> = {
  ca: {
    nav: {
      home: 'Inici',
      projects: 'Treballs',
      about: 'Sobre mi',
      cv: 'CV',
      skills: 'Habilitats',
      contact: 'Contacte',
      menu: 'Menú',
      close: 'Tancar',
      writeMe: 'Escriu-me',
      editMode: 'Editar portafoli',
    },
    hero: {
      scrollCue: 'Explora el portafoli',
      exploreProjects: 'Veure treballs',
      aboutMe: 'Sobre mi',
      arcHint: 'Gira el disc i clica una carpeta per obrir-la',
      openFolder: 'Obrir carpeta',
      activeFolder: 'Carpeta seleccionada',
      previous: 'Anterior',
      next: 'Següent',
    },
    projects: {
      sectionLabel: '01 — Arxiu de Treballs',
      sectionTitle: 'Portafoli de Projectes',
      sectionSubtitle:
        'Treballs reals classificats entre projectes de classe a Blanquerna (URL) i col·laboracions o encàrrecs extra.',
      folderAll: 'Tots els treballs',
      folderClasse: 'Treballs de Classe',
      folderExtra: 'Treballs Extra',
      viewCvShortcut: 'Currículum Vitae',
      viewAllCards: 'Vista Visual',
      viewIndex: 'Vista Índex',
      projectCounter: 'Treball',
      bundledBadge: '4 Projectes Integrats',
      bundledAllTab: 'Els 4 apartats',
      openOriginalPdf: 'Obrir PDF complet',
      tocChallenge: '01. El repte',
      tocInsight: '02. Insight i públic',
      tocStrategy: '03. Estratègia i concepte',
      tocDeliverables: '04. Peces i pàgines reals',
      tocResults: '05. Resultats i aprenentatges',
      challengeLabel: 'El repte & Brief',
      insightLabel: 'Insight & Posicionament',
      strategyLabel: 'Estratègia & Concepte Creatiu',
      deliverablesLabel: 'Galeria Real del Projecte',
      resultsLabel: 'Impacte & Aprenentatges',
      enlargeImage: 'Ampliar peça',
      nextProject: 'Següent treball',
      backToProjects: 'Tornar als treballs',
      allProjects: 'Tots',
      addProjectCta: '+ Afegir nou treball',
    },
    about: {
      sectionLabel: '02 — Perfil i Visió',
      pillarsTitle: 'Com treballo',
      pillars: [
        {
          title: 'Estratègia amb propòsit',
          desc: 'Cada peça visual neix d’un insight real i d’un objectiu mesurable de marca.',
        },
        {
          title: 'Direcció d’Art i Sensibilitat',
          desc: 'Cura pel detall tipogràfic, ritme visual i estètica editorial contemporània.',
        },
        {
          title: 'Storytelling & Connexió',
          desc: 'Relats autèntics pensats per emocionar i generar conversa en entorns digitals i físics.',
        },
        {
          title: 'Visió 360° Blanquerna',
          desc: 'Integració natural entre publicitat, relacions públiques, esdeveniments i màrqueting.',
        },
      ],
      portraitPlaceholderHint: 'Espai preparat per a la fotografia de la Carla',
    },
    cv: {
      sectionLabel: '03 — Currículum Vitae',
      sectionTitle: 'Trajectòria Acadèmica i Laboral',
      filterAll: 'Tot',
      filterExperience: 'Experiència',
      filterEducation: 'Formació',
      previewModalBtn: 'Veure CV Original',
      printPdfBtn: 'Imprimir / Guardar PDF',
      downloadPdfBtn: 'Descarregar CV (PDF)',
      viewOriginalCvBtn: 'Document CV Original',
      modalTitle: 'Currículum Vitae — Carla Gascó Brull',
      availabilityLabel: 'Perfil i Dades del CV',
    },
    skills: {
      sectionLabel: '04 — Capacitats',
      sectionTitle: 'Eines, Idiomes i Competències',
      languagesLabel: 'Idiomes',
    },
    contact: {
      sectionLabel: '05 — Contacte',
      sectionTitle: 'Parlem d’un projecte o oportunitat?',
      subtitle:
        'Oberta a nous reptes en agències creatives, departaments de màrqueting, comunicació o producció d’esdeveniments entre Barcelona i el Priorat.',
      copyEmail: 'Copiar correu',
      copied: 'Correu copiat!',
      directChannels: 'Canals directes',
      availabilityTitle: 'Perfil acadèmic i disponibilitat',
      formTitle: 'Envia un missatge directe',
      namePlaceholder: 'El teu nom o empresa',
      emailPlaceholder: 'correu@exemple.com',
      subjectPlaceholder: 'Assumpte (ex. Pràctiques de Màrqueting / Projecte)',
      messagePlaceholder: 'Explica’m breument en què podem col·laborar...',
      sendButton: 'Enviar missatge',
      sentTitle: 'Missatge preparat!',
      sentDesc: 'S’ha obert el teu client de correu o registrat la consulta de demostració.',
      sendAnother: 'Enviar un altre missatge',
      copyright: 'Portafoli acadèmic i professional de Carla Gascó Brull · Blanquerna (URL).',
    },
    editor: {
      title: 'Gestor Ràpid del Portafoli',
      subtitle:
        'Personalitza els textos, puja imatges des del teu ordinador o afegeix nous projectes en directe (es desa al navegador i es pot exportar).',
      tabProfile: 'Perfil & CV',
      tabAddProject: 'Afegir Treball',
      tabExport: 'Exportar / Dades',
      saveNotice: 'Els canvis es desen automàticament al teu navegador.',
      projectTitle: 'Títol del treball',
      projectCategory: 'Categoria (ex. Branding · Direcció d’Art)',
      projectSubject: 'Assignatura / Context (ex. Direcció d’Art · Blanquerna)',
      projectYear: 'Any',
      projectFolder: 'Carpeta',
      projectTagline: 'Frase resum / Claim',
      projectChallenge: 'El repte / Brief',
      projectStrategy: 'Estratègia i concepte creatiu',
      projectCoverUrl: 'URL de la imatge de portada (o puja un arxiu)',
      uploadCover: 'Pujar imatge',
      addProjectBtn: 'Afegir al portafoli',
      resetDemoBtn: 'Restaurar plantilla original',
      exportJsonBtn: 'Descarregar portfolio.json',
      deleteProject: 'Eliminar',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Trabajos',
      about: 'Sobre mí',
      cv: 'CV',
      skills: 'Habilidades',
      contact: 'Contacto',
      menu: 'Menú',
      close: 'Cerrar',
      writeMe: 'Escríbeme',
      editMode: 'Editar portfolio',
    },
    hero: {
      scrollCue: 'Explora el portfolio',
      exploreProjects: 'Ver trabajos',
      aboutMe: 'Sobre mí',
      arcHint: 'Gira el disco y haz clic en una carpeta para abrirla',
      openFolder: 'Abrir carpeta',
      activeFolder: 'Carpeta seleccionada',
      previous: 'Anterior',
      next: 'Siguiente',
    },
    projects: {
      sectionLabel: '01 — Archivo de Trabajos',
      sectionTitle: 'Portfolio de Proyectos',
      sectionSubtitle:
        'Trabajos reales clasificados entre proyectos de clase en Blanquerna (URL) y colaboraciones o encargos extra.',
      folderAll: 'Todos los trabajos',
      folderClasse: 'Trabajos de Clase',
      folderExtra: 'Trabajos Extra',
      viewCvShortcut: 'Currículum Vitae',
      viewAllCards: 'Vista Visual',
      viewIndex: 'Vista Índice',
      projectCounter: 'Trabajo',
      bundledBadge: '4 Proyectos Integrados',
      bundledAllTab: 'Los 4 apartados',
      openOriginalPdf: 'Abrir PDF completo',
      tocChallenge: '01. El reto',
      tocInsight: '02. Insight y público',
      tocStrategy: '03. Estrategia y concepto',
      tocDeliverables: '04. Piezas y páginas reales',
      tocResults: '05. Resultados y aprendizajes',
      challengeLabel: 'El reto & Brief',
      insightLabel: 'Insight & Posicionamiento',
      strategyLabel: 'Estrategia & Concepto Creativo',
      deliverablesLabel: 'Galería Real del Proyecto',
      resultsLabel: 'Impacto & Aprendizajes',
      enlargeImage: 'Ampliar pieza',
      nextProject: 'Siguiente trabajo',
      backToProjects: 'Volver a trabajos',
      allProjects: 'Todos',
      addProjectCta: '+ Añadir nuevo trabajo',
    },
    about: {
      sectionLabel: '02 — Perfil y Visión',
      pillarsTitle: 'Cómo trabajo',
      pillars: [
        {
          title: 'Estrategia con propósito',
          desc: 'Cada pieza visual nace de un insight real y de un objetivo medible de marca.',
        },
        {
          title: 'Dirección de Arte y Sensibilidad',
          desc: 'Cuidado por el detalle tipográfico, ritmo visual y estética editorial contemporánea.',
        },
        {
          title: 'Storytelling & Conexión',
          desc: 'Relatos auténticos pensados para emocionar y generar conversación en entornos digitales y físicos.',
        },
        {
          title: 'Visión 360° Blanquerna',
          desc: 'Integración natural entre publicidad, relaciones públicas, eventos y marketing.',
        },
      ],
      portraitPlaceholderHint: 'Espacio preparado para la fotografía de Carla',
    },
    cv: {
      sectionLabel: '03 — Currículum Vitae',
      sectionTitle: 'Trayectoria Académica y Laboral',
      filterAll: 'Todo',
      filterExperience: 'Experiencia',
      filterEducation: 'Formación',
      previewModalBtn: 'Ver CV Original',
      printPdfBtn: 'Imprimir / Guardar PDF',
      downloadPdfBtn: 'Descargar CV (PDF)',
      viewOriginalCvBtn: 'Documento CV Original',
      modalTitle: 'Currículum Vitae — Carla Gascó Brull',
      availabilityLabel: 'Perfil y Datos del CV',
    },
    skills: {
      sectionLabel: '04 — Capacidades',
      sectionTitle: 'Herramientas, Idiomas y Competencias',
      languagesLabel: 'Idiomas',
    },
    contact: {
      sectionLabel: '05 — Contacto',
      sectionTitle: '¿Hablamos de un proyecto u oportunidad?',
      subtitle:
        'Abierta a nuevos retos en agencias creativas, departamentos de marketing, comunicación o producción de eventos entre Barcelona y el Priorat.',
      copyEmail: 'Copiar email',
      copied: '¡Email copiado!',
      directChannels: 'Canales directos',
      availabilityTitle: 'Perfil académico y disponibilidad',
      formTitle: 'Envía un mensaje directo',
      namePlaceholder: 'Tu nombre o empresa',
      emailPlaceholder: 'correo@ejemplo.com',
      subjectPlaceholder: 'Asunto (ej. Prácticas de Marketing / Proyecto)',
      messagePlaceholder: 'Cuéntame brevemente en qué podemos colaborar...',
      sendButton: 'Enviar mensaje',
      sentTitle: '¡Mensaje preparado!',
      sentDesc: 'Se ha abierto tu cliente de correo o registrado la consulta de demostración.',
      sendAnother: 'Enviar otro mensaje',
      copyright: 'Portfolio académico y profesional de Carla Gascó Brull · Blanquerna (URL).',
    },
    editor: {
      title: 'Gestor Rápido del Portfolio',
      subtitle:
        'Personaliza los textos, sube imágenes desde tu ordenador o añade nuevos proyectos en directo (se guarda en el navegador y se puede exportar).',
      tabProfile: 'Perfil & CV',
      tabAddProject: 'Añadir Trabajo',
      tabExport: 'Exportar / Datos',
      saveNotice: 'Los cambios se guardan automáticamente en tu navegador.',
      projectTitle: 'Título del trabajo',
      projectCategory: 'Categoría (ej. Branding · Dirección de Arte)',
      projectSubject: 'Asignatura / Contexto (ej. Dirección de Arte · Blanquerna)',
      projectYear: 'Año',
      projectFolder: 'Carpeta',
      projectTagline: 'Frase resumen / Claim',
      projectChallenge: 'El reto / Brief',
      projectStrategy: 'Estrategia y concepto creativo',
      projectCoverUrl: 'URL de la imagen de portada (o sube un archivo)',
      uploadCover: 'Subir imagen',
      addProjectBtn: 'Añadir al portfolio',
      resetDemoBtn: 'Restaurar plantilla original',
      exportJsonBtn: 'Descargar portfolio.json',
      deleteProject: 'Eliminar',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Works',
      about: 'About',
      cv: 'CV',
      skills: 'Skills',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      writeMe: 'Get in touch',
      editMode: 'Edit portfolio',
    },
    hero: {
      scrollCue: 'Explore portfolio',
      exploreProjects: 'View works',
      aboutMe: 'About me',
      arcHint: 'Spin the disc and click any folder to open it',
      openFolder: 'Open folder',
      activeFolder: 'Selected folder',
      previous: 'Previous',
      next: 'Next',
    },
    projects: {
      sectionLabel: '01 — Works Archive',
      sectionTitle: 'Project Portfolio',
      sectionSubtitle:
        'Real academic projects created at Blanquerna (URL) alongside extracurricular brand and editorial works.',
      folderAll: 'All works',
      folderClasse: 'Class Works',
      folderExtra: 'Extra Works',
      viewCvShortcut: 'Curriculum Vitae',
      viewAllCards: 'Visual Grid',
      viewIndex: 'Index View',
      projectCounter: 'Work',
      bundledBadge: '4 Integrated Projects',
      bundledAllTab: 'All 4 chapters',
      openOriginalPdf: 'Open full PDF',
      tocChallenge: '01. The challenge',
      tocInsight: '02. Insight & audience',
      tocStrategy: '03. Strategy & concept',
      tocDeliverables: '04. Real pages & pieces',
      tocResults: '05. Impact & learnings',
      challengeLabel: 'The Challenge & Brief',
      insightLabel: 'Insight & Positioning',
      strategyLabel: 'Strategy & Creative Concept',
      deliverablesLabel: 'Project Pages & Deliverables',
      resultsLabel: 'Impact & Learnings',
      enlargeImage: 'Expand piece',
      nextProject: 'Next work',
      backToProjects: 'Back to works',
      allProjects: 'All',
      addProjectCta: '+ Add new work',
    },
    about: {
      sectionLabel: '02 — Profile & Vision',
      pillarsTitle: 'How I work',
      pillars: [
        {
          title: 'Purpose-driven strategy',
          desc: 'Every visual piece starts from a genuine human insight and a clear brand objective.',
        },
        {
          title: 'Art Direction & Craft',
          desc: 'Attention to typography, visual rhythm, and refined editorial aesthetics.',
        },
        {
          title: 'Storytelling & Connection',
          desc: 'Authentic brand narratives designed to resonate across digital and physical spaces.',
        },
        {
          title: '360° Blanquerna Perspective',
          desc: 'Seamless integration of advertising, PR, experiential events, and marketing.',
        },
      ],
      portraitPlaceholderHint: 'Frame ready for Carla’s portrait photo',
    },
    cv: {
      sectionLabel: '03 — Curriculum Vitae',
      sectionTitle: 'Academic & Work Background',
      filterAll: 'All',
      filterExperience: 'Experience',
      filterEducation: 'Education',
      previewModalBtn: 'View Original CV',
      printPdfBtn: 'Print / Save PDF',
      downloadPdfBtn: 'Download CV (PDF)',
      viewOriginalCvBtn: 'Original CV Document',
      modalTitle: 'Curriculum Vitae — Carla Gascó Brull',
      availabilityLabel: 'CV Profile & Details',
    },
    skills: {
      sectionLabel: '04 — Capabilities',
      sectionTitle: 'Tools, Languages & Competencies',
      languagesLabel: 'Languages',
    },
    contact: {
      sectionLabel: '05 — Contact',
      sectionTitle: 'Let’s talk about a project or opportunity?',
      subtitle:
        'Open to new challenges in creative agencies, marketing teams, communications, or event production across Barcelona and Priorat.',
      copyEmail: 'Copy email',
      copied: 'Email copied!',
      directChannels: 'Direct channels',
      availabilityTitle: 'Academic profile & availability',
      formTitle: 'Send a direct message',
      namePlaceholder: 'Your name or company',
      emailPlaceholder: 'email@example.com',
      subjectPlaceholder: 'Subject (e.g., Marketing Internship / Project)',
      messagePlaceholder: 'Briefly share how we could collaborate...',
      sendButton: 'Send message',
      sentTitle: 'Message ready!',
      sentDesc: 'Your mail client has been opened or the inquiry preview was recorded.',
      sendAnother: 'Send another message',
      copyright: 'Academic & creative portfolio of Carla Gascó Brull · Blanquerna (URL).',
    },
    editor: {
      title: 'Quick Portfolio Manager',
      subtitle:
        'Customize copy, upload local images, or add new projects live for your presentation (saved in browser and exportable).',
      tabProfile: 'Profile & CV',
      tabAddProject: 'Add Work',
      tabExport: 'Export / Data',
      saveNotice: 'Changes are saved automatically in your browser.',
      projectTitle: 'Work title',
      projectCategory: 'Category (e.g. Branding · Art Direction)',
      projectSubject: 'Course / Context (e.g. Art Direction · Blanquerna)',
      projectYear: 'Year',
      projectFolder: 'Folder',
      projectTagline: 'Summary line / Claim',
      projectChallenge: 'The challenge / Brief',
      projectStrategy: 'Strategy & creative concept',
      projectCoverUrl: 'Cover image URL (or upload a file)',
      uploadCover: 'Upload image',
      addProjectBtn: 'Add to portfolio',
      resetDemoBtn: 'Restore original template',
      exportJsonBtn: 'Download portfolio.json',
      deleteProject: 'Delete',
    },
  },
};
