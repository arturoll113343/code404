import { projects } from "../data/portfolioData";

export const Projects = () => {
    return (
        <section
            id="projects"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-12">
                Key Projects & Solutions
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {projects.map(project => (
                    <div
                        key={project.title}
                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-6
                        "
                    >
                        <h3 className="text-2xl font-semibold mb-2">
                            {project.title}
                        </h3>

                        <p className="text-blue-400 mb-4">
                            {project.company}
                        </p>

                        <p className="text-slate-400 mb-6">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map(tech => (
                                <span
                                    key={tech}
                                    className="
                                        px-3
                                        py-1
                                        bg-slate-800
                                        rounded-full
                                        text-sm
                                    "
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
};
