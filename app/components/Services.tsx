import { Bot, Globe, Laptop, ShoppingCart, Smartphone, TabletSmartphone } from "lucide-react";
import { features } from "process";

const services = [
  {
    icon: <Laptop width={40} height={40} />,
    title: "تطبيقات ويب مخصصة",
    description: `هل نظامكم الحالي لا يواكب نمو أعمالكم؟
 هل تضيع فرقكم وقتها بين أدوات وأنظمة متعددة؟
`,
    features: [
      "الحل: بنية تقنية مرنة وقابلة للتوسع تعتمد على تقنيات حديثة وقوية مثل: Symfony، Laravel، React Native، Django، Next.js وNode.js",
      "أتمتة العمليات لتوفير الوقت وتقليل الجهد.",
      "واجهة إدارة سهلة وبسيطة تمنحكم تحكمًا كاملًا واستقلالية تامة.",
      "بنية سحابية قوية عبر AWS وAzure قادرة على استيعاب أي زيادة في الحمل أو عدد المستخدمين.",
      "تكامل شامل يجمع جميع أدواتكم في نظام واحد موحّد.",
    ],
    featuresResult: "النتيجة: فرقكم تركز على تقديم القيمة الحقيقية وتنمية أعمالكم، بدل الانشغال بصيانة الأنظمة.",
    cta: "ابدأ تطبيقك",
    gradient: "from-[var(--pink)] to-pink-300 text-white",
  },
  {
    icon: <Smartphone width={40} height={40} />,
    title: "تطبيقات موبايل مخصصة",
    description: "هل يزيل المستخدمون تطبيقكم بعد أيام قليلة؟ هل الواجهة مربكة؟ هل هناك بطء أو توقف على بعض الأجهزة؟",
    features: [
      "تصميم جذاب وعصري : واجهة تلفت انتباه المستخدم منذ اللحظة الأولى وتحافظ على تفاعله.",
      "تجربة مستخدم سلسة :مسار استخدام مدروس واستراتيجية تفاعل تحفّز المستخدمين على الاستمرار.",
      "النشر على المتاجر : إدارة كاملة لعملية النشر على بلاي ستور  وجوجل بلاي بكل احترافية.",
      "تحديثات وتحسينات مستمرة : لضمان بقاء تطبيقكم محدثًا وقادرًا على المنافسة.",
    ],
    featuresResult: "النتيجة: مستخدمون يحتفظون بالتطبيق، يستخدمونه، ويوصون به.",
    cta: "اطلب استشارتك الآن",
    gradient: "from-[var(--pink)] to-pink-300 text-white",
  },
  {
    icon: <Bot width={40} height={40} />,
    title: "الذكاء الاصطناعي",
    description: "مفتاح تسريع نمو شركتك الناشئة",
    features: [
      "نماذج مخصصة والدردشة الذكية: OpenAI، ChatGPT، DeepSeek",
      "المعالجة الذكية للبيانات: OCR وNLP",
      "وكلاء مستقلون: لإدارة سير العمل المعقد",
      "نماذج ذكاء اصطناعي مخصصة مدربة على بياناتكم",
      "حلول محلية ومفتوحة المصدر: Ollama، LLaMA، Mistral",
    ],
    featuresResult: "",
    cta: "اكتشف حلول الذكاء الاصطناعي",
    gradient: "from-[var(--pink)] to-pink-300 text-white",
  },
  {
    icon: <Globe width={40} height={40} />,
    title: "موقع ويب مخصص",
    description: "هل موقعك لا يولد أي عملاء محتملين مؤهلين؟ زوار يغادرون خلال 10 ثوانٍ؟",
    features: [
      "تصميم احترافي مخصص على فيغما  يعكس الثقة والمصداقية",
      "تقنيات مناسبة لاحتياجاتك: وورب بريس  سريع، Zoho sites ، أو Headless CMS مخصص",
      "تكامل كامل مع CRM لتحويل كل زائر إلى عميل محتمل",
      "تحليلات متقدمة لفهم سلوك الزوار وتحسين نسب التحويل",
      "شات بوت ذكي 24/7 للتفاعل الفوري مع عملائك المحتملين",
    ],
    featuresResult: "النتيجة: موقعك يتحول إلى أفضل مندوب مبيعات لديك.",
    cta: "اجعل موقعك يبيع لك",
    gradient: "from-[var(--pink)] to-pink-300 text-white",
  },
  {
    icon: <ShoppingCart width={40} height={40} />,
    title: "حلول التجارة الإلكترونية",
    description: `هل مبيعاتكم عبر الإنترنت راكدة رغم ارتفاع عدد الزوار؟
 هل تعانون من سلال شراء مهجورة أو إدارة مخزون معقدة؟
 هل يبدو متجركم مشابهًا لبقية المتاجر؟`,
    features: [
      "مسار شراء محسّن يقلل التخلي عن السلة ويزيد التحويلات",
      "تخصيص ذكي للمحتوى ليشاهد كل زائر ما يهمه",
      "أداء قوي ومستقر يتحمل الضغط العالي مثل عروض Black Friday",
      "تصميم مخصص ومميّز يضع متجركم في الصدارة",
      "إدارة مركزية المنتجات والعملاء عبر DAM / PIM وCRM",
    ],
    featuresResult: "النتيجة: مبيعات أعلى، وإدارة تشغيلية أكثر سلاسة وأقل توترًا.",
    cta: "ابدأ بتحسين متجرك الآن",
    gradient: "from-[var(--pink)] to-pink-300 text-white",
  },
];

const Servicess = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--primary)]">
          خدماتنا
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 text-3xl`}>
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3 text-right" dir="rtl">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-lg text-right leading-relaxed" dir="rtl">{service.description}</p>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-right" dir="rtl">
                    <span className="text-[var(--secondary)] font-bold mt-1">✓</span>
                    <p className="text-gray-700 flex-1">{feature}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 mb-6 text-lg text-right leading-relaxed">{service.featuresResult}</p>

              <a href="#contact" className="w-full text-center flex items-center justify-center gap-2 btn p-8 sm:px-10 p-3 sm:py-4 bg-[var(--primary)] text-[#fff] rounded font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-[#0000aa] hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(0,0,204,0.3)] hover:shadow-[0_6px_16px_rgba(0,0,204,0.4)]">
                <span>{service.cta}</span>
                <span>←</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicess;
