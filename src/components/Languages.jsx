import { languages } from "../data/portfolioData";

export const Languages = () => {
    return (
        <section
            id="languages"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-12">
                Languages
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {languages.map((item) => (
                    <div
                        key={item.language}
                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-6
                        "
                    >
                        <h3 className="text-xl font-semibold">
                            {item.language}
                        </h3>

                        <p className="text-slate-400 mt-2">
                            {item.level}
                        </p>
                    </div>
                ))}

            </div>
        </section>
    );
};
