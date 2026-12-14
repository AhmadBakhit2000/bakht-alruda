import type { L } from "./universityData";
const t = (ar: string, en: string): L => ({ ar, en });

export type AdminGroup = "deanships" | "administrations" | "portals";

export interface AdminUnit {
  id: string;
  group: AdminGroup;
  name: L;
  summary: L;
  sections?: L[];
  externalUrl?: string;
}

export const adminGroups: { id: AdminGroup | "all"; label: L }[] = [
  { id: "all", label: t("الكل", "All") },
  { id: "deanships", label: t("العمادات والأمانات", "Deanships & Secretariats") },
  { id: "administrations", label: t("الإدارات والمراكز", "Administrations & Centers") },
  { id: "portals", label: t("الأنظمة والمنصات الإلكترونية", "Electronic Portals") },
];

export const adminUnits: AdminUnit[] = [
  {
    id: "academic-affairs",
    group: "deanships",
    name: t("أمانة الشؤون العلمية", "Academic Affairs Secretariat"),
    summary: t(
      "الجهة المسؤولة عن تنظيم الشؤون الأكاديمية والقبول والتسجيل والامتحانات ومنح الدرجات العلمية.",
      "Responsible for regulating academic affairs, admissions, registration, examinations, and awarding degrees."
    ),
    sections: [
      t("قسم القبول والتسجيل", "Admissions & Registration"),
      t("قسم النتائج والشهادات", "Results & Certificates"),
      t("شؤون الأساتذة والتدريب", "Faculty Affairs & Training"),
      t("سكرتارية مجلس الأساتذة", "Academic Council Secretariat"),
    ],
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "deputy-academic",
    group: "deanships",
    name: t("مكتب نائب المدير للشؤون العلمية", "Office of the Deputy Vice-Chancellor for Academic Affairs"),
    summary: t(
      "الإشراف المباشر على الأداء الأكاديمي للكليات وتطوير المناهج والخطط الدراسية والبحث العلمي.",
      "Direct supervision of faculties' academic performance, curriculum development, study plans, and scientific research."
    ),
  },
  {
    id: "student-affairs",
    group: "deanships",
    name: t("عمادة شؤون الطلاب", "Deanship of Student Affairs"),
    summary: t(
      "رعاية الطلاب اجتماعياً وثقافياً ورياضياً، والإشراف على الإرشاد الطلابي والأنشطة اللاصفية.",
      "Supporting students socially, culturally, and athletically, and overseeing student counseling and extracurricular activities."
    ),
    sections: [
      t("النشاط الثقافي والرياضي", "Cultural & Sports Activities"),
      t("الإرشاد والرعاية الاجتماعية", "Counseling & Social Welfare"),
      t("اتحاد الطلاب والجمعيات العلمية", "Student Union & Scientific Societies"),
    ],
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "distance-learning",
    group: "deanships",
    name: t("عمادة التعليم عن بُعد والتعليم الإلكتروني", "Deanship of Distance & E-Learning"),
    summary: t(
      "توفير برامج التعليم المفتوح والرقمي، وإدارة منصات المحاضرات التفاعلية منخفضة البيانات.",
      "Providing open and digital education programmes, and managing low-bandwidth interactive lecture platforms."
    ),
  },
  {
    id: "libraries",
    group: "deanships",
    name: t("عمادة المكتبات", "Deanship of Libraries"),
    summary: t(
      "إدارة المكتبة المركزية ومكتبات الكليات وتوفير المراجع العلمية وقواعد البيانات الرقمية للباحثين.",
      "Managing the Central Library and faculty libraries, providing scientific references and digital databases for researchers."
    ),
  },
  {
    id: "quality",
    group: "deanships",
    name: t("عمادة التطوير والجودة والتقويم الذاتي", "Deanship of Development, Quality & Self-Evaluation"),
    summary: t(
      "نشر ثقافة الجودة وتطبيق معايير الاعتماد الأكاديمي والمؤسسي في كافة كليات ووحدات الجامعة.",
      "Promoting a culture of quality and applying academic and institutional accreditation standards across all faculties."
    ),
  },
  {
    id: "agent-office",
    group: "administrations",
    name: t("مكتب وكيل الجامعة", "Office of the University Principal (Agent)"),
    summary: t(
      "الإشراف العام على الشؤون الإدارية والمالية، الميزانية، المرافق الجامعية، والإنشاءات.",
      "General supervision of administrative and financial affairs, budgeting, university facilities, and construction."
    ),
  },
  {
    id: "hr",
    group: "administrations",
    name: t("إدارة الشؤون الإدارية والموارد البشرية", "Administration & Human Resources"),
    summary: t(
      "تنظيم شؤون العاملين بالجامعة من أعضاء هيئة تدريس وموظفين وتقنيين وعمال.",
      "Managing affairs of university personnel including faculty members, administrative staff, technicians, and workers."
    ),
    sections: [
      t("قسم هيئة التدريس", "Faculty Members Section"),
      t("قسم الموظفين والتقنيين", "Staff & Technicians Section"),
      t("الأرشيف وفوائد ما بعد الخدمة", "Archives & Post-Service Benefits"),
      t("قسم الحاسب الآلي والطباعة", "Computing & Printing Section"),
    ],
  },
  {
    id: "finance",
    group: "administrations",
    name: t("إدارة الشؤون المالية", "Financial Affairs Administration"),
    summary: t(
      "إعداد الموازنة العامة للجامعة، الحسابات، المشتريات، والرقابة المالية.",
      "Preparing the university's general budget, accounting, procurement, and financial auditing."
    ),
  },
  {
    id: "citc",
    group: "administrations",
    name: t("مركز تقانة المعلومات والاتصالات", "Information & Communication Technology Center (CITC)"),
    summary: t(
      "تطوير البنية التحتية الرقمية، إدارة الشبكات، البريد الجامعي، والأنظمة الإلكترونية للجامعة.",
      "Developing digital infrastructure, managing networks, university email, and electronic systems."
    ),
  },
  {
    id: "research",
    group: "administrations",
    name: t("إدارة البحث العلمي والعلاقات الخارجية", "Scientific Research & External Relations"),
    summary: t(
      "دعم المشاريع البحثية والنشر العلمي، وبناء الشراكات والاتفاقيات مع الجامعات والمؤسسات الإقليمية والدولية.",
      "Supporting research projects and scientific publishing, and building partnerships with regional and international institutions."
    ),
  },
  {
    id: "training",
    group: "administrations",
    name: t("إدارة التدريب", "Training Administration"),
    summary: t(
      "تأهيل وتطوير قدرات الكوادر الأكاديمية والإدارية والتقنية عبر برامج تدريبية متخصصة.",
      "Building and developing the capacities of academic, administrative, and technical staff through specialized programmes."
    ),
  },
  {
    id: "pr-media",
    group: "administrations",
    name: t("وحدة العلاقات العامة والإعلام", "Public Relations & Media Unit"),
    summary: t(
      "توثيق فعاليات الجامعة، التواصل الإعلامي، وتنظيم المؤتمرات والمراسم الرسمية.",
      "Documenting university events, media communication, and organizing conferences and official ceremonies."
    ),
  },
  {
    id: "guard",
    group: "administrations",
    name: t("إدارة الحرس الجامعي", "University Guard Administration"),
    summary: t(
      "حفظ الأمن والسلامة داخل الحرم الجامعي والداخليات وحماية ممتلكات الجامعة.",
      "Maintaining security and safety within campuses and dormitories, and protecting university property."
    ),
  },
  {
    id: "friends",
    group: "administrations",
    name: t("رابطة أصدقاء الجامعة", "University Friends Association"),
    summary: t(
      "تعزيز التواصل بين الجامعة والمجتمع المحلي والخريجين لدعم مشاريع التنمية والتطوير بالجامعة.",
      "Strengthening ties between the university, local community, and alumni to support development projects."
    ),
  },
  {
    id: "moodle-lms",
    group: "portals",
    name: t("نظام إدارة التعلم الإلكتروني (Moodle)", "Moodle E-Learning System"),
    summary: t(
      "المنصة الرسمية للمحاضرات والمقررات الدراسية والاختبارات لطلاب الجامعة.",
      "The official platform for lectures, study courses, and quizzes."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "online-results",
    group: "portals",
    name: t("بوابة النتائج الإلكترونية", "Online Exam Results Portal"),
    summary: t(
      "النظام المباشر لاستخراج نتائج الفصول الدراسية بالرقم الجامعي.",
      "Direct system for retrieving semester exam results using student ID."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "scientific-journal",
    group: "portals",
    name: t("مجلة جامعة بخت الرضا العلمية", "Bakht Alruda Scientific Journal"),
    summary: t(
      "البوابة الرسمية للمجلة العلمية المحكمة ونشر الأبحاث الأكاديمية.",
      "Official portal for the peer-reviewed scientific journal."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "graduate-portal",
    group: "portals",
    name: t("بوابة الدراسات العليا", "Graduate Studies Portal"),
    summary: t(
      "النظام الإلكتروني لبرامج الماجستير والدكتوراه والدبلوم العالي.",
      "Electronic portal for Master's, PhD, and Higher Diploma programmes."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "academic-portal",
    group: "portals",
    name: t("بوابة الشؤون العلمية", "Academic Affairs Portal"),
    summary: t(
      "النظام الإلكتروني للقبول والتسجيل وشؤون الطلاب الأكاديمية.",
      "Electronic system for admissions, registration, and academic affairs."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "dos-portal",
    group: "portals",
    name: t("نظام عمادة شؤون الطلاب", "Deanship of Student Affairs System"),
    summary: t(
      "البوابة الخدمية لعمادة شؤون الطلاب والأنشطة والرعاية الطلابية.",
      "Service portal for the Deanship of Student Affairs."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "university-mag",
    group: "portals",
    name: t("مجلة ونشرات الجامعة", "University Magazine & Bulletins"),
    summary: t(
      "الأرشيف الرقمي لمجلة الجامعة والإصدارات الثقافية والإعلامية.",
      "Digital archive of the university magazine and cultural publications."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
  {
    id: "inventory-system",
    group: "portals",
    name: t("نظام المخازن والعهدة (للموظفين)", "Inventory System (Staff Only)"),
    summary: t(
      "النظام الداخلي لإدارة المخازن والممتلكات الجامعية.",
      "Internal system for managing university inventory and assets."
    ),
    externalUrl: "https://uofb.edu.sd",
  },
];
