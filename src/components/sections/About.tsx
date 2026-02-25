const About = () => {
    return (
        <section id="about" className="py-24 bg-brand-black text-white overflow-hidden relative">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-gold/20">
                            <img
                                src="https://images.unsplash.com/photo-1570126688035-1e0adadb4c05?q=80&w=2000&auto=format&fit=crop"
                                alt="Our Headquarters"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                        <div className="absolute -bottom-8 -right-8 bg-brand-gold p-8 rounded-2xl shadow-xl hidden md:block">
                            <p className="text-4xl font-extrabold text-brand-black">10+</p>
                            <p className="text-brand-black font-bold text-sm tracking-widest uppercase">Years of Service</p>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">About Fajride</h2>
                            <p className="text-4xl md:text-5xl font-extrabold">Professional Logistics & Transport</p>
                        </div>

                        <p className="text-gray-400 text-lg leading-relaxed font-light">
                            FAJRIDE & LOGISTICS TRANSPORT CO. is Ibadan&apos;s most reliable transport partner. We specialize in long-distance travel, connecting the heart of Oyo State to the major commercial hubs across Nigeria.
                        </p>

                        <p className="text-gray-300 text-lg leading-relaxed font-medium italic border-l-4 border-brand-gold pl-6">
                            &quot;Our mission is to redefine travel in Nigeria by prioritizing safety, comfort, and reliability for every passenger.&quot;
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div>
                                <p className="text-3xl font-bold text-white mb-1">100k+</p>
                                <p className="text-gray-400 text-sm">Safe Arrivals</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-white mb-1">50+</p>
                                <p className="text-gray-400 text-sm">Fleet Size</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
