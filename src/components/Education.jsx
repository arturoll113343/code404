import { education } from "../data/portfolioData";

export const Education = () => {
    return (
        <section
            id="education"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-10">
                Education
            </h2>

            <div className="space-y-8">

                {education.map(item => (
                    <div key={item.title}>
                        <h3 className="text-2xl font-semibold">
                            {item.title}
                        </h3>

                        <p>
                            {item.institution}
                        </p>

                        <p className="text-gray-500">
                            {item.year}
                        </p>
                    </div>
                ))}

            </div>
        </section>
    );
};
