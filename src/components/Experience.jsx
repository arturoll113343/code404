import { experiences } from "../data/portfolioData";

export const Experience = () => {
    return (
        <section
            id="experience"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-12">
                Experience
            </h2>

            <div className="relative border-l border-slate-700 ml-4">

                {experiences.map((experience) => (
                    <div
                        key={`${experience.company}-${experience.period}`}
                        className="mb-16 ml-8 relative"
                    >

                        <div
                            className="
                                absolute
                                -left-[42px]
                                top-2
                                w-4
                                h-4
                                rounded-full
                                bg-blue-500
                            "
                        />

                        <div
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
                            <p className="text-sm text-blue-400 mb-2">
                                {experience.period}
                            </p>

                            <h3 className="text-2xl font-semibold">
                                {experience.role}
                            </h3>

                            <p className="text-slate-400 mb-4">
                                {experience.company}
                            </p>

                            <ul className="space-y-2">
                                {experience.achievements.map(item => (
                                    <li
                                        key={item}
                                        className="text-slate-300"
                                    >
                                        • {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
};
