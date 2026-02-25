const Trust = () => {
    const highlights = [
        {
            title: "Clean & Comfortable",
            description: "Air-conditioned vehicles with spacious seating for your maximum comfort.",
            icon: "🚌",
        },
        {
            title: "Professional Drivers",
            description: "Highly trained and experienced drivers committed to passenger safety.",
            icon: "👨‍✈️",
        },
        {
            title: "Safe & Reliable",
            description: "Well-maintained vehicles ensuring a breakdown-free travel experience.",
            icon: "🛡️",
        },
        {
            title: "On-Time Departure",
            description: "Strict adherence to schedules. We value your time above all.",
            icon: "⏱️",
        },
    ];

    return (
        <section className="py-24 bg-brand-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Why Choose Us</h2>
                    <p className="text-4xl md:text-5xl font-extrabold text-brand-black">Experience the Difference</p>
                    <div className="h-1.5 w-24 bg-brand-gold mx-auto mt-6 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-brand-gold/10 transition-all duration-300 group"
                        >
                            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-brand-black mb-4">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-light">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trust;
