export type Locale = "ar" | "en";
export type L = Record<Locale, string>;
const t = (ar: string, en: string): L => ({ ar, en });

export const university = {
  name: t("جامعة بخت الرضا", "University of Bakht Alruda"),
  tagline: t("من معهد التربية 1934 إلى جامعة تخدم السودان", "From the 1934 Institute of Education to a university serving Sudan"),
  about: t("بدأت القصة بمعهد التربية في بخت الرضا عام 1934 على يد مستر غريفيث، وتأسست الجامعة رسمياً عام 1997 في مدينة الدويم بولاية النيل الأبيض.", "It began with the Bakht Alruda Institute of Education in 1934, and was officially established as a university in 1997 in Ed Dueim, White Nile State."),
  address: t("الدويم، ولاية النيل الأبيض، السودان", "Ed Dueim, White Nile State, Sudan"),
};

export const nav = [
  {
    label: t("الجامعة", "University"),
    items: [
      { label: t("نبذة وأرقام", "About and figures"), href: "#stats" },
      { label: t("العمادات والإدارات", "Deanships & Administrations"), href: "/administration" },
      { label: t("الأخبار", "News"), href: "#news" },
    ],
  },
  {
    label: t("الأكاديميا", "Academics"),
    items: [
      { label: t("الكليات", "Faculties"), href: "/faculties" },
      { label: t("خدمات الطلاب", "Student services"), href: "#services" },
    ],
  },
];

export type Category = "science" | "health" | "humanities";
export const categories: { id: Category | "all"; label: L }[] = [
  { id: "all", label: t("الكل", "All") },
  { id: "science", label: t("علمية وزراعية وتقنية", "Science, Agriculture & Tech") },
  { id: "health", label: t("طبية وصحية", "Medical & Health") },
  { id: "humanities", label: t("تربوية وإنسانية وقانونية", "Education, Humanities & Law") },
];

export const faculties: { id: string; category: Category; name: L; departments: L[] }[] = [
  {
    id: "med",
    category: "health",
    name: t("الطب والعلوم الصحية", "Medicine and Health Sciences"),
    departments: [
      t("الطب والجراحة", "Medicine and Surgery"),
      t("علوم المختبرات الطبية", "Medical Laboratory Sciences"),
      t("علوم التمريض", "Nursing Sciences"),
      t("طب المجتمع", "Community Medicine"),
    ],
  },
  {
    id: "agr",
    category: "science",
    name: t("الزراعة والموارد الطبيعية", "Agriculture and Natural Resources"),
    departments: [
      t("إنتاج المحاصيل", "Crop Production"),
      t("وقاية المحاصيل", "Crop Protection"),
      t("الإنتاج الحيواني", "Animal Production"),
      t("علوم وتكنولوجيا الأغذية", "Food Science and Technology"),
      t("الهندسة الزراعية", "Agricultural Engineering"),
      t("علوم الغابات والبساتين", "Forestry and Horticulture"),
      t("الاقتصاد الزراعي والإرشاد", "Agricultural Economics and Extension"),
    ],
  },
  {
    id: "edu-sec",
    category: "humanities",
    name: t("التربية - المرحلة الثانوية (بخت الرضا)", "Education - Secondary Level (Bakht Alruda)"),
    departments: [
      t("اللغة العربية والدراسات الإسلامية", "Arabic Language and Islamic Studies"),
      t("اللغة الإنجليزية", "English Language"),
      t("الرياضيات والفيزياء", "Mathematics and Physics"),
      t("الكيمياء والأحياء", "Chemistry and Biology"),
      t("الجغرافيا والتاريخ", "Geography and History"),
      t("العلوم التربوية وعلم النفس", "Educational Sciences and Psychology"),
    ],
  },
  {
    id: "edu-basic",
    category: "humanities",
    name: t("التربية - مرحلة الأساس (مبروكة)", "Education - Basic Level (Mabrouka)"),
    departments: [
      t("العلوم التربوية وطرق التدريس", "Educational Sciences and Teaching Methods"),
      t("اللغات والعلوم الإنسانية", "Languages and Humanities"),
      t("العلوم التطبيقية والرياضيات", "Applied Sciences and Mathematics"),
    ],
  },
  {
    id: "edu-nema",
    category: "humanities",
    name: t("التربية - نعيمة (للطالبات)", "Education - Nema (Women's College)"),
    departments: [
      t("الدراسات الإسلامية", "Islamic Studies"),
      t("اللغة العربية", "Arabic Language"),
      t("العلوم التربوية", "Educational Sciences"),
    ],
  },
  {
    id: "sci",
    category: "science",
    name: t("العلوم", "Science"),
    departments: [
      t("علوم الحاسوب وتقانة المعلومات", "Computer Science and Information Technology"),
      t("الرياضيات والإحصاء", "Mathematics and Statistics"),
      t("الفيزياء", "Physics"),
      t("الكيمياء", "Chemistry"),
      t("علوم الحياة (الأحياء)", "Biological Sciences"),
    ],
  },
  {
    id: "econ",
    category: "humanities",
    name: t("الاقتصاد والعلوم الإدارية", "Economics and Administrative Sciences"),
    departments: [
      t("الاقتصاد", "Economics"),
      t("المحاسبة والتمويل", "Accounting and Finance"),
      t("إدارة الأعمال", "Business Administration"),
      t("دراسات التنمية", "Development Studies"),
    ],
  },
  {
    id: "arts",
    category: "humanities",
    name: t("الآداب", "Arts"),
    departments: [
      t("اللغة العربية", "Arabic Language"),
      t("اللغة الإنجليزية", "English Language"),
      t("الدراسات الإسلامية", "Islamic Studies"),
      t("الجغرافيا", "Geography"),
      t("التاريخ", "History"),
      t("المكتبات والمعلومات", "Library and Information Science"),
    ],
  },
  {
    id: "law",
    category: "humanities",
    name: t("الشريعة والقانون", "Sharia and Law"),
    departments: [
      t("القانون العام", "Public Law"),
      t("القانون الخاص", "Private Law"),
      t("الفقه وأصوله", "Islamic Jurisprudence (Fiqh)"),
      t("الشريعة الإسلامية", "Islamic Sharia"),
    ],
  },
  {
    id: "dev",
    category: "humanities",
    name: t("تنمية المجتمع", "Community Development"),
    departments: [
      t("التنمية الريفية", "Rural Development"),
      t("الأسرة والمجتمع والتغذية", "Family, Society and Nutrition"),
      t("الدراسات البيئية", "Environmental Studies"),
    ],
  },
  {
    id: "grad",
    category: "science",
    name: t("كلية الدراسات العليا", "Faculty of Graduate Studies"),
    departments: [
      t("الدبلوم العالي", "Higher Diploma"),
      t("الماجستير (بالمقررات والبحث)", "Master's Programmes"),
      t("الدكتوراه", "PhD Programmes"),
    ],
  },
];

// أخبار تجريبية للعرض فقط وليست إعلانات رسمية
export const news = [
  { id: 1, date: "2026-12-09", title: t("نجاح باهر لطلاب الدفعة (22) بكلية الطب", "100% pass rate for Batch 22 at the Faculty of Medicine"), body: t("حقق طلاب الدفعة 22 نسبة نجاح 100% في امتحان الجراحة السريري بحضور ممتحنين خارجيين.", "Batch 22 achieved a 100% pass rate in the clinical surgery exam attended by external examiners.") },
  { id: 2, date: "2026-11-24", title: t("إعلان جدول امتحانات نهاية الفصل", "Final examination timetable announced"), body: t("راجع جدول كليتك وتأكد من استخراج بطاقة الامتحان عبر أمانة الشؤون العلمية.", "Check your faculty timetable and confirm your exam card via the Academic Affairs Secretariat.") },
  { id: 3, date: "2026-11-10", title: t("ورشة حول التعليم الإلكتروني منخفض البيانات", "Low-data e-learning workshop"), body: t("تدريب لأعضاء هيئة التدريس على أدوات التعليم الرقمي المناسبة لظروف الاتصال.", "Faculty training on digital teaching tools optimized for low-bandwidth connections.") },
  { id: 4, date: "2026-10-15", title: t("استقبال الطلاب الجدد بكلية التربية مبروكة", "Welcoming new students at Education - Mabrouka"), body: t("نظمت الكلية حفل استقبال طلاب الدفعة (29) بحضور إدارة الجامعة وعمداء الكليات.", "The faculty hosted a welcome ceremony for Batch 29 attended by university leadership.") },
];

export const services = [
  { id: "elearning", label: t("التعليم الإلكتروني", "E-learning"), hint: t("المقررات والمحاضرات", "Courses and lectures") },
  { id: "results", label: t("النتائج", "Results"), hint: t("استعلم بالرقم الجامعي", "Look up by student ID") },
  { id: "calendar", label: t("التقويم الأكاديمي", "Academic calendar"), hint: t("مواعيد الفصول والامتحانات", "Term and exam dates") },
  { id: "apply", label: t("التقديم والقبول", "Admissions"), hint: t("شروط القبول وخطواته", "Requirements and steps") },
] as const;

export const stats = [
  { value: "1934", label: t("تأسيس معهد التربية", "Institute founded") },
  { value: "1997", label: t("تأسيس الجامعة", "University established") },
  { value: "11", label: t("كلية ومعهد أكاديمي", "Faculties & Institutes") },
  { value: "+15,000", label: t("طالب وطالبة", "Enrolled students") },
];

// توحيد الحروف العربية لتسهيل البحث
export const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
