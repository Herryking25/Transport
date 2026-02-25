const Fleet = () => {
    const vehicles = [
        {
            name: "Executive Hiace",
            capacity: "14-16 Seater",
            features: ["Full AC", "Soft Padding", "USB Charging"],
            image: "https://images.unsplash.com/photo-1511970222136-127e8d356fa8?q=80&w=2070&auto=format&fit=crop",
        },
        {
            name: "Premium Sienna",
            capacity: "4-6 Seater",
            features: ["Executive Comfort", "Point-to-Point", "Extra Legroom"],
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
        },
        {
            name: "Luxury Coach",
            capacity: "35+ Seater",
            features: ["Entertainment", "Luggage Space", "Pro Service"],
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop",
        },
    ];

    return (
        <section id="fleet" className="py-24 bg-brand-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Our Premium Fleet</h2>
                    <p className="text-4xl md:text-5xl font-extrabold text-brand-black">Travel in Style</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {vehicles.map((v, index) => (
                        <div key={index} className="flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-gray-100 group">
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={v.image}
                                    alt={v.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-brand-black text-brand-gold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                                    {v.capacity}
                                </div>
                            </div>
                            <div className="p-8 bg-white flex-grow">
                                <h3 className="text-2xl font-bold text-brand-black mb-4">{v.name}</h3>
                                <ul className="space-y-3 mb-8">
                                    {v.features.map((f, i) => (
                                        <li key={i} className="flex items-center text-gray-600 text-sm">
                                            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-3" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full py-4 bg-brand-black text-white rounded-xl font-bold hover:bg-brand-gold hover:text-brand-black transition-all">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Fleet;
