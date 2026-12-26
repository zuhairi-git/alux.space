import type { Locale } from '../i18n';

export interface Testimonial {
  text: string;
  name: string;
  position: string;
  /** Phrases in `text` to stress, exactly as they appear there. */
  highlights: string[];
}

/** What people who worked with Ali wrote. Other languages show the English. */
export const TESTIMONIALS: Partial<Record<Locale, Testimonial[]>> & { en: Testimonial[] } = {
  en: [
    {
      text: "Ali is a creative product designer. You will find a lot of artists with too busy layouts and art forms. But Ali takes a lead in impressive yet simple and relevant product designs. He has this cunning ability to solve complex problem with simple solutions using his design skills. His arts speaks visually, does the job perfectly and leaves a long lasting impression.",
      name: 'Fahad M',
      position: 'IT Contractor | Travelodge Hotels Limited',
      highlights: ['creative product designer', 'impressive yet simple', 'solve complex problem with simple solutions'],
    },
    {
      text: 'Ali is an exceptional and experienced UI/UX designer with more than ten years of professional experience specialising in product design for technology companies. Ali believes that design is not about deliverables and beautiful pixels but about solving problems and achieving business and user goals. He always delivers on time and on budget.',
      name: 'Constantin Buda',
      position: 'CMO at Vidalico Digital | Hubspot Agency Partner',
      highlights: ['exceptional and experienced', 'more than ten years', 'solving problems and achieving business and user goals'],
    },
  ],
  fi: [
    {
      text: 'Ali on luova tuotesuunnittelija. Ali on edelläkävijä vaikuttavissa mutta yksinkertaisissa ja merkityksellisissä tuotesuunnitteluissa. Hänellä on kyky ratkaista monimutkaisia ongelmia yksinkertaisilla ratkaisuilla ja jättää pitkäaikaisen vaikutelman.',
      name: 'Fahad M',
      position: 'IT-urakoitsija | Travelodge Hotels Limited',
      highlights: ['luova tuotesuunnittelija', 'vaikuttavissa mutta yksinkertaisissa', 'ratkaista monimutkaisia ongelmia yksinkertaisilla ratkaisuilla'],
    },
    {
      text: 'Ali on poikkeuksellinen ja kokenut UI/UX-suunnittelija, jolla on yli kymmenen vuoden ammattikokemus teknologiayrityksissä. Suunnittelu ei ole hänelle pelkkiä pikseleitä, vaan ongelmien ratkaisemista sekä liiketoiminnan ja käyttäjien tavoitteiden saavuttamista.',
      name: 'Constantin Buda',
      position: 'CMO, Vidalico Digital | Hubspot Agency Partner',
      highlights: ['poikkeuksellinen ja kokenut', 'yli kymmenen vuoden ammattikokemus', 'liiketoiminnan ja käyttäjien tavoitteiden saavuttamisesta'],
    },
  ],
  ar: [
    {
      text: 'علي مصمم منتجات مبدع يتصدّر في تقديم تصاميم مؤثرة وبسيطة وذات صلة حقيقية بالمنتج. يمتلك قدرة استثنائية على حل المشكلات المعقدة بحلول واضحة تترك انطباعاً طويل الأمد.',
      name: 'Fahad M',
      position: 'مستشار تقنية معلومات | Travelodge Hotels Limited',
      highlights: ['مصمم منتجات مبدع', 'حل المشكلات المعقدة بحلول واضحة'],
    },
    {
      text: 'علي مصمم واجهات وتجربة مستخدم متمرس بخبرة تتجاوز عشر سنوات في شركات التقنية. يؤمن بأن التصميم ليس مجرد عناصر جمالية بل حل للمشكلات وتحقيق لأهداف العمل والمستخدمين، مع التزام دائم بالوقت والميزانية.',
      name: 'Constantin Buda',
      position: 'المدير التنفيذي للتسويق | Vidalico Digital',
      highlights: ['خبرة تتجاوز عشر سنوات', 'حل للمشكلات وتحقيق لأهداف العمل والمستخدمين'],
    },
  ],
};
