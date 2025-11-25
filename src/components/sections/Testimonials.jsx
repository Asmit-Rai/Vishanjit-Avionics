import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!data || !data.items || data.items.length === 0) return null;

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % data.items.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + data.items.length) % data.items.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [data.items.length]);

    return (
        <section id="testimonials" className="py-24 bg-primary text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">{data.title}</h2>
                    <div className="h-1 w-24 bg-white/30 mx-auto rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative min-h-[300px] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                                className="text-center"
                            >
                                <Quote className="w-16 h-16 text-white/20 mx-auto mb-8" />
                                <p className="text-2xl md:text-3xl font-light leading-relaxed mb-8 italic">
                                    "{data.items[currentIndex].text}"
                                </p>
                                <div>
                                    <h4 className="text-xl font-bold">{data.items[currentIndex].author}</h4>
                                    <p className="text-blue-200">{data.items[currentIndex].role}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Controls */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:block"
                        >
                            <ChevronLeft className="w-8 h-8" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:block"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </button>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center space-x-3 mt-12">
                        {data.items.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? "bg-white w-8" : "bg-white/30 hover:bg-white/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
