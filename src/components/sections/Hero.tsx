import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-brand-black">
            {/* Background Image Placeholder with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
                {/* Placeholder for Hero Image */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-60 scale-105 transition-transform duration-[10s] hover:scale-100" />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl">
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-brand-gold/20 border border-brand-gold/30 backdrop-blur-sm">
                        <span className="text-brand-gold font-semibold text-sm tracking-wider uppercase">Nigerian Leading Transport</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                        Travel <span className="text-brand-gold">Smart</span> & <br />
                        Secure
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed font-light">
                        Reliable and comfortable long-distance transport services from <span className="text-white font-medium">Ibadan</span> to your destination.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="#booking"
                            className="bg-brand-gold text-brand-black text-center px-10 py-5 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-1 active:scale-95"
                        >
                            Book Your Ride Now
                        </Link>
                        <Link
                            href="tel:08038192940"
                            className="bg-transparent border-2 border-white/30 text-white text-center px-10 py-5 rounded-xl font-bold text-lg hover:bg-white hover:text-brand-black transition-all"
                        >
                            Call Now
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center space-x-6 text-gray-400">
                        <div className="flex items-center">
                            <span className="text-brand-gold mr-2 text-xl">✓</span>
                            <span>Available 24/7</span>
                        </div>
                        <div className="flex items-center">
                            <span className="text-brand-gold mr-2 text-xl">✓</span>
                            <span>Safe Travel</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative side element */}
            <div className="absolute right-0 bottom-0 top-0 w-24 bg-brand-gold/5 hidden lg:block backdrop-blur-3xl animate-pulse" />
        </section>
    );
};

export default Hero;
