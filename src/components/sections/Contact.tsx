const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Get In Touch</h2>
                            <p className="text-4xl md:text-5xl font-extrabold text-brand-black">We&apos;re Here to Help</p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start space-x-6">
                                <div className="h-14 w-14 bg-brand-black text-brand-gold rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">📍</div>
                                <div>
                                    <h4 className="font-bold text-xl mb-1">Our Terminal</h4>
                                    <p className="text-gray-600">No 36, Samonda UI Road, Beside Aerodrome Estate, Ibadan.</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="h-14 w-14 bg-brand-black text-brand-gold rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">📞</div>
                                <div>
                                    <h4 className="font-bold text-xl mb-1">Call Us</h4>
                                    <p className="text-gray-600">08038192940</p>
                                    <p className="text-gray-600">09132747510</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="h-14 w-14 bg-brand-black text-brand-gold rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">💬</div>
                                <div>
                                    <h4 className="font-bold text-xl mb-1">WhatsApp</h4>
                                    <p className="text-gray-600">Chat with us for instant bookings and inquiries.</p>
                                    <a href="https://wa.me/2348038192940" className="text-brand-gold font-bold hover:underline mt-2 inline-block">Start Chat →</a>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-brand-gold/5 border border-brand-gold/20">
                            <h4 className="font-bold mb-2">Emergency Hub</h4>
                            <p className="text-sm text-gray-500 mb-4">Our logistics support is available 24/7 for travelers in transit.</p>
                            <button className="bg-brand-black text-white px-6 py-3 rounded-xl font-bold text-sm">Emergency Contact</button>
                        </div>
                    </div>

                    <div className="h-[500px] lg:h-auto rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-gray-50">
                        {/* Embedded Google Map Placeholder - Using an iframe for UI representation */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.2736746401614!2d3.904818774762295!3d7.434960392576041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103993d07e60155b%3A0xe212c4784a91fb46!2sSamonda%20UI%20Road%20Ibadan!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="FAJRIDE Terminal Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
