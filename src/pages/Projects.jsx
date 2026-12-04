import React from 'react';
import './Projects.css'; // optional styling for the section
import jeonImg from '../assets/jeon.jpg';
import firstImg from '../assets/first.jpg';
import omundomaeImg from '../assets/omundomae.jpg';
import { useTranslation } from 'react-i18next';

// Placeholder images – replace with your actual project screenshots
const placeholderImg = "https://via.placeholder.com/300";

const projectsData = [
  {
    id: 1,
    title: 'O Mundo Mae',
    description: 'Plataforma de Mulheres que vivem a maternidade',
    image: omundomaeImg,
    liveLink: 'https://omundomae0-website.editor.wix.com/html/editor/web/renderer/edit/9387ce2f-bd48-4214-8616-b1e0de018d86?metaSiteId=8a494b3a-2ebc-447f-a651-8f06ecfb1f2a',
    githubLink: '#',
  },
  {
    id: 2,
    title: 'Jeon Engenharia',
    description: 'Consultoria em Engenharia, Transmissão de energia',
    image: jeonImg,
    liveLink: 'https://jeonengenharia.com.br/',
    githubLink: 'https://github.com/rejanesnasc/jeon-engenharia-e-consultoria',
  },
  {
    id: 3,
    title: 'First Career Advisory',
    description: 'Consultoria e Mentoria de Carreiras no Brasil e no exterior',
    image: firstImg,
    liveLink: 'https://first-career-advisory.vercel.app/#sobre',
    githubLink: 'https://github.com/rejanesnasc/First-Career-Advisory',
  },
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" className="projects-section">
      <div className="container">
       <h2>{t('projects.title')}</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <img src={project.image} alt={project.title} className="project-image" />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
