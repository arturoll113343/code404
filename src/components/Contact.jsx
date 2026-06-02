import {
    EnvelopeIcon,
    PhoneIcon,
    MapPinIcon
} from "@heroicons/react/24/outline";

export const Contact = () => {
    return (
        <section
            id="contact"
            className="max-w-6xl mx-auto py-24 px-6"
        >
            <h2 className="text-4xl font-bold mb-10">
                Contact
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <EnvelopeIcon className="w-6 h-6 text-blue-400 mb-3" />
                    <p className="text-slate-400 text-sm">Email</p>
                    <p>antony09.al.r2d2@gmail.com</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <PhoneIcon className="w-6 h-6 text-blue-400 mb-3" />
                    <p className="text-slate-400 text-sm">Phone</p>
                    <p>55 3598 5169</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <MapPinIcon className="w-6 h-6 text-blue-400 mb-3" />
                    <p className="text-slate-400 text-sm">Location</p>
                    <p>Mexico City, Mexico</p>
                </div>

            </div>
        </section>
    );
};