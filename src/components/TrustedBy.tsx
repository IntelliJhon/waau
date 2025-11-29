import React from "react";

const TrustedBy = () => {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground tracking-tight leading-tight">
                        Loved and trusted by <br className="hidden sm:block" />
                        14000+ businesses, across the globe
                    </h2>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Amazon Placeholder */}
                    <div className="text-2xl font-bold font-sans flex items-center gap-1">
                        <span>amazon</span>
                        <div className="w-8 h-1 bg-orange-400 rounded-full mt-2 transform -rotate-6"></div>
                    </div>

                    {/* Vedantu Placeholder */}
                    <div className="text-2xl font-bold font-serif text-orange-500">
                        Vedantu
                    </div>

                    {/* Welspun Placeholder */}
                    <div className="flex flex-col items-center">
                        <div className="text-blue-600 font-bold text-lg tracking-widest">WELSPUN</div>
                    </div>

                    {/* Heritage Placeholder */}
                    <div className="border-2 border-red-600 rounded-full px-4 py-1 text-red-600 font-serif font-bold italic">
                        Heritage
                    </div>

                    {/* Habuild Placeholder */}
                    <div className="flex items-center gap-2 text-blue-900 font-sans font-medium text-xl">
                        <div className="flex -space-x-1">
                            <div className="w-2 h-2 rounded-full bg-blue-900"></div>
                            <div className="w-2 h-2 rounded-full bg-blue-900 mt-2"></div>
                        </div>
                        Habuild
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
