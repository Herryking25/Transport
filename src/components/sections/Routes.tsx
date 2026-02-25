const Routes = () => {
    const destinations = [
        { city: "Abuja", state: "FCT", price: "Starts from ₦..." },
        { city: "Lokoja", state: "Kogi", price: "Starts from ₦..." },
        { city: "Kabba", state: "Kogi", price: "Starts from ₦..." },
        { city: "Jos", state: "Plateau", price: "Starts from ₦..." },
        { city: "Benin", state: "Edo", price: "Starts from ₦..." },
        { city: "Asaba", state: "Delta", price: "Starts from ₦..." },
        { city: "Onitsha", state: "Anambra", price: "Starts from ₦..." },
        { city: "Enugu", state: "Enugu", price: "Starts from ₦..." },
        { city: "Nassarawa", state: "Nassarawa", price: "Starts from ₦..." },
    ];

    return (
        <section id="routes" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Our Destinations</h2>
                    <p className="text-4xl md:text-5xl font-extrabold text-brand-black">Travel Across Nigeria</p>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Connecting Ibadan to major cities with daily departures and premium comfort.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {destinations.map((dest, index) => (
                        <div
                            key={index}
                            className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-brand-black">{dest.city}</h3>
                                    <p className="text-brand-gold font-medium uppercase tracking-tighter text-xs">{dest.state} State</p>
                                </div>
                                <div className="h-12 w-12 bg-brand-gold/5 flex items-center justify-center rounded-2xl group-hover:bg-brand-gold transition-colors">
                                    <span className="text-brand-gold group-hover:text-brand-black font-bold">→</span>
                                </div>
                            </div>
                            <div className="flex items-center text-gray-500 text-sm mb-6">
                                <span className="mr-2">📍 From Ibadan</span>
                                <span className="mx-2">•</span>
                                <span>Daily</span>
                            </div>
                            <button className="w-full py-4 rounded-xl border-2 border-brand-black text-brand-black font-bold hover:bg-brand-black hover:text-white transition-all">
                                Check Availability
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Routes;
