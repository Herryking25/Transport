import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-brand-black text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-brand-black">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-bold flex items-center">
                            <span className="text-brand-gold">FAJ</span>
                            <span>RIDE</span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            Safe • Secure • Reliable long-distance transport services from Ibadan to major Nigerian cities.
                        </p>
                        <div className="flex space-x-4">
                            {/* Social icons could go here */}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-brand-gold">Quick Links</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
                            <li><Link href="#routes" className="hover:text-brand-gold transition-colors">Destinations</Link></li>
                            <li><Link href="#fleet" className="hover:text-brand-gold transition-colors">Our Fleet</Link></li>
                            <li><Link href="#booking" className="hover:text-brand-gold transition-colors">Book a Ride</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-brand-gold">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start">
                                <span className="mr-3 text-brand-gold">📍</span>
                                <span>No 36, Samonda UI Road, Beside Aerodrome Estate, Ibadan.</span>
                            </li>
                            <li className="flex items-center">
                                <span className="mr-3 text-brand-gold">📞</span>
                                <span>08038192940</span>
                            </li>
                            <li className="flex items-center">
                                <span className="mr-3 text-brand-gold">✉️</span>
                                <span>fajride@example.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter/Booking CTA */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-brand-gold">Working Hours</h3>
                        <p className="text-gray-400 italic">24/7 Booking Support</p>
                        <p className="text-gray-400 mt-2">Mon - Sun: 5:00 AM - 10:00 PM</p>
                        <Link
                            href="https://wa.me/2348038192940"
                            className="mt-6 inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-all flex items-center shadow-lg"
                        >
                            <span className="mr-2">Chat on WhatsApp</span>
                        </Link>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} FAJRIDE & LOGISTICS TRANSPORT CO. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
