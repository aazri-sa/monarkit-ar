const services = [
    {
        title: 'تطبيقات ويب مخصصة',
        description: 'هل نظامك الحالي لا يواكب نموك؟ هل تضيع الوقت في العمليات اليدوية؟',
        features: [
            'بنية قابلة للتطوير: Symfony، Laravel، React، Next.js و Node.js',
            'أتمتة كاملة: إنهاء المهام المتكررة',
            'واجهة إدارة بديهية: إدارة مستقلة لفريقك',
            'بنية تحتية سحابية: AWS/Azure للتعامل مع الذروات',
            'تكامل مخصص: أداة واحدة تحل محل الجميع'
        ],
        icon: '💻',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
        title: 'تطبيقات محمولة مخصصة',
        description: 'هل يحذف المستخدمون تطبيقك بعد يومين؟ واجهة مربكة؟ بطء لا يطاق؟',
        features: [
            'تصميم Figma معتمد: واجهة تجذب المستخدمين',
            'أداء أصلي: React Native/iOS/Android دائمًا سريع',
            'تجربة إدمانية: مسار مستخدم محسّن',
            'نشر في المتاجر: نتولى Apple و Google',
            'تحديثات مستمرة: تطبيقك يبقى تنافسيًا'
        ],
        icon: '📱',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
        title: 'الذكاء الاصطناعي',
        description: 'عزز شركتك الناشئة بالذكاء الاصطناعي. من الفكرة إلى منتج ذكي مبتكر.',
        features: [
            'Fine-tuning و Chatbots: OpenAI، ChatGPT، DeepSeek',
            'معالجة ذكية (OCR، NLP): لاستخراج وتحليل البيانات',
            'وكلاء مستقلون: لإدارة سير العمل المعقدة',
            'نماذج ذكاء اصطناعي مخصصة: مدربة على بياناتك',
            'ذكاء محلي: Ollama، LLaMA، Mistral للأداء والخصوصية'
        ],
        icon: '🤖',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
        title: 'موقع ويب مخصص',
        description: 'موقعك لا يولد عملاء محتملين مؤهلين؟ الزوار يغادرون في 10 ثوانٍ؟',
        features: [
            'تصميم احترافي: Figma مخصص يلهم الثقة',
            'تقنيات متكيفة: WordPress سريع أو CMS مخصص',
            'تكامل CRM: كل زائر يصبح عميلاً محتملاً في Zoho',
            'تحليلات متقدمة: Google Analytics، Hotjar',
            'Chatbots ذكية: ردود 24/7 للعملاء المحتملين'
        ],
        icon: '🌐',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
        title: 'حلول التجارة الإلكترونية',
        description: 'متجر إلكتروني قوي وآمن يحول الزوار إلى عملاء مخلصين.',
        features: [
            'منصات حديثة: Shopify، WooCommerce، حلول مخصصة',
            'بوابات دفع آمنة: تكامل سلس ومتعدد',
            'إدارة مخزون ذكية: تتبع تلقائي وتنبيهات',
            'تحسين محركات البحث: ظهور أفضل في Google',
            'تصميم متجاوب: تجربة مثالية على جميع الأجهزة'
        ],
        icon: '🛒',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    {
        title: 'استشارات تقنية',
        description: 'نساعدك في اتخاذ القرارات التقنية الصحيحة لنجاح مشروعك.',
        features: [
            'تدقيق تقني: تقييم شامل لأنظمتك',
            'استراتيجية رقمية: خارطة طريق واضحة',
            'اختيار التكنولوجيا: أفضل الأدوات لاحتياجاتك',
            'تحسين الأداء: تسريع تطبيقاتك',
            'أمن المعلومات: حماية بياناتك وعملائك'
        ],
        icon: '💡',
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container max-w-7xl mx-auto px-6">
                <div className="text-center mb-16" dir="rtl">
                    <h2 className="text-4xl md:text-3xl font-bold mb-4 text-[var(--primary)] text-center">
                        +14 عامًا من الخبرة في خدمة العديد من القطاعات
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center">
                        نقدم حلولاً تقنية مخصصة تمامًا لتلبية احتياجاتك الفريدة
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div
                                className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-6"
                                style={{ background: service.gradient }}
                            >
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-right" dir="rtl">{service.title}</h3>
                            <p className="text-gray-600 mb-6 text-right leading-relaxed" dir="rtl">{service.description}</p>

                            <div className="mb-6 text-right" dir="rtl">
                                <h4 className="font-semibold text-lg mb-3 text-[var(--primary)]">الحل الخاص بك:</h4>
                                <ul className="space-y-2">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                                            <span className="text-green-500 font-bold mt-1">✓</span>
                                            <span className="flex-1">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a href="#contact" className="bg-[var(--primary)] p-4 rounded-md text-white mt-auto w-full text-center">
                                ابدأ الآن
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
