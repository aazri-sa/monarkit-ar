import { Clock9, HeartHandshake, MessageCircleIcon, Rocket, ShieldCheck, Trophy } from "lucide-react";

const reasons = [
    {
        title: 'التعاون الشخصي',
        description: 'يعمل فريقنا شخصيًا مع ذكاء تقني جماعي حقيقي. نتفوق على الفرق البعيدة بفضل تعاوننا الدائم وجهًا لوجه.',
        icon: <HeartHandshake width={40} height={40} />,
        features: [
            'فريق متواجد فعليًا في مكتب واحد',
            'تواصل مستمر ومباشر',
            'خبرة دولية بتكلفة مميزة'
        ]
    },
    {
        title: 'نتحدث نفس اللغة',
        description: 'فريق يتحدث العربية والفرنسية والإنجليزية. لا سوء فهم في الجوانب التقنية، ولا "ضياع في الترجمة" في احتياجاتك.',
        icon: <MessageCircleIcon width={40} height={40} />,
        features: [
            'فريق متعدد اللغات',
            'فهم كامل للمتطلبات التقنية',
            'تواصل مباشر مع فريقك'
        ]
    },
    {
        title: 'نفس المنطقة، نفس الإيقاع',
        description: 'اجتماعات المشروع في الساعة 9 صباحًا كما عندك. لا فرق زمني يؤخر القرارات. متاحون خلال ساعات عملك.',
        icon: <Clock9 width={40} height={40} />,
        features: [
            'توافق زمني كامل مع أوروبا',
            'توفر فوري أثناء ساعات العمل',
            'مراكش - باريس = 3 ساعات طيران فقط'
        ]
    },
    {
        title: 'خبرة 14+ عامًا',
        description: 'أكثر من 14 عامًا من الخبرة في تطوير حلول مبتكرة للشركات والمشاريع الناشئة في مختلف القطاعات.',
        icon: <Trophy width={40} height={40} />,
        features: [
            '100+ مشروع ناجح',
            'خبرة في قطاعات متعددة',
            'شركاء موثوقون على المدى الطويل'
        ]
    },
    {
        title: 'تقنيات حديثة',
        description: 'نستخدم أحدث التقنيات والأطر: React، Next.js، Node.js، Python، AI/ML، Cloud Infrastructure وأكثر.',
        icon: <Rocket width={40} height={40} />,
        features: [
            'Stack تقني حديث ومتطور',
            'تحديث مستمر للمهارات',
            'أفضل الممارسات في التطوير'
        ]
    },
    {
        title: 'دعم مستمر',
        description: 'لا نتركك بعد الإطلاق. دعم فني متواصل، تحديثات منتظمة، وصيانة استباقية لضمان نجاح مشروعك.',
        icon: <ShieldCheck width={40} height={40} />,
        features: [
            'دعم 24/7 متاح',
            'تحديثات وتحسينات مستمرة',
            'صيانة وقائية'
        ]
    }
];

export default function WhyUs() {
    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="container max-w-7xl mx-auto px-6">
                <div className="text-center mb-16" dir="rtl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--primary)] text-center">
                        لماذا تختارنا؟
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto text-center">
                        تعاون حضوري يضمن نتائج أفضل
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="flex justify-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--secondary)] to-[#D3EDFD] text-white flex items-center justify-center mb-6 text-3xl`}>
                                    {reason.icon}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-center" dir="rtl">{reason.title}</h3>
                            <p className="text-gray-600 mb-6 text-center leading-relaxed" dir="rtl">{reason.description}</p>
                            <ul className="space-y-2 text-right" dir="rtl">
                                {reason.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                                        <span className="text-[var(--secondary)] font-bold mt-1">✓</span>
                                        <span className="flex-1">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white text-center shadow-xl" dir="rtl">
                    <h3 className="text-3xl font-bold mb-4">مستعد لبدء مشروعك؟</h3>
                    <p className="text-xl">
                        تطبيق جوال، ويب أو موقع إلكتروني: أداتنا الذكية تقدّم تقديرًا واقعيًا لمشروعك، استنادًا إلى خبرتنا التي تمتد 14 عامًا.
                    </p>
                    <a href="https://app-estimator.com/en"
                        className="inline-block mt-8 px-8 py-4 bg-white text-[var(--primary)] rounded-lg font-bold text-lg hover:bg-gray-50 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        إبدأ الآن!
                    </a>
                </div>
            </div>
        </section>
    );
}
