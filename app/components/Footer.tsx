import { MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-16">
            <div className="max-w-8xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    <div className="justify-center" dir="rtl">
                        <h3 className="text-2xl font-bold mb-4 flex justify-center">
                            <img src="/ar/medias/logo-footer-white.svg" alt="Logo" className="w-30 h-20 flex justify-center" />
                        </h3>
                        <div className="flex gap-4 py-4 justify-center">
                            <a href="https://www.facebook.com/Monarkit.net" target='_blank' aria-label="Facebook" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="14" height="14" viewBox="0 0 14 14"><svg width="14" height="15" viewBox="0 0 14 15" fill="none" x="0" y="-1">
                                    <path d="M14.001 0.779816C13.9943 0.567598 13.9045 0.366443 13.751 0.219757C13.5968 0.0944084 13.4088 0.0180919 13.211 3.06527e-05H0.780988C0.569926 -0.00177921 0.366096 0.0766159 0.210981 0.219757C0.140396 0.294375 0.0854551 0.382373 0.04939 0.478546C0.0133249 0.57472 -0.00312699 0.677185 0.000989143 0.779816V13.2198C-0.00429201 13.3225 0.0116146 13.4257 0.0477421 13.522C0.0838695 13.6183 0.139436 13.7059 0.210981 13.7798C0.282243 13.8584 0.370917 13.9193 0.469892 13.9576C0.568866 13.9958 0.675402 14.0104 0.780988 14H7.46098V8.56009H5.62098V6.46976H7.43098V4.91019C7.3949 4.54133 7.43999 4.16895 7.56306 3.81937C7.68613 3.46978 7.88419 3.15117 8.14338 2.88626C8.40257 2.62135 8.71658 2.41634 9.0634 2.28568C9.41021 2.15501 9.78143 2.10189 10.151 2.12991C10.781 2.12991 11.341 2.12997 11.781 2.18997V4.10013H10.651C10.4989 4.07918 10.344 4.09356 10.1983 4.14212C10.0526 4.19068 9.92011 4.27188 9.81099 4.37991C9.66293 4.60047 9.5958 4.86547 9.62098 5.12991V6.46976H11.721L11.431 8.56009H9.62098V14H13.181C13.286 14.0048 13.3909 13.9876 13.4891 13.9497C13.5872 13.9119 13.6764 13.8539 13.751 13.7798C13.8864 13.6239 13.9641 13.4261 13.971 13.2198L14.001 0.779816Z" fill="#F27A9E" />
                                </svg></svg>
                            </a>
                            <a href="https://x.com/MONARK_IT" target='_blank' aria-label="Twitter" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 40 40" fill="none">
                                    <path d="M37.1271 35.9194L23.7242 16.8914L38.5817 0H35.1828L32.2732 3.29187L22.2086 14.7394L12.6214 1.128L11.8271 0H0.046131L2.91939 4.08029L15.667 22.1803L0 39.9997H3.39888L17.182 24.33L27.4244 38.873L28.2191 40H40L37.1267 35.9197L37.1271 35.9194ZM29.6195 37.3955L18.9784 22.2869L17.4631 20.1362L5.11516 2.60415H10.4266L20.4125 16.7825L21.9277 18.9332L34.931 37.3952H29.6195V37.3955Z" fill="#F27A9E" />
                                </svg>
                            </a>
                            <a href="https://www.linkedin.com/company/monarkit" target='_blank' aria-label="LinkedIn" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                                    <path d="M7.83032 5.92995C8.03032 5.70995 8.19032 5.48958 8.39032 5.29958C8.68245 5.01506 9.02833 4.79173 9.40778 4.64236C9.78722 4.49298 10.1926 4.42092 10.6003 4.42995C11.0658 4.42601 11.5297 4.48308 11.9803 4.59988C12.4523 4.72653 12.8806 4.97979 13.219 5.3323C13.5574 5.68481 13.793 6.12315 13.9003 6.59988C14.0963 7.35703 14.1838 8.13796 14.1603 8.9197V13.8596C14.1603 14.0096 14.1603 14.0496 13.9603 14.0496H11.4203C11.2703 14.0496 11.2403 14.0499 11.2403 13.8699V9.1697C11.2493 8.77504 11.2021 8.38119 11.1003 7.99978C11.0283 7.68349 10.8407 7.40551 10.5742 7.22048C10.3078 7.03546 9.98182 6.95676 9.66031 6.99978C9.44669 6.98751 9.23282 7.01916 9.03183 7.09255C8.83084 7.16594 8.64697 7.27951 8.49152 7.42654C8.33606 7.57356 8.21231 7.75094 8.12784 7.94753C8.04337 8.14413 7.99998 8.35563 8.00034 8.5696C7.98541 8.81604 7.98541 9.0634 8.00034 9.30984V13.8797C8.00034 14.0297 8.00033 14.0696 7.81033 14.0696H5.25034C5.11034 14.0696 5.07031 14.0697 5.07031 13.8997V4.84988C5.07031 4.69988 5.12031 4.65993 5.26031 4.65993H7.69031C7.84031 4.65993 7.88031 4.70988 7.88031 4.84988C7.83031 5.20988 7.83032 5.56995 7.83032 5.92995Z" fill="#F27A9E" />
                                    <path d="M3.17218 9.37988C3.17218 10.8699 3.17218 12.3799 3.17218 13.8599C3.17218 14.0299 3.17219 14.0798 2.96219 14.0698C2.11219 14.0698 1.26217 14.0698 0.41217 14.0698C0.28217 14.0698 0.242188 14.0699 0.242188 13.8999V4.83008C0.242188 4.71008 0.242191 4.66016 0.402191 4.66016H2.98218C3.15218 4.66016 3.17218 4.73012 3.17218 4.87012V9.37988Z" fill="#F27A9E" />
                                    <path d="M3.39998 1.68997C3.40195 2.02704 3.30366 2.35712 3.11763 2.63821C2.93159 2.9193 2.66622 3.13868 2.35518 3.26858C2.04414 3.39849 1.7015 3.43298 1.3708 3.36771C1.0401 3.30243 0.736257 3.14023 0.497907 2.90188C0.259557 2.66354 0.0974538 2.36002 0.0321781 2.02933C-0.0330976 1.69863 0.00142302 1.35599 0.13133 1.04495C0.261236 0.733912 0.480671 0.468291 0.761762 0.282256C1.04285 0.0962203 1.3729 -0.00194773 1.70997 2.92836e-05C2.15738 0.00265343 2.58571 0.181707 2.90208 0.498076C3.21845 0.814446 3.39735 1.24256 3.39998 1.68997Z" fill="#F27A9E" />
                                </svg>
                            </a>
                            <a href="https://www.instagram.com/monarkit_net/" target='_blank' aria-label="Instagram" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M12.47 11.1001C12.6207 10.5488 12.7046 9.98146 12.72 9.41016C12.72 8.97016 12.72 8.32022 12.72 7.47021V6.47021C12.72 5.63021 12.72 4.97027 12.72 4.53027C12.7052 3.9622 12.6212 3.39787 12.47 2.8501C12.3536 2.5438 12.1742 2.26527 11.9434 2.03271C11.7125 1.80016 11.4354 1.61866 11.13 1.5C10.5768 1.35855 10.0105 1.27477 9.44 1.25C8.97 1.25 8.32001 1.25 7.51001 1.25H6.51001C5.66001 1.25 5.01001 1.25 4.57001 1.25C3.99955 1.27477 3.4332 1.35855 2.88 1.5C2.57195 1.61411 2.29249 1.79419 2.06107 2.02734C1.82964 2.26049 1.65183 2.54121 1.54001 2.8501C1.37339 3.3945 1.28912 3.96094 1.29001 4.53027C1.29001 5.00027 1.29001 5.66021 1.29001 6.47021V7.47021C1.29001 8.32022 1.29001 8.97016 1.29001 9.41016C1.29019 9.98269 1.37443 10.552 1.54001 11.1001C1.65536 11.4058 1.83453 11.6835 2.06558 11.9146C2.29664 12.1456 2.57428 12.3246 2.88 12.4399C3.42788 12.6064 3.99741 12.6906 4.57001 12.6899C5.01001 12.6899 5.66001 12.6899 6.51001 12.6899H7.51001C8.35001 12.6899 9.01 12.6899 9.44 12.6899C10.0126 12.6906 10.5821 12.6064 11.13 12.4399C11.4338 12.3213 11.7098 12.1413 11.9404 11.9106C12.171 11.68 12.3514 11.4039 12.47 11.1001ZM13.97 4.1001C13.97 4.6901 13.97 5.66 13.97 7C13.97 8.34 13.97 9.34994 13.9 9.93994C13.8778 10.4581 13.7939 10.972 13.65 11.4702C13.4654 11.9888 13.1683 12.4599 12.78 12.8501C12.3918 13.2189 11.9324 13.5046 11.43 13.6899C10.9269 13.8608 10.4011 13.9554 9.87 13.9702C9.27999 13.9702 8.31 13.9702 6.97 13.9702C5.63 13.9702 4.62 13.9702 4.03 13.9702C3.50531 13.9616 2.98668 13.8564 2.5 13.6602C1.98164 13.5049 1.50829 13.227 1.12 12.8501C0.744318 12.4556 0.457849 11.9851 0.279999 11.4702C0.11078 10.9771 0.0164005 10.4611 0 9.93994C0 9.34994 0 8.38 0 7C0 5.62 0 4.6901 0 4.1001C0.0157007 3.56585 0.110046 3.03701 0.279999 2.53027C0.462923 2.02964 0.749116 1.57275 1.12 1.18994C1.50959 0.798577 1.98082 0.498205 2.5 0.310059C3.00001 0.174168 3.51274 0.0903882 4.03 0.0600586C4.62 0.0600586 5.59 0 6.97 0C8.35 0 9.27999 5.85951e-05 9.87 0.0600586C10.3971 0.0905829 10.9198 0.174342 11.43 0.310059C11.9365 0.505945 12.3964 0.805592 12.78 1.18994C13.1631 1.56873 13.4599 2.02616 13.65 2.53027C13.8028 3.03292 13.9099 3.54839 13.97 4.07031V4.1001ZM11.6 3.25C11.5928 3.02911 11.5037 2.81896 11.35 2.66016C11.1902 2.50805 10.9805 2.4192 10.76 2.41016C10.6482 2.40813 10.5371 2.42914 10.4338 2.47217C10.3306 2.5152 10.2373 2.57931 10.16 2.66016C10.0784 2.73478 10.0138 2.82593 9.9707 2.92773C9.92756 3.02954 9.90687 3.13947 9.91 3.25C9.90089 3.36269 9.91883 3.4762 9.96231 3.58057C10.0058 3.68493 10.0736 3.77722 10.16 3.8501C10.2344 3.93469 10.3271 4.00111 10.4311 4.04443C10.5351 4.08776 10.6476 4.10684 10.76 4.1001C10.8661 4.10293 10.9715 4.08184 11.0684 4.03857C11.1653 3.99531 11.2513 3.93097 11.32 3.8501C11.4961 3.68447 11.6062 3.46078 11.63 3.22021L11.6 3.25ZM7.01001 9.3501C7.3139 9.34676 7.61398 9.28215 7.89233 9.16016C8.17069 9.03816 8.42159 8.86133 8.63 8.64014C8.85104 8.42429 9.02613 8.16614 9.14471 7.88086C9.2633 7.59558 9.32292 7.28891 9.32001 6.97998C9.31478 6.36099 9.06658 5.76876 8.62888 5.33105C8.19117 4.89335 7.599 4.64536 6.98001 4.64014C6.67108 4.63723 6.36475 4.69685 6.07947 4.81543C5.79419 4.93401 5.53585 5.10904 5.32001 5.33008C5.09783 5.54297 4.92191 5.79961 4.80319 6.0835C4.68448 6.36738 4.62552 6.67231 4.63 6.97998C4.63264 7.60243 4.88106 8.19902 5.3212 8.63916C5.76134 9.0793 6.35756 9.32745 6.98001 9.33008L7.01001 9.3501ZM7.01001 3.41016C7.63603 3.42394 8.24838 3.59595 8.79001 3.91016C9.3428 4.21278 9.79738 4.66742 10.1 5.22021C10.4273 5.76174 10.6003 6.38238 10.6003 7.01514C10.6003 7.6479 10.4273 8.26854 10.1 8.81006C9.79756 9.36554 9.34317 9.82371 8.79001 10.1304C8.24625 10.4357 7.63364 10.5972 7.01001 10.6001C6.37306 10.6023 5.74626 10.4407 5.19 10.1304C4.63684 9.82371 4.18245 9.36554 3.88 8.81006C3.57161 8.26207 3.40961 7.64394 3.40961 7.01514C3.40961 6.38633 3.57161 5.76821 3.88 5.22021C4.18263 4.66742 4.63721 4.21278 5.19 3.91016C5.74109 3.58013 6.3679 3.39781 7.01001 3.38037V3.41016Z" fill="#F27A9E" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="text-right" dir="rtl">
                        <h4 className="text-lg font-bold mb-4">اتصل بنا</h4>
                        <ul className="space-y-2">
                            <li><p className="text-gray-400 hover:text-white transition-colors"><a href='mailto:contact@monarkit.net'>contact@monarkit.net</a></p></li>
                            <li><p className="text-gray-400 hover:text-white transition-colors"><a href="tel:+33972561256" dir="ltr">+(33) 972561256</a></p></li>
                            <li><p className="text-gray-400 hover:text-white transition-colors"><a href='tel:+212808503103' dir="ltr">+(212) 808503103</a></p></li>
                            <li><p className="text-gray-400 hover:text-white transition-colors"><a href="tel:+212666778023" dir="ltr">+(212) 666778023</a></p></li>
                            <li><p className="text-gray-400 hover:text-white transition-colors flex align-center" dir='rtl'>📍 مركز بيرجيس، الطابق الخامس، المكتب 18، مراكش</p></li>
                            <li><p className="text-gray-400 hover:text-white transition-colors flex align-center">📍 الوحدة 210-88، الطابق الثاني، مبنى Tech2، واحة قطر للعلوم والتكنولوجيا – الدوحة</p></li>
                        </ul>
                    </div>

                    <div className="text-right" dir="rtl">
                        <h4 className="text-lg font-bold mb-4">خدماتنا</h4>
                        <ul className="space-y-2">
                            <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">تطبيقات ويب</Link></li>
                            <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">تطبيقات محمولة</Link></li>
                            <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">ذكاء اصطناعي</Link></li>
                            <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">مواقع ويب</Link></li>
                            <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">تجارة إلكترونية</Link></li>
                            {/* <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">استشارات تقنية</Link></li> */}
                        </ul>
                    </div>

                    <div className="text-right" dir="rtl">
                        <h4 className="text-lg font-bold mb-4">الشركة</h4>
                        <ul className="space-y-2">
                            <li><Link href="#about" className="text-gray-400 hover:text-white transition-colors">من نحن</Link></li>
                            <li><Link href="#why-us" className="text-gray-400 hover:text-white transition-colors">لماذا نحن</Link></li>
                            <li><Link href="#contact" className="text-gray-400 hover:text-white transition-colors">تواصل معنا</Link></li>
                            {/* <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">مشاريعنا</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">شهادات العملاء</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">التوظيف</Link></li> */}
                        </ul>
                    </div>

                    <div className="text-right" dir="rtl">
                        <h4 className="text-lg font-bold mb-4">موارد</h4>
                        <ul className="space-y-2">
                            <li><Link href="https://www.monarkit.qa/" target='_blank' className="text-gray-400 hover:text-white transition-colors">مونارك لتقنية المعلومات الخليج</Link></li>
                            <li><Link href="https://integration.monarkit.net/" target='_blank' className="text-gray-400 hover:text-white transition-colors">الشراكة مع ZOHO</Link></li>
                            <li><Link href="https://app-estimator.com/" target="_blank" className="text-gray-400 hover:text-white transition-colors">تقدير المشروع</Link></li>
                            <li><Link href="https://www.cbi.eu/projects/morocco-ito/" target="_blank" className="text-gray-400 hover:text-white transition-colors" rel="nofollow">مشروع ITO المغرب - CBI</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center" dir="rtl">
                    <p className="text-gray-400 mb-2 text-center">© {currentYear} مونارك آي تي. جميع الحقوق محفوظة</p>
                </div>
            </div>
        </footer>
    );
}
