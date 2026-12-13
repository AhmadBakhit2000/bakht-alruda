import type { L } from "./universityData";
const t = (ar: string, en: string): L => ({ ar, en });
type Degree = "diploma" | "bachelor" | "postgraduate";

// محتوى تعريفي شامل لجميع كليات جامعة بخت الرضا
export const details: Record<string, { about: L; dean: L; degrees: Degree[] }> = {
  med: {
    about: t(
      "تقدم الكلية برامج الطب والجراحة، علوم المختبرات الطبية، وعلوم التمريض، مع تركيز خاص على التدريب السريري وخدمة الصحة الريفية والمجتمعية.",
      "Offers programmes in Medicine & Surgery, Medical Laboratory Sciences, and Nursing, with a strong focus on clinical training and rural community health."
    ),
    dean: t(
      "مرحباً بكم في كلية الطب والعلوم الصحية. نلتزم بإعداد كوادر طبية وصحية ذات كفاءة عالية وأخلاقيات مهنية رفيعة تخدم الإنسان في كل بقاع السودان.",
      "Welcome to the Faculty of Medicine and Health Sciences. We are committed to training competent, ethical healthcare professionals serving communities across Sudan."
    ),
    degrees: ["bachelor", "postgraduate"],
  },
  agr: {
    about: t(
      "تُعنى الكلية بتطوير العلوم الزراعية والإنتاج الحيواني والغابات وتكنولوجيا الأغذية، وتمنح درجة بكالوريوس الشرف لخدمة القطاع الزراعي في النيل الأبيض والسودان.",
      "Dedicated to advancing agricultural sciences, animal production, forestry, and food technology, awarding Honours degrees to support Sudan's agricultural sector."
    ),
    dean: t(
      "مرحباً بكم. تقع جامعتنا في قلب مشاريع النيل الأبيض الزراعية، ونسعى لتسخير البحث العلمي والتقنيات الحديثة لتحقيق الأمن الغذائي والتنمية المستدامة.",
      "Welcome. Located in the heart of White Nile's agricultural schemes, we harness scientific research and modern technology for food security and sustainable development."
    ),
    degrees: ["diploma", "bachelor", "postgraduate"],
  },
  "edu-sec": {
    about: t(
      "الامتداد التاريخي المباشر لمعهد التربية بخت الرضا (1934)، وتُعد بيت الخبرة الأول في السودان لتأهيل معلمي المرحلة الثانوية وتطوير المناهج التربوية.",
      "The direct historical extension of the 1934 Bakht Alruda Institute of Education, serving as Sudan's premier hub for training secondary school teachers and developing curricula."
    ),
    dean: t(
      "مرحباً بكم في صرح التربية العريق. رسالتنا إعداد معلم مبدع وباحث تربوي يسهم بفاعلية في نهضة التعليم وبناء مجتمع المعرفة.",
      "Welcome to this historic educational landmark. Our mission is to prepare creative teachers and educational researchers who drive national educational progress."
    ),
    degrees: ["diploma", "bachelor", "postgraduate"],
  },
  "edu-basic": {
    about: t(
      "تتخصص الكلية في إعداد وتأهيل معلمي مرحلة التعليم الأساسي (الابتدائي والمتوسط) وفق أحدث نظريات التربية وعلم النفس وطرق التدريس.",
      "Specializes in preparing and qualifying basic education teachers (primary and intermediate levels) using modern pedagogical and psychological methods."
    ),
    dean: t(
      "مرحباً بكم في كلية التربية مبروكة. نؤمن بأن التأسيس السليم في مراحل التعليم الأولى هو حجر الزاوية لبناء جيل واعٍ ومتميز.",
      "Welcome to the Faculty of Education at Mabrouka. We believe a strong foundation in early education is the cornerstone of building an enlightened generation."
    ),
    degrees: ["diploma", "bachelor", "postgraduate"],
  },
  "edu-nema": {
    about: t(
      "كلية متخصصة لتأهيل المعلمات في مجالات اللغة العربية والدراسات الإسلامية والعلوم التربوية، وتلعب دوراً رائداً في دعم تعليم المرأة بالولاية.",
      "A dedicated women's college training female educators in Arabic Language, Islamic Studies, and Educational Sciences, playing a leading role in women's education."
    ),
    dean: t(
      "مرحباً ببناتنا الطالبات. نسعى لتوفير بيئة أكاديمية محفزة تجمع بين الأصالة اللغوية والشرعية والمهارات التربوية الحديثة.",
      "Welcome to our female students. We strive to provide an inspiring academic environment combining linguistic and Islamic heritage with modern teaching skills."
    ),
    degrees: ["bachelor", "postgraduate"],
  },
  sci: {
    about: t(
      "تضم الكلية أقسام العلوم الأساسية والتطبيقية وعلوم الحاسوب، وتهدف إلى ترسيخ البحث العلمي والتقني وتخريج كوادر مؤهلة لسوق العمل.",
      "Comprises basic and applied sciences alongside Computer Science, aiming to foster scientific research and graduate skilled professionals for the modern workforce."
    ),
    dean: t(
      "مرحباً بكم في كلية العلوم. نركز على الجانب التطبيقي والمعملي والتقني لإعداد باحثين ومبرمجين قادرين على مواكبة التطور العلمي المتسارع.",
      "Welcome to the Faculty of Science. We emphasize practical, laboratory, and technical training to prepare researchers and technologists for rapid scientific progress."
    ),
    degrees: ["diploma", "bachelor", "postgraduate"],
  },
  econ: {
    about: t(
      "تقدم برامج متكاملة في الاقتصاد، المحاسبة، إدارة الأعمال، ودراسات التنمية، لرفد المؤسسات المالية والإدارية بكفاءات قيادية مؤهلة.",
      "Offers integrated programmes in Economics, Accounting, Business Administration, and Development Studies to supply financial and administrative institutions with qualified leaders."
    ),
    dean: t(
      "مرحباً بكم. نجمع في برامجنا بين النظريات الاقتصادية الحديثة والتطبيق العملي في الإدارة والمحاسبة لخدمة التنمية الاقتصادية.",
      "Welcome. Our programmes blend modern economic theory with practical applications in management and accounting to drive economic development."
    ),
    degrees: ["diploma", "bachelor", "postgraduate"],
  },
  arts: {
    about: t(
      "تُعنى الكلية بالدراسات الإنسانية واللغوية والاجتماعية، وتمنح درجات البكالوريوس العام ومرتبة الشرف في اللغات والدراسات الإسلامية والجغرافيا والتاريخ.",
      "Focuses on humanities, languages, and social studies, awarding General and Honours Bachelor's degrees in Languages, Islamic Studies, Geography, and History."
    ),
    dean: t(
      "مرحباً بكم في كلية الآداب. نعتز بهويتنا الثقافية واللغوية، ونعمل على تنمية التفكير النقدي والبحث العلمي في العلوم الإنسانية.",
      "Welcome to the Faculty of Arts. We take pride in our cultural and linguistic identity while fostering critical thinking and research in the humanities."
    ),
    degrees: ["bachelor", "postgraduate"],
  },
  law: {
    about: t(
      "تجمع الكلية بين دراسة العلوم الشرعية والقانون الوضعي، وتؤهل الطلاب للعمل في مجالات القضاء والمحاماة والاستشارات القانونية.",
      "Combines the study of Islamic Sharia and positive law, qualifying students for careers in the judiciary, legal practice, and legal consultancy."
    ),
    dean: t(
      "مرحباً بكم في كلية الشريعة والقانون. هدفنا ترسيخ قيم العدالة وسيادة حكم القانون وإعداد قانونيين يجمعون بين التأصيل الشرعي والفقه القانوني.",
      "Welcome to the Faculty of Sharia and Law. Our goal is to uphold justice, the rule of law, and prepare legal professionals grounded in both Sharia and modern jurisprudence."
    ),
    degrees: ["bachelor", "postgraduate"],
  },
  dev: {
    about: t(
      "تجسد الكلية رسالة الجامعة في خدمة المجتمع من خلال برامج التنمية الريفية، علوم الأسرة والتغذية، والدراسات البيئية.",
      "Embodies the university's community service mission through programmes in Rural Development, Family & Nutrition Sciences, and Environmental Studies."
    ),
    dean: t(
      "مرحباً بكم. نعمل بشكل مباشر مع المجتمعات المحلية لتصميم حلول تنموية مستدامة ترتقي بجودة الحياة في الريف والحضر.",
      "Welcome. We work directly with local communities to design sustainable developmental solutions that enhance quality of life in rural and urban areas."
    ),
    degrees: ["diploma", "bachelor"],
  },
  grad: {
    about: t(
      "تشرف الكلية على كافة برامج الدبلوم العالي والماجستير والدكتوراه في مختلف كليات الجامعة، وتوجه البحوث لحل مشكلات المجتمع السوداني.",
      "Oversees all Higher Diploma, Master's, and PhD programmes across the university's faculties, directing research toward solving Sudanese societal challenges."
    ),
    dean: t(
      "مرحباً بالباحثين وطلاب الدراسات العليا. نسعى لتوفير بيئة بحثية رصينة تدعم الابتكار والإنتاج العلمي الرصين.",
      "Welcome researchers and postgraduate students. We strive to provide a rigorous research environment supporting innovation and high-impact scholarly output."
    ),
    degrees: ["postgraduate"],
  },
};

export const degreeNames: Record<Degree, L> = {
  diploma: t("الدبلوم التقني/الوسيط", "Diploma"),
  bachelor: t("البكالوريوس", "Bachelor’s"),
  postgraduate: t("الدراسات العليا", "Postgraduate studies"),
};

export const admission: L[] = [
  t("الشهادة الثانوية السودانية أو ما يعادلها، بالمساق والنسبة المطلوبين لكل كلية.", "Sudanese secondary certificate or equivalent, with the required academic track and percentage."),
  t("التقديم للبكالوريوس والدبلوم يتم إلكترونياً عبر الإدارة العامة للقبول وتقويم وتوثيق الشهادات بوزارة التعليم العالي.", "Bachelor’s and diploma applications are submitted electronically via the Ministry of Higher Education Admission Directorate."),
  t("للدراسات العليا: الحصول على درجة البكالوريوس من جامعة معترف بها واستيفاء شروط كلية الدراسات العليا.", "Postgraduate: holding a recognized Bachelor's degree and meeting the Faculty of Graduate Studies requirements."),
  t("اجتياز المعاينة أو الفحص الطبي للكليات التي تتطلب ذلك (مثل كليات الطب والتربية).", "Passing the interview or medical examination for faculties that require it (such as Medicine and Education)."),
];
