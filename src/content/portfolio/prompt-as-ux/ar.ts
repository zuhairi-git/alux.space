import { prompts } from '../../prompts';
import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'هندسة الأوامر ==كتجربة مستخدم== (Prompt as UX)',
  subtitle:
    'لماذا يتطلب تنظيم القصد البشري للأنظمة الاحتمالية نفس الصرامة المعمارية لتصميم الواجهات.',
  roles: ['تجربة القصد', 'هندسة الأوامر', 'منهجية التصميم'],
  facts: [
    { icon: 'edit_document', label: 'التخصص', value: 'تجربة التفاعل اللغوي والقصدي' },
    { icon: 'psychology', label: 'الدور', value: 'باحث واستراتيجي تجربة المستخدم' },
    { icon: 'architecture', label: 'الإطار', value: 'نموذج الركائز الخمس للأوامر' },
    { icon: 'auto_awesome', label: 'التطبيق الحي', value: `قوالب مشروحة: ${prompts.length}` },
  ],
  actions: {
    prototype: 'جرّب المقارنة',
  },
  chapters: [
    {
      key: 'mapping',
      title: 'الموازاة بين هندسة الواجهات وهندسة الأوامر',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'يُنظر أحياناً إلى كتابة الأوامر كحيلة نصية مؤقتة، لكن هذه الدراسة تعيد تقديمها ==كفرع أصيل من هندسة تجربة المستخدم==: هيكلة السياق، ضبط القيود، وتحديد مخرجات قابلة للتحقق.',
            'لكل مجال مألوف في تجربة المستخدم ما يقابله داخل الأمر. الأسطر في العمود الأخير مأخوذة من قوالب مختبر الأوامر، وهي بالإنجليزية كما في المختبر.',
          ],
        },
        {
          type: 'matrix',
          caption: 'العمل نفسه بمادة أخرى',
          columns: ['في تجربة المستخدم', 'في الأمر', 'سطر من المختبر'],
          rows: [
            {
              header: 'أبحاث المستخدمين',
              cells: [
                'سياق المجال والشخصية',
                '\u2066“Adopt the perspective of a Skeptical Senior Portfolio Manager under intense time pressure.”\u2069',
              ],
            },
            {
              header: 'هندسة المعلومات',
              cells: ['كتل البنية والتسلسل الهرمي', '\u2066“Define four strict surface tiers”\u2069'],
            },
            {
              header: 'النصوص القصيرة في الواجهة',
              cells: ['ضوابط ونبرة صريحة', '\u2066“Hard guardrail: Zero unsanctioned external messages.”\u2069'],
            },
            {
              header: 'اختبار سهولة الاستخدام',
              cells: [
                'جولات تقييم تتحدى الإجابة',
                '\u2066“Propose 3 falsifiable usability test tasks that would prove or disprove genuine user trust within 10 minutes.”\u2069',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'examples',
      title: 'طلبان، كُتب كل منهما مرتين',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'يمكن أن يُكتب الطلب كأمنية أو كمواصفة. فيما يلي النسختان لمهمتين شائعتين في البحث والتصميم، مع ما تخطئ فيه النسخة الفضفاضة. الأوامر مكتوبة بالإنجليزية.',
          ],
        },
        { type: 'heading', text: 'نقد تصميم واجهة' },
        {
          type: 'compare',
          before: {
            label: 'أمر غير مهيكل',
            title: '\u2066Critique this checkout screen and tell me how to improve the UX.\u2069',
            text: '**موضع الخلل:** ينتج نصائح سطحية عامة («كبّر الزر، أضف شارات الثقة») دون أي وعي بمؤشرات التحويل أو قواعد WCAG أو أعراف المنصة.',
          },
          after: {
            label: 'مواصفة مبنية على تجربة المستخدم',
            title: 'الطلب نفسه مع دور وسياق وقيود وبنية للمخرجات',
            text: '**النتيجة:** مهام تطوير مرتبة حسب الأولوية، مع فروق دقيقة في التباين وترتيب التركيز والنصوص القصيرة.',
          },
        },
        {
          type: 'code',
          language: 'مواصفة مبنية على تجربة المستخدم',
          code: `Role: Principal Accessibility & Checkout Conversion Architect
Context: B2B SaaS annual plan upgrade flow (Desktop + Mobile Safari)
Constraints: Must preserve legal VAT disclosure & pass WCAG 2.2 AA (4.5:1 text, 3:1 UI)
Output Schema:
  1. Cognitive Load Bottlenecks (ranked by drop-off severity)
  2. Keyboard & Focus-Order Risks
  3. Concrete Copy & Layout Diffs (Before -> After)`,
        },
        { type: 'heading', text: 'تلخيص مقابلات المستخدمين' },
        {
          type: 'compare',
          before: {
            label: 'أمر غير مهيكل',
            title: '\u2066Summarize these 8 user interview transcripts into key takeaways.\u2069',
            text: '**موضع الخلل:** يطمس الحالات الاستثنائية، ويختلق رأياً وسطياً لم يقله أحد، ويفصل النتائج عن اقتباسات المشاركين التي يمكن التحقق منها.',
          },
          after: {
            label: 'مواصفة مبنية على تجربة المستخدم',
            title: 'الطلب نفسه مع دور وضابط ومهمة وبنية للمخرجات',
            text: '**النتيجة:** يحافظ على الأدلة المخالفة ويُبقي كل ادعاء قابلاً للتتبع إلى كلام المشاركين الأصلي.',
          },
        },
        {
          type: 'code',
          language: 'مواصفة مبنية على تجربة المستخدم',
          code: `Role: Lead Qualitative UX Researcher
Guardrail: NEVER generalize a claim without attaching [Participant ID + Timestamp]
Task: Cluster 8 transcripts into Jobs-to-be-Done tensions
Output Schema:
  - Tension Statement
  - Supporting Verbatim Quotes (min 2)
  - Contradicting / Disconfirming Evidence
  - Falsifiable Product Hypothesis`,
        },
      ],
    },
    {
      key: 'parts',
      title: 'الأجزاء الخمسة للأمر',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'تقسم هذه الدراسة الأمر إلى خمسة أجزاء. يجيب كل جزء عن سؤال كان النموذج سيجيب عنه بالتخمين. الأمثلة من الأوامر أعلاه ومن المختبر.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'الدور',
              text: 'إلى حكم مَن تستند الإجابة؟',
              nodes: ['باحث رئيسي في البحث النوعي', 'مالك منتج رئيسي'],
            },
            {
              title: 'السياق',
              text: 'أين يجري العمل، ولمن؟',
              nodes: ['ترقية الاشتراك السنوي في منتج SaaS للشركات', 'منتج SaaS للرعاية الصحية'],
            },
            {
              title: 'القيود',
              text: 'ما الذي يجب أن يصح أياً كانت الإجابة؟',
              nodes: ['الإبقاء على إفصاح الضريبة القانوني', 'WCAG 2.2 AA', 'لا رسائل خارجية دون إذن'],
            },
            {
              title: 'شكل المخرجات',
              text: 'ما الذي يعود إليك، وبأي ترتيب؟',
              nodes: ['عوائق مرتبة حسب شدة الانسحاب', 'مصفوفة قرار مرتبة'],
            },
            {
              title: 'معالجة الأخطاء',
              text: 'ما العمل حين تغيب الأدلة أو تتعارض؟',
              nodes: ['أدلة متعارضة أو مخالفة', 'ثقة منخفضة', 'مرجع غير مطابق'],
            },
          ],
        },
      ],
    },
    {
      key: 'comparator',
      title: 'مقارنة تفاعلية: الأمر العفوي مقابل الأمر المعماري',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'هذا الطلب قالب حقيقي من مختبر الأوامر، واسمه \u2066Regulated SaaS Backlog Trade-Off Synthesizer\u2069. وإلى جانبه الطلب نفسه كما قد يُكتب على عجل.',
          ],
        },
        {
          type: 'demo',
          id: 'prompt-conversation',
          title: 'ما الذي يبقى للنموذج أن يخمّنه؟',
          intro:
            'شغّل أجزاء الأمر وأوقفها. يُعاد كتابة الأمر أمامك، ويوضح كل جزء تحذفه ما على النموذج أن يقرره وحده.',
        },
      ],
    },
    {
      key: 'lab',
      title: 'جرّب مختبر الأوامر التفاعلي',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'خصّص المتغيرات مباشرة وانسخ قوالب مجرّبة في بيئات الإنتاج من المختبر بحلته الجديدة.',
            'في كل قالب خانتان للتعبئة، ويسمّي كل قالب ما ينبغي أن يعود إليك. لذلك يمكن ==إعادة استخدام الطلب والتحقق من الإجابة.==',
          ],
        },
        {
          type: 'matrix',
          caption: 'قوالب المختبر',
          columns: ['القالب', 'التصنيف', 'الخانتان كما هما في المختبر', 'ما ينبغي أن يعود إليك'],
          rows: [
            {
              header: '\u2066Regulated SaaS Backlog Trade-Off Synthesizer\u2069',
              cells: [
                'استراتيجية المنتج',
                'منتج SaaS للرعاية الصحية · تدقيق EU MDR وGDPR خلال 8 أسابيع',
                'مصفوفة قرار مرتبة ومذكرة لمواءمة الإدارة',
              ],
            },
            {
              header: '\u2066Multi-Theme Semantic Token & WCAG 2.2 Auditor\u2069',
              cells: [
                'أنظمة التصميم',
                'النيلي والزمردي · WCAG 2.2 AA (4.5:1 للنص و3:1 للواجهة)',
                'مواصفة tokens.css وجدول للتحقق من التباين',
              ],
            },
            {
              header: '\u2066Human-in-the-Loop Autonomy & Reversibility Spec\u2069',
              cells: [
                'تجربة المستخدم مع الوكلاء',
                'فرز آلي لدورة العمل وتذكير الأطراف المعنية · لا رسائل خارجية دون إذن',
                'مخطط حالات الوكيل ومواصفة واجهة الثقة والتدقيق',
              ],
            },
            {
              header: '\u2066iOS 26 Liquid Glass vs. Android 16 M3 Expressive Translator\u2069',
              cells: [
                'بنية واجهة المستخدم',
                'ملخص فوري بالذكاء الاصطناعي لمكالمة الأرباح مع لوحة تنبيهات الأسعار · تطبيق جوال مهني عالي الكثافة',
                'مواصفة متقابلة للمكونات والحركة في المنصتين',
              ],
            },
            {
              header: '\u2066Adversarial Product Thesis & Blind-Spot Interrogator\u2069',
              cells: [
                'أبحاث تجربة المستخدم',
                'إضافة شريط جانبي لمساعد Copilot ستخفض وقت بحث المحللين بنسبة 40% · مدير محافظ أول متشكك',
                'موجز مخاطر استباقي وخطة اختبار استخدام قابلة للدحض',
              ],
            },
          ],
          note: 'نسبة 40% في الصف الأخير فرضية يهاجمها الأمر، وليست نتيجة.',
        },
        {
          type: 'links',
          items: [
            {
              icon: 'science',
              title: 'افتح مختبر أوامر الذكاء الاصطناعي',
              text: 'كل القوالب، وخاناتها جاهزة للتعديل.',
              href: '/ar/prompt/',
            },
            {
              icon: 'smart_toy',
              title: 'Delegate',
              text: 'قالب الاستقلالية في صورة دراسة حالة: الأوضاع الثلاثة نفسها في محاكٍ يمكنك تشغيله.',
              href: '/ar/portfolio/delegate/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
