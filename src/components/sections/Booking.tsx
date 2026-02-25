"use client";

import { useState } from "react";

const Booking = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        pickup: "",
        destination: "",
        travelDate: "",
        preferredTime: "Morning",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);

            // WhatsApp pre-filled message
            const message = `Hello FAJRIDE, I'd like to book a ride.%0AName: ${formData.fullName}%0APhone: ${formData.phone}%0AFrom: ${formData.pickup}%0ATo: ${formData.destination}%0ADate: ${formData.travelDate}%0ATime: ${formData.preferredTime}`;
            const whatsappUrl = `https://wa.me/2348038192940?text=${message}`;

            window.open(whatsappUrl, "_blank");

            // Reset after some time
            setTimeout(() => setIsSuccess(false), 5000);
        }, 1500);
    };

    return (
        <section id="booking" className="py-24 bg-brand-black text-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-brand-gold font-bold tracking-widest uppercase text-sm mb-3">Book Your Trip</h2>
                        <p className="text-4xl md:text-5xl font-extrabold mb-8 text-white">Ready to Ride?</p>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Fill out the form to reserve your seat. Our team will contact you immediately to confirm your booking and provide departure details.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="h-12 w-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-2xl font-bold">1</div>
                                <p className="font-medium">Fill in your travel details</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="h-12 w-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-2xl font-bold">2</div>
                                <p className="font-medium">Receive a confirmation call/message</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="h-12 w-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-2xl font-bold">3</div>
                                <p className="font-medium">Travel in comfort and safety</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl text-brand-black">
                        {isSuccess ? (
                            <div className="text-center py-12 animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">✓</div>
                                <h3 className="text-2xl font-bold mb-2">Booking Initiated!</h3>
                                <p className="text-gray-600 mb-8">Redirecting you to WhatsApp for final confirmation...</p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="text-brand-gold font-bold underline"
                                >
                                    Book another seat
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. John Doe"
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                                        <input
                                            required
                                            type="tel"
                                            placeholder="e.g. 08012345678"
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Pickup Location</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. Samonda, Ibadan"
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all"
                                            value={formData.pickup}
                                            onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Destination</label>
                                        <select
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all appearance-none"
                                            value={formData.destination}
                                            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                            required
                                        >
                                            <option value="">Select Destination</option>
                                            <option value="Abuja">Abuja</option>
                                            <option value="Lokoja">Lokoja</option>
                                            <option value="Benin">Benin</option>
                                            <option value="Onitsha">Onitsha</option>
                                            <option value="Enugu">Enugu</option>
                                            <option value="Jos">Jos</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Travel Date</label>
                                        <input
                                            required
                                            type="date"
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all"
                                            value={formData.travelDate}
                                            onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Preferred Time</label>
                                        <select
                                            className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-gold transition-all appearance-none"
                                            value={formData.preferredTime}
                                            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                                        >
                                            <option value="Morning">Morning (6 AM - 10 AM)</option>
                                            <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                                            <option value="Night">Night (8 PM - 10 PM)</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-brand-gold text-brand-black text-lg font-bold rounded-2xl hover:bg-opacity-90 shadow-xl shadow-brand-gold/20 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                                >
                                    {isSubmitting ? "Processing..." : "Confirm Booking - ₦..."}
                                </button>

                                <p className="text-center text-gray-400 text-xs mt-4">
                                    By booking, you agree to our terms of service and safety policy.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Booking;
