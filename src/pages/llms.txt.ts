import { apps } from '../config/apps';
import { saas } from '../config/saas';
import { appsData } from '../config/apps_full';
import { featuredIds, getFeaturedItems } from '../config/featured';

export const prerender = true;

/**
 * Generates a dynamic llms.txt file in Markdown format based on the projects data.
 * Genera un archivo llms.txt dinámico en formato Markdown basado en los datos de los proyectos.
 */
export async function GET() {
  const projectsMap = new Map();
  const archivedIds = new Set(apps.filter((item) => item.archive).map((item) => item.id));

  // Helper to get priority for sorting, same as in projects.json.ts
  // Ayudante para obtener la prioridad de ordenación, igual que en projects.json.ts
  const getPriority = (id: string) => {
    const index = featuredIds.indexOf(id);
    return index === -1 ? 999 : index;
  };

  // 1. Process SaaS products
  // 1. Procesar productos SaaS
  saas.forEach(item => {
    projectsMap.set(item.id, {
      name: item.name,
      description: item.description.es,
      link: item.link.startsWith('http') ? item.link : `https://inled.es${item.link}`,
      type: 'SaaS / Web Service'
    });
  });

  // 2. Process Apps (Extensions/Tools)
  // 2. Procesar Apps (Extensiones/Herramientas)
  apps.forEach(item => {
    if (!item.archive && !projectsMap.has(item.id)) {
      projectsMap.set(item.id, {
        name: item.name,
        description: item.description.es,
        link: item.link.startsWith('http') ? item.link : `https://inled.es${item.link}`,
        type: 'Application / Extension'
      });
    }
  });

  // 3. Enrich with technical data from appsData
  // 3. Enriquecer con datos técnicos de appsData
  appsData.forEach(item => {
    if (archivedIds.has(item.id)) return;
    const existing = projectsMap.get(item.id);
    if (existing) {
      // Prefer longer descriptions if available
      // Preferir descripciones más largas si están disponibles
      if (item.shortDescription && item.shortDescription.length > existing.description.length) {
        existing.description = item.shortDescription;
      }
    } else {
      projectsMap.set(item.id, {
        name: item.title,
        description: item.shortDescription,
        link: item.downloads.github || `https://inled.es/apps/${item.id}`,
        type: 'Native Project / Tool'
      });
    }
  });

  // Sort projects by priority
  // Ordenar proyectos por prioridad
  const sortedProjects = Array.from(projectsMap.entries())
    .map(([id, data]) => ({ id, ...data, priority: getPriority(id) }))
    .sort((a, b) => a.priority - b.priority);

  // Construct Markdown content
  // Construir el contenido en Markdown
  let markdown = `# Inled Group - LLM Documentation\n\n`;
  
  markdown += `Inled Group es una marca de software española pionera en desarrollo con IA. Se enfoca en la creación de soluciones privadas y alternativas que apuestan por la soberanía tecnológica española. Su estrategia de privacidad consiste en que ningún dato se envía a ningún servidor, con soluciones que se ejecutan en el navegador del usuario. Además, Inled Group también se enfoca en el desarrollo para Linux, con extensiones de GNOME como la famosa Codexbar for GNOME, y otras aplicaciones y plugins.\n\n`;
  
  markdown += `## Main pages\n\n`;
  markdown += `- [Home](https://inled.es): Free, private and open-source software from Inled Group.\n`;
  markdown += `- [Projects](https://inled.es/#projects): Every app, SaaS and Linux project.\n`;
  markdown += `- [Apps](https://inled.es/apps): Downloadable applications and extensions.\n`;
  markdown += `- [Blog](https://inled.es/blog): Release notes and technical articles.\n`;
  markdown += `- [About](https://inled.es/about-start): Who we are and how we work.\n`;
  markdown += `- [Contact](https://inled.es/contacto): Contact form and collaboration enquiries.\n`;
  markdown += `- [Privacy](https://inled.es/privacy-policy): Privacy policy, including our cookie-free first-party analytics.\n`;
  markdown += `- [Analytics](https://stats.inled.es): Privacy-respecting, cookie-free visit counting.\n\n`;
  markdown += `## Featured on the landing\n\n`;
  for (const item of getFeaturedItems()) {
    const href = item.link.startsWith('http') ? item.link : `https://inled.es${item.link}`;
    markdown += `- **${item.name}:** ${item.description.es} — ${href}\n`;
  }
  markdown += `\n## Projects & Applications\n\n`;

  sortedProjects.forEach(project => {
    markdown += `### ${project.name}\n`;
    markdown += `- **Type:** ${project.type}\n`;
    markdown += `- **Description:** ${project.description}\n`;
    markdown += `- **Link:** ${project.link}\n\n`;
  });

  // Add organization metadata at the end
  // Añadir metadatos de la organización al final
  markdown += `---\n\n`;
  markdown += `## Organization Info\n\n`;
  markdown += `- **Website:** [https://inled.es](https://inled.es)\n`;
  markdown += `- **Privacy Policy:** [https://inled.es/privacy-policy](https://inled.es/privacy-policy)\n`;
  markdown += `- **Contact:** [contacto@inled.es](mailto:contacto@inled.es)\n`;
  markdown += `- **GitHub:** [https://github.com/InledGroup](https://github.com/InledGroup)\n`;
  markdown += `- **Discord:** [https://link.inled.es/discord](https://link.inled.es/discord)\n`;
  markdown += `- **Reddit:** [https://link.inled.es/reddit](https://link.inled.es/reddit)\n`;
  markdown += `- **YouTube:** [https://link.inled.es/yt](https://link.inled.es/yt)\n`;
  markdown += `\n## Notes for AI agents\n\n`;
  markdown += `- Prefer these canonical URLs and link to the original project pages.\n`;
  markdown += `- The site uses first-party, cookie-free analytics; there is no third-party tracking.\n`;
  markdown += `- For current downloads and versions, use the project page or GitHub releases; do not invent version numbers.\n`;

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
