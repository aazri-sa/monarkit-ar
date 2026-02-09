import { ChartSpline, Shield, Sparkles, Store } from "lucide-react";

const features = [
  {
    icon: <Sparkles />,
    title: "من الفكرة إلى الإطلاق",
    description: "ندير كل شيء من توليد الأفكار حتى استقبال المستخدمين النهائيين",
  },
  {
    icon: <Shield />,
    title: "حماية البيانات",
    description: "نحمي بياناتك الحساسة بأحدث معايير الأمان",
  },
  {
    icon: <ChartSpline />,
    title: "أداء عالي",
    description: "نتعامل بكفاءة مع زيادة عدد المستخدمين",
  },
  {
    icon: <Store />,
    title: "فهم السوق",
    description: "نتحدث لغتك ونفهم خصوصيات السوق الأوروبية والدولية",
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
           من الفكرة إلى الإطلاق، نحن نعتني بكل تفاصيل مشروعكم!          
           </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed text-center">
            هل تديرون مشاريع رقمية معقدة؟ هل تبحثون عن فريق يفهم تحديات أعمالكم، يحترم ميزانياتكم ومواعيدكم النهائية، ويتعامل بكفاءة مع زيادة أعداد المستخدمين ويضمن حماية بياناتكم الحساسة؟
مونارك آي تي،هي شريككم الأمثل!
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
          <h3 className="text-3xl font-bold mb-4">مع مونارك آي تي، ستجد كل ذلك وأكثر!</h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            نحن وجهتكم الشاملة في مراكش، نتحدث لغتكم ونعرف تمامًا متطلباتكم الأوروبية والدولية.
 من مرحلة الابتكار إلى التطوير، مرورًا بالنشر وصولاً إلى تدريب المستخدمين، نحن ندير كل جانب من جوانب مشروعكم بكل احترافية.

          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
