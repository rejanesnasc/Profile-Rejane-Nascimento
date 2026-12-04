import React from 'react';
import './ProjectCard.css'; // optional if you want styling

export default function ProjectCard({ project }) {
  const { title, description, image, link } = project;
  return (
    <div className="project-card">
      {image && <img src={image} alt={title} className="project-image" />}
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
          View Project
        </a>
      )}
    </div>
  );
}
