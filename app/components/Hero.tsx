export default function Hero() {
    return (
        <section className="flex items-center pt-[150px] pb-20 overflow-hidden">
            <div className="w-full max-w-[1320px] mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

                    {/* Text content - right side on desktop */}
                    <div className="w-full lg:w-1/2 text-right px-[10px]">
                        <h1 className="text-xl sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-[var(--primary)] leading-tight">
                            وكالة تطوير مواقع وتطبيقات مصممة خصيصًا لك
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl mb-8 leading-relaxed text-gray-600 px-[10px] md:px-[0px]">
                            نحن وكالة رقمية متخصصة في تصميم وتطوير حلول ويب وتطبيقات جوال حسب الطلب، نعتمد على أحدث تقنيات الذكاء الاصطناعي لنحقق لك التميز الرقمي.
                        </p>

                        <div className="flex gap-4 mb-8">
                            <a
                                href="#contact"
                                className="btn inline-block p-8 sm:px-10 p-3 sm:py-4 bg-[var(--primary)] text-[#fff] rounded font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-[#0000aa] hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(0,0,204,0.3)] hover:shadow-[0_6px_16px_rgba(0,0,204,0.4)]"
                            >
                                تحدث إلينا عن مشروعك!
                            </a>
                        </div>
                    </div>

                    {/* Video - left side on desktop */}
                    <div className="flex justify-end items-center w-full lg:w-1/2">
                        <div className="relative w-full max-w-[400px] lg:max-w-[450px] overflow-hidden">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto bg-transparent"
                            >
                                <source src="/ar/medias/monarkit.mp4" type="video/mp4" />
                                متصفحك لا يدعم تشغيل الفيديو.
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
