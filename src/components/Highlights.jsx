import { highlights } from "../data/portfolioData";

export const Highlights = () => {
    return (
        <section className="max-w-6xl mx-auto px-6 py-24">

            <h2 className="text-4xl font-bold mb-12">
                Professional Highlights
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                {highlights.map((item) => (
                    <div
                        key={item.label}
                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-6
                            text-center
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:border-blue-500
                        "
                    >
                        <h3 className="text-4xl font-bold text-blue-400">
                            {item.value}
                        </h3>

                        <p className="text-slate-400 mt-2">
                            {item.label}
                        </p>
                    </div>
                ))}

            </div>

        </section>
    );
};
