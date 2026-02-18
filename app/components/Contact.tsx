'use client';

import { Mail, MapPinned, Phone } from "lucide-react";
import { useState, FormEvent, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: 'success' | 'error' | null;
        message: string;
    }>({ type: null, message: '' });
    const recaptchaRef = useRef<ReCAPTCHA>(null);
    const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: '' });

        // Store form reference before async operations
        const form = e.currentTarget;

        // Get reCAPTCHA token
        const recaptchaToken = await recaptchaRef.current?.executeAsync();
        recaptchaRef.current?.reset();

        if (!recaptchaToken) {
            setSubmitStatus({
                type: 'error',
                message: 'الرجاء التحقق من أنك لست روبوت',
            });
            setIsSubmitting(false);
            return;
        }

        const formData = new FormData(form);
        const data = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            project: formData.get('project') as string,
            message: formData.get('message') as string,
            recaptchaToken,
        };

        try {
            const response = await fetch('ar/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                setSubmitStatus({
                    type: 'success',
                    message: result.message || 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
                });
                form.reset();
            } else {
                setSubmitStatus({
                    type: 'error',
                    message: result.error || 'حدث خطأ أثناء إرسال الرسالة.',
                });
            }
        } catch (error) {
            setSubmitStatus({
                type: 'error',
                message: 'حدث خطأ في الاتصال. الرجاء المحاولة مرة أخرى.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="container max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="text-right" dir="rtl">
                        <h2 className="text-4xl md:text-3xl font-bold mb-6 text-[var(--primary)]">
                            احصل على تقدير لمشروعك في دقائق!
                        </h2>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            تطبيق محمول، ويب أو موقع ويب: أداتنا الذكية توفر تقديراً واقعياً لمشروعك، بناءً على 14 عامًا من خبرتنا.
                        </p>

                        <div className="space-y-6 mb-8">
                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl">
                                <div className="text-3xl text-[var(--pink)]"><Mail /></div>
                                <div className="text-right flex-1">
                                    <h4 className="font-semibold text-lg mb-1">البريد الإلكتروني</h4>
                                    <a href="mailto:contact@monarkit.net" className="text-[var(--primary)] hover:underline">
                                        contact@monarkit.net
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl">
                                <div className="text-3xl text-[var(--pink)]"><Phone /></div>
                                <div className="text-right flex-1">
                                    <h4 className="font-semibold text-lg mb-1">الهاتف</h4>
                                    <a href="tel:+33972561256" className="text-[var(--primary)] hover:underline" dir="ltr">
                                        +(33) 972561256
                                    </a> {" / "}
                                    <a href="tel:+212808503103" className="text-[var(--primary)] hover:underline" dir="ltr">
                                        +(212) 808503103
                                    </a>{" / "}
                                    <a href="tel:+212666778023" className="text-[var(--primary)] hover:underline" dir="ltr">
                                        +(212) 666778023
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 bg-white p-4 rounded-xl">
                                <div className="text-3xl text-[var(--pink)]"><MapPinned /></div>
                                <div className="text-right flex-1">
                                    <h4 className="font-semibold text-lg mb-1">العنوان</h4>
                                    <p className="text-gray-600 mb-2">- مركز الأعمال بيرجيس
                                        العمارة 3 بيرجيس، المكتب 18، شارع مولاي عبد الله
                                        <br /> مراكش - المغرب</p>
                                    <p className="text-gray-600">
                                       - الوحدة 210-88، الطابق الثاني، مبنى Tech2، واحة قطر للعلوم والتكنولوجيا – الدوحة
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl mb-8">
                            <h3 className="text-2xl font-bold mb-4 text-right">نضمن لك:</h3>
                            <ul className="space-y-3 text-right">
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--pink)] font-bold">✓</span>
                                    <span>احترام الميزانية والمواعيد النهائية</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--pink)] font-bold">✓</span>
                                    <span>شفافية كاملة في جميع مراحل المشروع</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--pink)] font-bold">✓</span>
                                    <span>جودة عالية وأفضل الممارسات</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--pink)] font-bold">✓</span>
                                    <span>دعم مستمر وصيانة طويلة الأمد</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--pink)] font-bold">✓</span>
                                    <span>قابلية التوسع والأمان</span>
                                </li>
                            </ul>
                        </div>

                        <a
                            href="https://app-estimator.com/fr/estimate"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-transparent border border-[#ff6883] p-4 rounded-md text-[#ff6883] inline-block px-8 py-4 text-lg"
                        >
                            ابدأ تقدير مشروعك
                        </a>
                    </div>

                    <div>
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-right" dir="rtl">أو تواصل معنا مباشرة</h3>

                            <form className="space-y-6 mb-6" onSubmit={handleSubmit}>
                                <div className="text-right">
                                    <label htmlFor="name" className="block text-sm font-semibold mb-2">الاسم الكامل</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        placeholder="أدخل اسمك"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                                        dir="rtl"
                                    />
                                </div>

                                <div className="text-right">
                                    <label htmlFor="email" className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        placeholder="example@email.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>

                                <div className="text-right">
                                    <label htmlFor="phone" className="block text-sm font-semibold mb-2">رقم الهاتف</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        placeholder="+212 600 000 000"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                                    />
                                </div>

                                <div className="text-right">
                                    <label htmlFor="project" className="block text-sm font-semibold mb-2">نوع المشروع</label>
                                    <select
                                        id="project"
                                        name="project"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                                        dir="rtl"
                                    >
                                        <option value="">اختر نوع المشروع</option>
                                        <option value="web-app">تطبيق ويب</option>
                                        <option value="mobile-app">تطبيق محمول</option>
                                        <option value="website">موقع ويب</option>
                                        <option value="ai">ذكاء اصطناعي</option>
                                        <option value="ecommerce">تجارة إلكترونية</option>
                                        <option value="consulting">استشارات</option>
                                        <option value="Other">شيء آخر</option>
                                    </select>
                                </div>

                                <div className="text-right">
                                    <label htmlFor="message" className="block text-sm font-semibold mb-2">رسالتك</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        placeholder="أخبرنا عن مشروعك..."
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right resize-none"
                                        dir="rtl"
                                    ></textarea>
                                </div>

                                {/* reCAPTCHA */}
                                <div className="flex justify-center">
                                    <ReCAPTCHA
                                        ref={recaptchaRef}
                                        size="invisible"
                                        sitekey={recaptchaSiteKey}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-[var(--primary)] p-4 rounded-md text-white w-full py-4 text-lg hover:bg-[var(--primary-dark)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                                </button>
                            </form>
                            
                            {submitStatus.type && (
                                <div
                                    className={`mb-6 p-4 rounded-lg text-right ${submitStatus.type === 'success'
                                        ? 'bg-green-50 text-green-800 border border-green-200'
                                        : 'bg-red-50 text-red-800 border border-red-200'
                                        }`}
                                    dir="rtl"
                                >
                                    {submitStatus.message}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
