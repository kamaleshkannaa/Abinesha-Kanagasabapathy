import { experience } from "../data/resumeData";
import ExperienceCard from "./ExperienceCard";
import { SectionEyebrow } from "./AboutSection";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-content border-t border-line dark:border-line-dark px-5 py-16"
    >
      <SectionEyebrow index="02" label="Experience" />
      <h2 id="experience-heading" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        Where the pipeline has run
      </h2>

      <div className="mt-8 space-y-12">
        {experience.map((block) => (
          <div key={block.company}>
            <h3 className="font-display text-lg font-semibold">{block.company}</h3>
            <p className="text-sm text-brand-500 dark:text-brand-300">{block.title}</p>

            <div className="mt-4 space-y-3">
              {block.projects.map((project) => (
                <ExperienceCard key={project.client + project.duration} project={project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
