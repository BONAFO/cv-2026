const CV_DATA = {
  nombre: "--------------------------------------",
  profesion: "DESARROLLADOR WEB FULL STACK",

  ubicacion: "Ushuaia, Argentina",
  email: "-------------@email.com",
  telefono: "",

  portfolio: "https://www.miportafolio.com",
  github: "https://github.com/usuario",
  linkedin: "https://www.linkedin.com/in/usuario",

  perfilProfesional:
    "Desarrollador Web Full Stack orientado al diseño, desarrollo e implementación de aplicaciones web. Cuento con aproximadamente cinco años de experiencia práctica con JavaScript y dos años de experiencia con Python, además de formación universitaria en Java. Trabajo con tecnologías como React, Next.js y Tailwind CSS, enfocándome en el desarrollo frontend, la construcción de interfaces de usuario responsive, la organización de componentes reutilizables y la resolución de problemas técnicos. También cuento con experiencia práctica en Inteligencia Artificial Generativa (IA), utilizando herramientas de IA para la generación de contenido visual y explorando nuevas aplicaciones de estas tecnologías. Me caracterizo por la capacidad de análisis, el pensamiento lógico, la adaptabilidad, el aprendizaje continuo y la búsqueda de soluciones tecnológicas eficientes.",
  competencias: {
    tecnologiaWeb: {
      frontend: [
        "React",
        "Next",
        "Vue",
        "Bootstrap",
        "Less,",
        "Tailwind",
        "Material UI",
      ],

      backend: ["NodeJS", "ExpressJS", "Django ", "Django REST Framework"],

      lenguajes: ["JavaScript (ES6+)", "Python", "HTML5", "CSS3"],

      autenticacion: ["JWT Authentication", "Bcrypt"],

      databases: [
        "PostgreSQL",
        "MySQL",
        "Microsoft SQL Server",
        "MongoDB",
        "Redis",
      ],

      orm: ["Prisma", "Serializer.js"],

      plataformasDatos: ["Firebase", "Neon", "MongoDB Atlas"],

      devops: [
        "Docker",
        "Docker Compose",
        "Linux",
        "AWS",
        "Vercel",
        "GitHub Pages",
        "Git",
        "GitHub",
        "GitLab",
      ],

      testing: ["Postman", "Thunder Client"],

      herramientas: [
        "MongoDB Compass",
        "MongoDB AtlasCompass",
        "Trello",
        "Slack",
      ],
    },

    desarrolloMultiplataforma: {
      aplicacionesEscritorio: ["ElectronJS", "NW.js"],
    },

    inteligenciaArtificial: {
      iaGenerativa: ["ComfyUI", "Krita AI Diffusion"],

      iaApis: ["Hugging Face"],

      asistentesIA: ["GitHub Copilot", "ChatGPT"],
    },
  },

  experienciaProfesional: [
    {
      puesto:
        "Desarrollador Full Stack — Secretaría de Informática y Telecomunicaciones (SIT)",
      explicacion: `Desarrollo e implementación de aplicaciones web destinadas a distintas áreas de la administración pública provincial, utilizando Python, Django, Vue.js y React.
Área de Haberes: Desarrollo de una herramienta para consultar y procesar información de agentes provinciales mediante la integración con procedimientos existentes en Microsoft SQL Server. Implementación de generación automatizada de hojas de servicio en formato Excel (.xls), organizando la información en hojas independientes según las categorías laborales de cada agente, contemplando casos de múltiples categorías. Incorporación de descarga de documentos y almacenamiento de copias de respaldo en el servidor.
Área de Transportes: Implementación de autenticación mediante JWT (JSON Web Tokens), persistencia de tokens en base de datos y gestión de roles y permisos de acceso. Implementación de mecanismos de borrado lógico (Soft Delete) para preservar los registros. Desarrollo de un cliente independiente en React para probar la autenticación y la interoperabilidad con aplicaciones externas al entorno Django.
Gestión de certificados: Desarrollo del backend utilizando Django, incluyendo la implementación de APIs y endpoints para la comunicación con un frontend independiente desarrollado en React. Trabajo colaborativo con una desarrolladora responsable de la interfaz de usuario, manteniendo la separación e integración entre ambas partes. Proyecto que permanecía en etapa de desarrollo al finalizar mi participación.`,

      duracion: "2023 - 2024",
    },
    {
      puesto: "Desarrollador Web y Responsable de Sistemas",
      explicacion:
        "Responsable integral del área informática de GMG Electronics, empresa dedicada al comercio electrónico cuya plataforma se encontraba alojada en DonWeb. Encargado único de la gestión y atención de las necesidades tecnológicas de la empresa, con autonomía en la resolución de cuestiones relacionadas con el área informática.",
      duracion: "2022 - 2023",
    },
  ],
  educacion: [
    {
      titulo: "Técnico Electromecánico",
      institucion: "Colegio Técnico Provincial Olga B. de Arko",
      estado: "Finalizado",
      fecha: "2013",
      descripcion: "",
    },

    {
      titulo: "Analista de Sistemas",
      institucion: "Universidad Empresarial Siglo 21",
      estado: "Finalizado",
      fecha: "2019",
      descripcion: "",
    },

    {
      titulo: "Desarrollador Backend",
      institucion: "Acámica (Beca Globant)",
      estado: "Finalizado",
      fecha: "2022",
      descripcion:
        "Formación especializada en desarrollo backend mediante una beca otorgada por Globant. Proyecto final desarrollado utilizando Node.js, Express, MongoDB y AWS.",
    },

    {
      titulo: "Desarrollador Frontend (React.js)",
      institucion: "Coderhouse",
      estado: "Finalizado",
      fecha: "2025",
      descripcion:
        "Formación en desarrollo frontend con React.js. Proyecto final desarrollado utilizando React.js y Firebase.",
    },

    {
      titulo: "Desarrollador Full Stack Python (Django)",
      institucion: "Coderhouse",
      estado: "Finalizado",
      fecha: "2026",
      descripcion:
        "Formación en desarrollo Full Stack utilizando Python y Django.",
    },

    {
      titulo: "Inglés — Nivel 7 (B1, MCER)",
      institucion: "UBA – Escuela de Idiomas",
      estado: "Finalizado",
      fecha: "2026",
      descripcion:
        "Formación en inglés con enfoque comunicativo, desarrollando habilidades de comprensión y producción oral y escrita.",
    },
  ],
};

const COMPETENCY_GROUP_LABELS = {
  tecnologiaWeb: "Tecnología Web",
  desarrolloMultiplataforma: "Desarrollo Multiplataforma",
  inteligenciaArtificial: "Inteligencia Artificial",
};

const COMPETENCY_LABELS = {
  frontend: "Frontend",
  backend: "Backend",
  autenticacion: "Autenticación y Seguridad",
  lenguajes: "Lenguajes y Tecnologías Web",
  herramientas: "Herramientas y Colaboración",
  databases: "Bases de Datos",
  crossp: "Aplicaciones de Escritorio y Multiplataforma",
  devops: "Infraestructura y DevOps",
  orm: "ORM",
  plataformasDatos: "Plataformas y Servicios de Datos",
  testing: "Testing",
  iaGenerativa: "IA · Creación de Imágenes",
  iaApis: "IA · Integración de APIs",
  asistentesIA: "IA - Coding",
};

export { CV_DATA, COMPETENCY_LABELS, COMPETENCY_GROUP_LABELS };
