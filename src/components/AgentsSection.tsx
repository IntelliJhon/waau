import React from 'react';

const AgentsSection = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <div className="text-[#0081FB] font-medium mb-4 tracking-wide uppercase text-sm">AI @ WAAU</div>
                    <h2 className="text-5xl sm:text-6xl font-black mb-6 text-[#0B0F19] tracking-tight">
                        10X your performance with Waau AI
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        Let Waau AI handle work for you, so your teams can drive meaningful conversations that build relationships and revenue.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Inbound Intelligence Agent Card */}
                    <div className="relative group rounded-[2.5rem] border border-pink-100 bg-pink-50/30 p-8 sm:p-12 overflow-hidden hover:shadow-xl transition-all duration-500">
                        {/* Background Glow */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                        {/* Visual Content */}
                        <div className="relative h-[400px] mb-8">
                            {/* Badge & Stat */}
                            <div className="flex items-center justify-between mb-12">
                                <div className="bg-white/80 backdrop-blur-sm border border-pink-100 rounded-full px-6 py-3 shadow-sm">
                                    <span className="text-gray-800 font-semibold">Qualify & Convert Leads</span>
                                </div>
                                <div className="text-6xl font-black text-pink-300/80">24/7</div>
                            </div>

                            {/* Chat Bubbles */}
                            <div className="space-y-6 relative z-10">
                                {/* User Bubble */}
                                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-pink-50 max-w-md transform group-hover:-translate-y-1 transition-transform duration-500">
                                    <p className="text-gray-800 font-medium">Hey, we're evaluating your product for a 20-member team.</p>
                                </div>

                                {/* Agent Bubble */}
                                <div className="bg-white p-6 rounded-2xl rounded-tr-none shadow-lg border border-pink-100 ml-auto max-w-md relative transform group-hover:-translate-y-2 transition-transform duration-700 delay-100">
                                    <div className="absolute -right-2 -top-2 text-pink-400">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-800 leading-relaxed">
                                        Hi there! Thanks for considering our product for your 20-member team. May I ask what key features are most important to your team?
                                    </p>
                                </div>

                                {/* Lead Card */}
                                <div className="bg-white p-4 rounded-xl shadow-md border border-pink-100 w-full max-w-sm mx-auto mt-8 transform scale-95 group-hover:scale-100 transition-transform duration-500 delay-200">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-500">🔥</div>
                                        <div>
                                            <div className="font-bold text-gray-900">Alex Johnson</div>
                                            <div className="text-xs text-gray-500">Alex@novatech.com</div>
                                        </div>
                                        <div className="ml-auto text-right">
                                            <div className="text-xs text-gray-500">Score</div>
                                            <div className="font-bold text-gray-900">92</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 text-[10px]">
                                        <span className="bg-gray-900 text-white px-2 py-1 rounded-full">Intent Detected</span>
                                        <span className="bg-gray-900 text-white px-2 py-1 rounded-full">CRM ready</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-20 mt-auto">
                            <button className="px-8 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-colors duration-300">
                                Build Agent
                            </button>
                        </div>
                    </div>

                    {/* AI Support Agent Card */}
                    <div className="relative group rounded-[2.5rem] border border-blue-100 bg-blue-50/30 p-8 sm:p-12 overflow-hidden hover:shadow-xl transition-all duration-500">
                        {/* Background Glow */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                        {/* Visual Content */}
                        <div className="relative h-[400px] mb-8">
                            {/* Badge & Stat */}
                            <div className="flex items-center justify-between mb-12">
                                <div className="text-6xl font-black text-blue-400">60%</div>
                                <div className="text-right">
                                    <div className="text-gray-600 leading-tight">queries<br />answered instantly!</div>
                                </div>
                            </div>

                            {/* Chat Bubbles */}
                            <div className="space-y-6 relative z-10 pt-8">
                                {/* User Bubble */}
                                <div className="bg-[#E8F5E9] p-4 rounded-2xl rounded-br-none shadow-sm ml-auto max-w-xs transform group-hover:-translate-y-1 transition-transform duration-500">
                                    <p className="text-gray-800 font-medium">How do I reset my password?</p>
                                </div>

                                {/* Agent Bubble */}
                                <div className="bg-white p-6 rounded-2xl rounded-bl-none shadow-lg border border-blue-100 max-w-md relative transform group-hover:-translate-y-2 transition-transform duration-700 delay-100">
                                    <div className="absolute -right-2 -top-2 text-blue-400">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-800 leading-relaxed">
                                        To reset your password, click 'Forgot password' on the login page, and I'll walk you through each step.
                                    </p>
                                </div>

                                {/* User Bubble 2 */}
                                <div className="bg-[#E8F5E9] p-4 rounded-2xl rounded-br-none shadow-sm ml-auto max-w-xs mt-8 transform group-hover:-translate-y-1 transition-transform duration-500 delay-200">
                                    <p className="text-gray-800 font-medium">Thanks! What's your return policy?</p>
                                </div>

                                {/* Agent Bubble 2 */}
                                <div className="bg-white p-6 rounded-2xl rounded-bl-none shadow-lg border border-blue-100 max-w-md relative transform group-hover:-translate-y-2 transition-transform duration-700 delay-300">
                                    <div className="absolute -right-2 -top-2 text-blue-400">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-800 leading-relaxed">
                                        You can return products within 30 days—would you like instructions on how to start a return?
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-20 mt-auto">
                            <button className="px-8 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-colors duration-300">
                                Build Agent
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AgentsSection;
