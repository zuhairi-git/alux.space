import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'نظام Axiom للتصميم ==المدعوم بالذكاء الاصطناعي==',
  subtitle: 'دمج الذكاء الاصطناعي في حوكمة الرموز الدلالية والتحقق الآلي من معيار WCAG 2.2 ودعم العربية RTL.',
  roles: ['نظام تصميم ذكي', 'WCAG 2.2 AA', 'رموز دلالية', 'RTL'],
  facts: [
    { icon: 'palette', label: 'المكونات الأساسية', value: '+40 مكوناً مرتبطاً بالرموز' },
    { icon: 'accessibility_new', label: 'الدور', value: 'قائد نظام التصميم ومعماري الوصول' },
    { icon: 'verified', label: 'المعيار المستهدف', value: 'WCAG 2.2 AA' },
    { icon: 'code', label: 'الحوكمة البرمجية', value: 'قواعد ESLint مخصصة صارمة' },
  ],
  actions: {
    prototype: 'جرّب الفاحص',
    designSystem: 'نظام التصميم',
  },
  chapters: [
    {
      key: 'erosion',
      title: 'كيف تتآكل أنظمة التصميم',
      icon: 'trending_down',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'لا تفشل أنظمة التصميم عند إطلاقها، ==بل تتآكل تدريجياً== مع تسلل الألوان العشوائية وتأجيل فحوصات الوصول.',
            'يدمج Axiom الذكاء الاصطناعي وقواعد الفحص البرمجي مباشرة في دورة بناء المكونات، ويحكم منظومة Alux Foundations 2.0 في المظاهر الثلاثة: Paper وObsidian وCosmic.',
          ],
        },
        {
          type: 'matrix',
          caption: 'ما الذي يتآكل، وما الذي يوقفه',
          columns: ['التآكل', 'ما يوقفه في Axiom'],
          rows: [
            {
              header: 'انحراف التسميات',
              cells: ['رموز دلالية: يطلب المكوّن دوراً مثل `var(--surface-1)` ولا يطلب لوناً'],
            },
            {
              header: 'تسلل قيم لونية خام إلى طلبات الدمج',
              cells: ['توقفها قاعدة الفحص `no-hardcoded-colors` في CI'],
            },
            {
              header: 'تأجيل فحوصات الوصول',
              cells: ['يُقاس معيار WCAG 2.2 AA على المكوّن كما يظهر فعلاً'],
            },
          ],
        },
      ],
    },
    {
      key: 'workbench',
      title: 'فاحص مكونات ومعايير الوصول التفاعلي Axiom',
      icon: 'token',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'يقيّم الفاحص المكونات التي بُني منها هذا الموقع، لا عينات صُنعت لتنجح. وإذا أظهر فشلاً في الحالة الافتراضية فهو فشل حقيقي.',
          ],
        },
        {
          type: 'demo',
          id: 'axiom-workbench',
          title: 'منضدة عمل Axiom',
          intro:
            'اختر مكوّناً وحالة. يُعرض المكوّن حياً، ويقيس الفاحص ما رسمه متصفحك. وعندما يفشل فحص، طبّق التغيير المقترح على الرمز وشاهد نتيجة القياس الجديد.',
        },
      ],
    },
    {
      key: 'checks',
      title: 'ما الذي يقيسه الفاحص',
      icon: 'rule',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['تُقرأ كل قيمة من العنصر المعروض. وإذا كان السطح متدرجاً فُحص كل لون فيه، واعتُمدت أدنى نسبة.'],
        },
        {
          type: 'matrix',
          caption: 'الفحوص وحدودها',
          columns: ['الفحص', 'ما يُقاس', 'الحد'],
          rows: [
            {
              header: 'تباين النص',
              cells: ['لون النص مع شفافيته على السطح الذي خلفه', '4.5:1، أو 3:1 للنص الكبير (WCAG 1.4.3)'],
            },
            {
              header: 'أجزاء الواجهة',
              cells: ['أيقونة أو حد حقل مقابل ما يحيط به', '3:1 (WCAG 1.4.11)'],
            },
            {
              header: 'رؤية الألوان',
              cells: [
                'أزواج الألوان نفسها بعد مرشح يحاكي عمى الأحمر أو عمى الأخضر',
                'النسب نفسها. لا يشترط WCAG هذا الفحص',
              ],
            },
            {
              header: 'نص بحجم 200%',
              cells: ['عرض المحتوى مقارنة بعرض الصندوق', 'لا يضيع شيء ولا يُقتطع (WCAG 1.4.4)'],
            },
            {
              header: 'مساحة اللمس',
              cells: ['المستطيل المحيط بعنصر التحكم', '24 × 24 بكسل (WCAG 2.5.8)'],
            },
          ],
        },
      ],
    },
    {
      key: 'remediation',
      title: 'من فحص فاشل إلى تغيير في رمز',
      icon: 'build',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['ينتهي الفحص الفاشل باقتراح يُقرأ كفرق بين نسختين: الرمز وقيمته القديمة وقيمته الجديدة.'],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'تحديد الرمز',
              text: 'يُقارن اللون المقيس بالرموز التي يستخدمها المكوّن، فتجري المعالجة في الموضع الذي عُرّف فيه اللون.',
            },
            {
              title: 'تحريك اللون خطوة خطوة',
              text: 'ينتقل اللون نحو أقوى لون في جهته من السطح، بمقدار واحد في المئة كل مرة.',
            },
            {
              title: 'التوقف عند الهدف',
              text: 'أول قيمة تحقق النسبة هي الاقتراح، فلا يتغير اللون أكثر مما يلزم.',
            },
            {
              title: 'التطبيق ثم القياس من جديد',
              text: 'تدخل القيمة الجديدة إلى المعاينة على هيئة رمز، ثم يقرأ الفاحص المكوّن مرة أخرى.',
            },
          ],
        },
      ],
    },
    {
      key: 'governance',
      title: 'منظومة الحوكمة الذكية للرموز والمكونات',
      icon: 'account_tree',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'تغطي المنظومة أربع طبقات. يعطي المظهر كل رمز قيمته، ولا يشير المكوّن إلا إلى الرموز، وتمنع قواعد الفحص دخول القيم والعناصر الخام.',
          ],
        },
        {
          type: 'layers',
          items: [
            { title: 'المظاهر', text: 'أسماء واحدة، وقيمة في كل مظهر', nodes: ['Paper', 'Obsidian', 'Cosmic'] },
            {
              title: 'الرموز الدلالية',
              text: 'مسماة بحسب دورها',
              // The mark at the start keeps the dashes in front of the name in right-to-left text.
              nodes: ['\u200E--foreground', '\u200E--muted-foreground', '\u200E--surface-1', '\u200E--color-success'],
            },
            {
              title: 'المكونات',
              text: 'المكونات الخمسة على منضدة العمل',
              nodes: ['Button', 'Card', 'Input', 'Alert', 'Dialog'],
            },
            { title: 'قواعد الفحص', text: 'تعمل في CI', nodes: ['no-hardcoded-colors', 'no-raw-html-elements'] },
          ],
        },
      ],
    },
    {
      key: 'guardrails',
      title: 'ضوابط خارج منضدة العمل',
      icon: 'verified',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['بعض المشكلات ==يُحسم قبل أن يحتاج أحد إلى فحصها==: في CI، أو في المتصفح نفسه.'],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'code',
              title: 'ضابط الفحص البرمجي AST',
              text: 'تمنع القاعدتان `no-hardcoded-colors` و`no-raw-html-elements` في CI أي واجهة لا تستخدم الرموز.',
            },
            {
              icon: 'translate',
              title: 'التكيف البصري ودعم RTL',
              text: 'تتكيف الخصائص المنطقية (`ps-` و`pe-` و`start-` و`end-`) والأيقونات التي تنعكس مع الاتجاه من دون JavaScript عند وجود `<html dir="rtl">`.',
            },
          ],
        },
        {
          type: 'links',
          items: [
            {
              icon: 'design_services',
              title: 'افتح استوديو نظام التصميم الكامل',
              text: 'جميع الرموز والمكونات والخطوط التي تقوم عليها هذه الدراسة.',
              href: '/design/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
