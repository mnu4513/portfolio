import React from 'react';
import projects from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const ProjectExperience = () => {
  return (
            <section id="projects" className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Projects & Experience</h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {projects?.map((p) => (
              <ProjectCard key={p.id} {...p} />
            ))}
          </div>
        </section>
  )
}

export default ProjectExperience;