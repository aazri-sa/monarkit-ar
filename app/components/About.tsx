import { ChartSpline, RefreshCcw, Settings, Shield, ShieldCheck, Sparkles, Store } from "lucide-react";

const features = [
  {
    icon: <Settings />,
    title: "حلول مخصصة",
    description: "نقدم حلول رقمية مصممة خصيصًا لتلبية احتياجات عملك",
  },
  {
    icon: <ShieldCheck />,
    title: "خبرة تقنية موثوقة",
    description: "فريق متخصص يمتلك خبرة في أحدث تقنيات الويب و تكنولوجيا المعلومات لضمان نتائج دقيقة ومستدامة.",
  },
  {
    icon: <ChartSpline />,
    title: "قابلية التطور",
    description: "حلول مرنة تتكيف مع نمو شركتك، مهما زاد عدد المستخدمين أو حجم البيانات.",
  },
  {
    icon: <RefreshCcw />,
    title: "الدعم المستمر",
    description: "نقدم دعمًا قبل وأثناء وبعد الإطلاق لضمان أداء واستقرار منصتك الرقمية.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" dir="rtl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[var(--primary)] text-center">
            من نحن؟
          </h2>
          <p className="text-2xl text-[var(--primary)] font-semibold mb-4 text-center">
           من الفكرة إلى الإنطلاق        
           </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed text-center">
           هل تديرون مشاريع رقمية معقدة؟ هل تبحثون عن فريق يفهم تحديات أعمالكم، يحترم ميزانياتكم ومواعيدكم النهائية، ويتعامل بكفاءة مع زيادة أعداد المستخدمين ويضمن حماية بياناتكم الحساسة؟
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--pink)] to-pink-300 flex items-center justify-center mb-4 text-2xl text-white">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-right" dir="rtl">{feature.title}</h3>
              <p className="text-gray-600 text-right" dir="rtl">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white text-center shadow-xl" dir="rtl">
          <h3 className="text-3xl font-bold mb-4">مون أرك أي تي هي شريككم الأمثل !</h3>
          <p className="text-xl">
           <br /> نحن وجهتكم الشاملة في مراكش، نتحدث لغتكم ونعرف تمامًا متطلباتكم الأوروبية والدولية.
           <br /> من مرحلة الابتكار إلى التطوير، مرورًا بالنشر وصولاً إلى تدريب المستخدمين، نحن ندير كل جانب من جوانب مشروعكم بكل احترافية.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
