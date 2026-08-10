/**
 * Projects shown in the Projects section. Each object renders as one
 * project card — add a new project by adding an object here; no
 * component code needs to change.
 *
 * Every field is sourced directly from the resume. `githubUrl` and
 * `liveUrl` are placeholders (`null`) until real links are provided —
 * the component renders a clearly-marked "coming soon" state rather
 * than a fabricated link. Do not fill these with invented URLs.
 */
export const projects = [
  {
    id: 'crm-software',
    title: 'CRM Software Management System',
    category: 'Java Full Stack',
    description: 'Developed CRM modules using Java Spring Boot, React.js, and PostgreSQL.',
    features: [
      'Customer management',
      'Employee management',
      'Payment management',
      'Responsive dashboards',
      'REST API integration',
      'Database operations',
    ],
    technologies: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'REST APIs'],
    image: null,
    githubUrl: null, // TODO: add real GitHub repo URL
    liveUrl: null, // TODO: add real live demo URL, if any
    featured: true,
  },
  {
    id: 'ai-flood-detection',
    title: 'AI-Based Flood Detection and Safe Route Prediction System',
    category: 'AI / Machine Learning',
    description:
      'Developed an AI-based web application to predict flood-prone areas and recommend safer travel routes.',
    features: [
      'Flood-prone area prediction',
      'Flood risk prediction using the Random Forest algorithm',
      'Uses rainfall, elevation, and historical flood data',
      'OpenStreetMap integration',
      'Leaflet.js map visualization',
      "Route generation using Dijkstra's Algorithm",
      'Avoids high-risk flood zones when routing',
    ],
    technologies: [
      'Python',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'Random Forest',
      'OpenStreetMap',
      'Leaflet.js',
      "Dijkstra's Algorithm",
    ],
    image: null,
    githubUrl: null, // TODO: add real GitHub repo URL
    liveUrl: null, // TODO: add real live demo URL, if any
    featured: false,
  },
]
