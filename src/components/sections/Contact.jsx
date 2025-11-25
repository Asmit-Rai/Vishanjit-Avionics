import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';

export default function Contact({ data }) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();

    if (!data) return null;

    const onSubmit = async (formData) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    return (
        <section id="contact" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

                    {/* Info Side */}
                    <div className="bg-primary p-12 text-white md:w-2/5 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">{data.title}</h2>
                            <p className="text-blue-100 mb-8 leading-relaxed">
                                {data.subtitle}
                            </p>
                        </div>
                        <div className="space-y-4 text-sm text-blue-100">
                            <p>Ready to start your project?</p>
                            <p>Fill out the form and our team will get back to you within 24 hours.</p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="p-12 md:w-3/5 bg-white relative">
                        <AnimatePresence mode="wait">
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center"
                                >
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                    <p className="text-gray-600">{data.successMessage}</p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-8 text-primary hover:underline font-medium"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit(onSubmit)}
                                    className="space-y-6"
                                >
                                    {data.fields.map((field) => (
                                        <div key={field.name}>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {field.label}
                                            </label>
                                            {field.type === 'textarea' ? (
                                                <textarea
                                                    {...register(field.name, { required: `${field.label} is required` })}
                                                    placeholder={field.placeholder}
                                                    rows={4}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
                                                />
                                            ) : (
                                                <input
                                                    type={field.type}
                                                    {...register(field.name, {
                                                        required: `${field.label} is required`,
                                                        pattern: field.type === 'email' ? {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message: "Invalid email address"
                                                        } : undefined
                                                    })}
                                                    placeholder={field.placeholder}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                                />
                                            )}
                                            {errors[field.name] && (
                                                <span className="text-red-500 text-xs mt-1">{errors[field.name].message}</span>
                                            )}
                                        </div>
                                    ))}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center"
                                    >
                                        {isSubmitting ? (
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                        ) : (
                                            data.submitText
                                        )}
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
