import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero({ data }) {
    if (!data) return null;

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={data.backgroundImage}
                    alt="Hero Background"
                    className="w-full h-full object-cover"
                />

                {/* Overlay Image as background (bottom aligned) */}
                <div
                    className="absolute inset-0 z-10"
                    style={{
                        backgroundColor: 'rgba(0,0,0,0.45)',            // dark overlay
                        backgroundImage: `url('/hero-section-bg.png')`, // use leading slash and put file in public/
                        backgroundPosition: 'bottom center',
                        backgroundSize: '100% auto',
                        backgroundRepeat: 'no-repeat',
                        pointerEvents: 'none'                           // allow clicks through if needed
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-6 text-center text-white">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight "
                >
                    {data.title}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-400 font-light monospace "
                >
                    {data.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <a
                        href={data.ctaLink}
                        className="inline-flex items-center px-8 py-4 bg-primary hover:bg-blue-600 text-white font-semibold rounded-full text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                    >
                        {data.ctaText}
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-1 h-1 bg-white rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
