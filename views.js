export function Home() {
  return `
    <section class="page">
      <h1>Hola, Soy Armando Martinez!</h1>
      <h2>Desarrollador Front end</h2>
      <p>Construyo experiencias web modernas y dinámicas.</p>
    </section>
  `;
}

export function About() {
  const tecnologias = [
    { name: "HTML", icon: "https://cdn.simpleicons.org/html5/ffffff" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/ffffff" },
    { name: "React", icon: "https://cdn.simpleicons.org/react/61dafb" },
    { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178c6" },
    { name: "Git", icon: "https://cdn.simpleicons.org/git/f1502f" },
    { name: "WordPress", icon: "https://cdn.simpleicons.org/wordpress/21759b" },
    { name: "LitElement", icon: "https://static.cdnlogo.com/logos/l/77/lit.svg" }
  ];

  return `
    <section class="page">
      <h1>Sobre mí</h1>
      <p>Desarrollador Frontend especializado en la creación de interfaces modernas, intuitivas y de alto rendimiento.</p>

      <h2>Tecnologías</h2>
      <div class="tech-grid">
        ${tecnologias.map(tech => `
          <div class="tech-card">
            <img src="${tech.icon}" alt="${tech.name}" />
            <span>${tech.name}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function Projects() {
  return `
    <section class="page">
      <h1>Proyectos</h1>
      <div class="projects-grid">

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=1" alt="Proyecto 1" />
          <div class="project-info">
            <h3>Proyecto 1</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=2" alt="Proyecto 2" />
          <div class="project-info">
            <h3>Proyecto 2</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=3" alt="Proyecto 3" />
          <div class="project-info">
            <h3>Proyecto 3</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=4" alt="Proyecto 4" />
          <div class="project-info">
            <h3>Proyecto 4</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=5" alt="Proyecto 5" />
          <div class="project-info">
            <h3>Proyecto 5</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

        <div class="project-card">
          <img src="https://picsum.photos/300/200?random=6" alt="Proyecto 6" />
          <div class="project-info">
            <h3>Proyecto 6</h3>
            <p>Descripción breve del proyecto, tecnologías usadas y enlace.</p>
            <a href="#" target="_blank">Ver proyecto</a>
          </div>
        </div>

      </div>
    </section>
  `;
}

export function Contact() {
  return `
    <section class="page">
      <h1>Contacto</h1>
      <p>Correo: martinezfloresarmando280@gmail.com</p>
      <p>Teléfono: 56 3270 8191</p>
      <p>Whatsapp: 56 4835 9640</p>
    </section>
  `;
}