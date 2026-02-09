const stats = [
  { number: "+500", label: "مشروع تم تسليمه بنجاح" },
  { number: "+300", label: "عميل راضٍ عن خدماتنا" },
  { number: "99%", label: "نسبة رضا العملاء" },
  { number: "4.7/5", label: "تقييمنا على غوغل" },
];

const Stats = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[var(--primary)]">
          نتائجنا بالأرقام
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-5xl font-bold text-[var(--secondary)] mb-3">
                {stat.number}
              </div>
              <div className="text-gray-600 text-lg" dir="rtl">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
