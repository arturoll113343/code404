import { skillGroups } from "../data/portfolioData";

export const Skills = () => {
    return (
        <section
            id="skills"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-12">
                Skills
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {Object.entries(skillGroups).map(([category, skills]) => (
                    <div
                        key={category}
                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-6
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:border-blue-500
                        "
                    >
                        <h3 className="text-xl font-semibold mb-4 text-blue-400">
                            {category}
                        </h3>

                        <div className="flex flex-wrap gap-3">
                            {skills.map(skill => (
                                <span
                                    key={skill}
                                    className="
                                        px-3
                                        py-1
                                        rounded-full
                                        bg-slate-800
                                        border
                                        border-slate-700
                                        text-sm
                                    "
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
};
