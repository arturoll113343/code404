import { profile } from "../data/portfolioData";

export const Hero = () => {
    return (
        <section className="min-h-screen flex items-center">

            <div className="max-w-6xl mx-auto px-6">

                <p className="text-blue-400 font-semibold mb-4">
                    {profile.brand}
                </p>

                <h1 className="text-6xl md:text-8xl font-bold mb-4">
                    {profile.name}
                </h1>

                <h2 className="text-2xl md:text-4xl text-slate-300 mb-6">
                    {profile.title}
                </h2>

                <p className="text-xl text-slate-400 max-w-3xl mb-10">
                    {profile.tagline}
                </p>

                <div className="flex flex-wrap gap-4">

                    <a
                        href="#projects"
                        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
                    >
                        Projects
                    </a>

                    <a
                        href="#contact"
                        className="border border-slate-700 px-6 py-3 rounded-lg"
                    >
                        Contact
                    </a>

                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-slate-700 px-6 py-3 rounded-lg"
                    >
                        LinkedIn
                    </a>

                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-slate-700 px-6 py-3 rounded-lg"
                    >
                        GitHub
                    </a>

                </div>

            </div>

        </section>
    );
};
