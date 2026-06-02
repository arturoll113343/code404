import { featuredSolutions } from "../data/portfolioData";

export const FeaturedSolutions = () => {
    return (
        <section
            id="featured-solutions"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-4">
                Featured Solutions
            </h2>

            <p className="text-slate-400 mb-12">
                Representative solutions and technical initiatives delivered across financial, transactional and enterprise platforms.
            </p>

            <div className="grid md:grid-cols-2 gap-6">

                {featuredSolutions.map((solution) => (
                    <div
                        key={solution.title}
                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-6
                            hover:border-blue-500
                            transition
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:border-blue-500
                        "
                    >
                        <h3 className="text-xl font-semibold mb-4">
                            {solution.title}
                        </h3>

                        <p className="text-slate-400 mb-6">
                            {solution.impact}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {solution.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="
                                        px-3
                                        py-1
                                        rounded-full
                                        bg-slate-800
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