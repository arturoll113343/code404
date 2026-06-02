import { certifications } from "../data/portfolioData";

export const Certifications = () => {
    return (
        <section
            id="certifications"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-12">
                Certifications
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {certifications.map((item) => (
                    <div
                        key={item.title}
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
                        <h3 className="text-xl font-semibold">
                            {item.title}
                        </h3>

                        <p className="text-slate-400 mt-2">
                            {item.issuer}
                        </p>
                    </div>
                ))}

            </div>
        </section>
    );
};
