const Testimonials = () => {
    const reviews = [
        {
            name: "Chidebere Okafor",
            role: "Regular Passenger",
            text: "The most comfortable ride from Ibadan to Abuja. The AC was perfect throughout and the driver was professional.",
            rating: 5,
        },
        {
            name: "Sarah Adebayo",
            role: "Business Traveler",
            text: "I always use Fajride for my trips to Benin. On-time departure and very clean vehicles. Highly recommended!",
            rating: 5,
        },
        {
            name: "Ibrahim Musa",
            role: "Frequent User",
            text: "Booking is so easy via WhatsApp. They are reliable and safe. My number one choice in Ibadan.",
            rating: 5,
        },
    ];

    return (
        <section className="py-24 bg-brand-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Happy Travelers</h2>
                    <p className="text-4xl md:text-5xl font-extrabold text-brand-black">Trust Our Service</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-gray-50 p-10 rounded-[2rem] border border-gray-100 hover:border-brand-gold/30 transition-all">
                            <div className="flex text-brand-gold mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <span key={i} className="text-xl">★</span>
                                ))}
                            </div>
                            <p className="text-gray-600 text-lg italic mb-8 leading-relaxed">
                                &quot;{review.text}&quot;
                            </p>
                            <div>
                                <p className="font-bold text-brand-black">{review.name}</p>
                                <p className="text-brand-gold text-sm font-medium">{review.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
