export const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full backdrop-blur-md bg-slate-950/80 border-b border-slate-800 z-50">

            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">

                <h1 className="font-bold text-xl">
                    CODE404
                </h1>

                <div className="hidden md:flex gap-6 text-sm">
                    <a href="#about" className="hover:text-blue-400 transition">About</a>
                    <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
                    <a href="#featured-solutions" className="hover:text-blue-400 transition">Featured Solutions</a>
                    <a href="#experience" className="hover:text-blue-400 transition">Experience</a>
                    <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
                    <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
                </div>

            </div>

        </nav>
    );
};
