import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'منصة ==سير العمل==',
  subtitle: 'منصة تعاون للفرق مدعومة بالذكاء الاصطناعي',
  roles: ['تصميم المنتجات', 'استراتيجية الذكاء الاصطناعي وتجربة المستخدم', 'أبحاث المستخدمين', 'النمذجة الأولية', 'التحليلات'],
  facts: [
    { icon: 'category', label: 'نوع المشروع', value: 'صفحة تعريفية ومنصة ويب وتطبيقات جوال وبوابة إدارة ذكية' },
    { icon: 'schedule', label: 'المدة', value: '18 أسبوعاً' },
    { icon: 'build', label: 'الأدوات', value: 'Next.js، Figma، FigJam، Maze' },
    { icon: 'groups', label: 'الأدوار', value: 'تصميم المنتجات، استراتيجية الذكاء الاصطناعي وتجربة المستخدم، أبحاث المستخدمين، النمذجة الأولية، التحليلات' },
  ],
  actions: {
    prototype: 'جرّب النموذج التفاعلي',
    designSystem: 'نظام التصميم',
  },
  chapters: [
    {
      key: 'objectives',
      title: 'الأهداف',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'صُممت المنصة ==لتبسيط التعاون بين الفرق== من خلال مساحات عمل ذكية ومساعد Copilot وتتبع الأنشطة في الوقت الفعلي. وتوفر تجربة متسقة على iOS وAndroid وفي بوابة الإدارة.',
          ],
        },
        {
          type: 'list',
          items: [
            'دمج Copilot لمساعدة المستخدمين داخل مساحات العمل',
            'تمكين التعاون الفوري بين أعضاء الفرق عبر مساحات العمل',
            'استخلاص رؤى وتحليلات قابلة للتطبيق باستخدام الذكاء الاصطناعي',
            'ضمان اتساق التجربة بين iOS وAndroid وبوابة الإدارة على الويب',
            'تصميم متجاوب وميسّر يبدأ من احتياجات مستخدمي الجوال',
          ],
        },
      ],
    },
    {
      key: 'personas',
      title: 'نماذج المستخدمين',
      blocks: [
        {
          type: 'personas',
          labels: { traits: 'السمات', needs: 'الاحتياجات', goals: 'الأهداف', painPoints: 'الصعوبات' },
          items: [
            {
              name: 'سارة ك.',
              role: 'مصممة منتجات أولى',
              photo: '/images/portfolio/profile-img/sara-k.jpg',
              traits: ['متمكنة تقنياً', 'تركّز على التصميم'],
              needs: ['مراجعات بمساعدة الذكاء الاصطناعي', 'أدوات نظام التصميم'],
              goals: ['تبسيط تسليم التصاميم للتطوير', 'استخدام الذكاء الاصطناعي في تدقيق إمكانية الوصول'],
              painPoints: ['تشتت الملاحظات بين القنوات', 'إجراءات المراجعة اليدوية'],
            },
            {
              name: 'جيمس ل.',
              role: 'قائد فريق هندسي',
              photo: '/images/portfolio/profile-img/james-l.jpg',
              traits: ['يركّز على النتائج', 'يعتمد على البيانات'],
              needs: ['مؤشرات دورات العمل', 'تنسيق مساحات العمل'],
              goals: ['رفع وتيرة إنجاز الفريق', 'تقليل الوقت المستغرق في الاجتماعات'],
              painPoints: ['التنقل بين أدوات متعددة', 'تأخر الموافقات'],
            },
          ],
        },
      ],
    },
    {
      key: 'research',
      title: 'نتائج البحث',
      blocks: [
        { type: 'heading', text: 'مؤشرات المنصة' },
        {
          type: 'metrics',
          items: [
            { value: '92%', label: 'استخدام مساعد Copilot', source: 'illustrative' },
            { value: '88%', label: 'التفاعل داخل مساحات العمل', source: 'illustrative' },
            { value: '95%', label: 'الاتساق بين المنصات', source: 'illustrative' },
            { value: '89%', label: 'معدل إكمال المهام', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'التوصيات الرئيسية' },
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'رؤى بالذكاء الاصطناعي',
              text: 'استخدام Copilot لاستخلاص توصيات عملية لدورات العمل ومراجعات التصميم',
            },
            {
              icon: 'notifications_active',
              title: 'إشعارات ذكية',
              text: 'ترتيب التنبيهات حسب نشاط مساحة العمل والمواعيد النهائية',
            },
            {
              icon: 'devices',
              title: 'مزامنة بين المنصات',
              text: 'متابعة العمل بسلاسة عبر iOS وAndroid وبوابة الإدارة',
            },
          ],
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'النماذج التفاعلية',
      blocks: [
        {
          type: 'stage',
          intro: 'جرّب النماذج التفاعلية للمنصة. يتّبع كل نموذج إرشادات التصميم الأصلية لمنصته.',
          labels: {
            'workflow-portal': 'بوابة التعاون',
            'workflow-ios': 'نموذج iOS',
            'workflow-android': 'نموذج Android',
          },
          badges: {
            'workflow-portal': 'مساحة عمل مكتبية',
            'workflow-ios': 'iOS 26 Liquid Glass',
            'workflow-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'workflow-portal': [
              'مساحة عمل من ثلاثة أقسام مستوحاة من Linear، مع شريط جانبي قابل للطي ومساعد Copilot مثبت',
              'مؤشرات أداء تفاعلية وجداول قابلة للفرز لمساحات العمل والمستخدمين وأداة لإعداد قواعد التنبيه',
              'بحث وأوامر عبر Cmd/Ctrl + K مع حفظ القسم المفتوح في عنوان الصفحة',
            ],
            'workflow-ios': [
              'شريط تبويبات عائم على شكل كبسولة بتأثير Liquid Glass وانعكاس ضوئي',
              'ملخص صباحي ذكي يتيح فرز المراجعات المتأخرة بلمسة واحدة',
              'محادثة متعددة الخطوات مع Copilot تُظهر مراجع المستندات ضمن الإجابة',
            ],
            'workflow-android': [
              'تدرّج لوني بين الحاويات وفق Material 3 Expressive مع الحفاظ على وضوحها',
              'شريط تنقل Material 3 بمؤشر نشط على شكل كبسولة بقياس 64×32 وحركة مرنة عند اللمس',
              'حالة متسقة لمساحات العمل وفرز الإشعارات عبر المنصات',
            ],
          },
        },
      ],
    },
    {
      key: 'requirements',
      title: 'متطلبات المنتج',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'مساعد Copilot',
              text: 'مساعد يراعي السياق ويجيب عن أسئلة مساحة العمل وحالة دورة العمل',
            },
            {
              icon: 'workspaces',
              title: 'مساحات عمل ذكية',
              text: 'مساحات تعاون منظّمة مع تتبّع النشاط في الوقت الفعلي',
            },
            {
              icon: 'notifications_active',
              title: 'تنبيهات ذكية',
              text: 'ترتيب الإشعارات بالذكاء الاصطناعي حسب درجة الإلحاح والسياق',
            },
            {
              icon: 'analytics',
              title: 'تحليلات الاستخدام',
              text: 'تحليلات شاملة للمنصة توضّح أنماط التفاعل',
            },
          ],
        },
        { type: 'heading', text: 'اختبار المستخدمين' },
        {
          type: 'note',
          label: 'سيناريو الاختبار',
          text: 'التعاون على مراجعة تصميم بمساعدة Copilot',
        },
        { type: 'heading', text: 'محاور التركيز' },
        {
          type: 'chips',
          items: [
            { icon: 'auto_awesome', label: 'دمج الذكاء الاصطناعي' },
            { icon: 'devices', label: 'دعم عدة منصات' },
            { icon: 'accessibility', label: 'إمكانية الوصول' },
            { icon: 'groups', label: 'التعاون الفوري' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      title: 'مرحلة التسليم',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'devices',
              title: 'نماذج مدعومة بالذكاء الاصطناعي',
              text: 'نماذج تفاعلية لـiOS وAndroid وبوابة الإدارة مع دمج Copilot',
            },
            {
              icon: 'reviews',
              title: 'مراجعات التصميم',
              text: 'مراجعات بمساعدة الذكاء الاصطناعي وجلسات منظّمة لجمع ملاحظات الأطراف المعنية',
            },
            {
              icon: 'verified',
              title: 'ضمان الجودة',
              text: 'اختبارات عبر الجوال وبوابة الإدارة للتأكد من ==اتساق تجربة Copilot==',
            },
            {
              icon: 'folder',
              title: 'التوثيق',
              text: 'توثيق المنصة ومواصفات سلوك Copilot وأدلة دمجه',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
