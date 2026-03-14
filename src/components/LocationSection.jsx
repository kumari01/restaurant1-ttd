import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const LocationSection = () => {
    return (
        <section id="location" className="relative w-full bg-[#1A1A1A] text-white">
            <div className="flex flex-col lg:flex-row w-full min-h-[600px]">
                {/* Contact Info */}
                <div className="w-full lg:w-1/2 p-12 md:p-24 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[#2E7D32]/5 blur-3xl pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10 max-w-lg"
                    >
                        <span className="text-[#4CAF50] uppercase tracking-[0.2em] text-sm font-medium mb-4 block">Visit Us</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-10">Find Your Way to <br /> Sky Garden</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="mt-1 w-12 h-12 rounded-full bg-[#2E7D32]/20 border border-[#4CAF50]/30 flex items-center justify-center shrink-0 group-hover:bg-[#4CAF50] transition-colors duration-300">
                                    <MapPin className="text-[#4CAF50] group-hover:text-white transition-colors duration-300" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-medium mb-2">Location</h4>
                                    <p className="text-gray-400 font-light leading-relaxed">
                                        123 Rooftop Avenue, Main Road<br />
                                        Tadepalligudem, Andhra Pradesh 534101<br />
                                        India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="mt-1 w-12 h-12 rounded-full bg-[#2E7D32]/20 border border-[#4CAF50]/30 flex items-center justify-center shrink-0 group-hover:bg-[#4CAF50] transition-colors duration-300">
                                    <Clock className="text-[#4CAF50] group-hover:text-white transition-colors duration-300" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-medium mb-2">Opening Hours</h4>
                                    <p className="text-gray-400 font-light leading-relaxed">
                                        Monday - Sunday<br />
                                        12:00 PM - 11:30 PM
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="mt-1 w-12 h-12 rounded-full bg-[#2E7D32]/20 border border-[#4CAF50]/30 flex items-center justify-center shrink-0 group-hover:bg-[#4CAF50] transition-colors duration-300">
                                    <Phone className="text-[#4CAF50] group-hover:text-white transition-colors duration-300" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-medium mb-2">Reservations</h4>
                                    <p className="text-gray-400 font-light leading-relaxed">
                                        +91 98765 43210<br />
                                        +91 87654 32109
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Google Maps Map */}
                <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-full bg-gray-900 relative">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3824.269389230553!2d81.52187641530931!3d16.820352588421062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37b120c1511111%3A0x6b8dd9e900000000!2sTadepalligudem%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1655000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: '100%', filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(110%) grayscale(40%)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 object-cover"
                    ></iframe>
                    <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
