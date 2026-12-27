/**
 * Display names for the tags of posts and the categories of the audio library.
 * One without an entry is shown as written.
 */
import type { Localized } from '../schema';
import { localize } from '../schema';

export const topicLabels: Record<string, Localized> = {
  // The categories of the audio library
  'AI & Technology': {
    en: 'AI & Technology', fi: 'Tekoäly ja teknologia', ar: 'الذكاء الاصطناعي والتقنية', fa: 'هوش مصنوعی و فناوری',
    sv: 'AI och teknik', de: 'KI und Technologie', es: 'IA y tecnología', da: 'AI og teknologi',
  },
  'Podcast': {
    en: 'Podcast', fi: 'Podcast', ar: 'بودكاست', fa: 'پادکست',
    sv: 'Podd', de: 'Podcast', es: 'Pódcast', da: 'Podcast',
  },
  'Deep Dive': {
    en: 'Deep Dive', fi: 'Syväsukellus', ar: 'نظرة معمّقة', fa: 'بررسی عمیق',
    sv: 'Djupdykning', de: 'Vertiefung', es: 'A fondo', da: 'I dybden',
  },
  'Artificial Intelligence': {
    en: 'Artificial Intelligence', fi: 'Tekoäly', ar: 'الذكاء الاصطناعي',
    sv: 'Artificiell intelligens', de: 'Künstliche Intelligenz', es: 'Inteligencia artificial', da: 'Kunstig intelligens',
  },
  'Technology': {
    en: 'Technology', fi: 'Teknologia', ar: 'التقنية',
    sv: 'Teknik', de: 'Technologie', es: 'Tecnología', da: 'Teknologi',
  },
  'Productivity': {
    en: 'Productivity', fi: 'Tuottavuus', ar: 'الإنتاجية',
    sv: 'Produktivitet', de: 'Produktivität', es: 'Productividad', da: 'Produktivitet',
  },
  'Future': {
    en: 'Future', fi: 'Tulevaisuus', ar: 'المستقبل',
    sv: 'Framtid', de: 'Zukunft', es: 'Futuro', da: 'Fremtid',
  },
  'Ethics': {
    en: 'Ethics', fi: 'Etiikka', ar: 'الأخلاقيات',
    sv: 'Etik', de: 'Ethik', es: 'Ética', da: 'Etik',
  },
  'Education': {
    en: 'Education', fi: 'Koulutus', ar: 'التعليم',
    sv: 'Utbildning', de: 'Bildung', es: 'Educación', da: 'Uddannelse',
  },
  'Innovation': {
    en: 'Innovation', fi: 'Innovaatio', ar: 'الابتكار',
    sv: 'Innovation', de: 'Innovation', es: 'Innovación', da: 'Innovation',
  },
  'Design Process': {
    en: 'Design Process', fi: 'Suunnitteluprosessi', ar: 'عملية التصميم',
    sv: 'Designprocess', de: 'Designprozess', es: 'Proceso de diseño', da: 'Designproces',
  },
  'Creativity': {
    en: 'Creativity', fi: 'Luovuus', ar: 'الإبداع',
    sv: 'Kreativitet', de: 'Kreativität', es: 'Creatividad', da: 'Kreativitet',
  },
  'Critical Thinking': {
    en: 'Critical Thinking', fi: 'Kriittinen ajattelu', ar: 'التفكير النقدي',
    sv: 'Kritiskt tänkande', de: 'Kritisches Denken', es: 'Pensamiento crítico', da: 'Kritisk tænkning',
  },
  'AI Ethics': {
    en: 'AI Ethics', fi: 'Tekoälyn etiikka', ar: 'أخلاقيات الذكاء الاصطناعي',
    sv: 'AI-etik', de: 'KI-Ethik', es: 'Ética de la IA', da: 'AI-etik',
  },
  'AI Strategy': {
    en: 'AI Strategy', fi: 'Tekoälystrategia', ar: 'استراتيجية الذكاء الاصطناعي',
    sv: 'AI-strategi', de: 'KI-Strategie', es: 'Estrategia de IA', da: 'AI-strategi',
  },
  'Focus': {
    en: 'Focus', fi: 'Keskittyminen', ar: 'التركيز',
    sv: 'Fokus', de: 'Konzentration', es: 'Concentración', da: 'Fokus',
  },
  'Human Development': {
    en: 'Human Development', fi: 'Ihmisen kehitys', ar: 'التطور البشري',
    sv: 'Mänsklig utveckling', de: 'Menschliche Entwicklung', es: 'Desarrollo humano', da: 'Menneskelig udvikling',
  },
  'Human Intelligence': {
    en: 'Human Intelligence', fi: 'Ihmisäly', ar: 'الذكاء البشري',
    sv: 'Mänsklig intelligens', de: 'Menschliche Intelligenz', es: 'Inteligencia humana', da: 'Menneskelig intelligens',
  },
  'Machine Learning': {
    en: 'Machine Learning', fi: 'Koneoppiminen', ar: 'التعلّم الآلي',
    sv: 'Maskininlärning', de: 'Maschinelles Lernen', es: 'Aprendizaje automático', da: 'Maskinlæring',
  },
  'Mobile': {
    en: 'Mobile', fi: 'Mobiili', ar: 'الجوال',
    sv: 'Mobil', de: 'Mobilgeräte', es: 'Dispositivos móviles', da: 'Mobil',
  },
  'Technology Philosophy': {
    en: 'Technology Philosophy', fi: 'Teknologian filosofia', ar: 'فلسفة التقنية',
    sv: 'Teknikfilosofi', de: 'Technikphilosophie', es: 'Filosofía de la tecnología', da: 'Teknologifilosofi',
  },
  'Work-Life Balance': {
    en: 'Work-Life Balance', fi: 'Työn ja vapaa-ajan tasapaino', ar: 'التوازن بين العمل والحياة',
    sv: 'Balans mellan arbete och privatliv', de: 'Vereinbarkeit von Beruf und Privatleben', es: 'Conciliación laboral y personal', da: 'Balance mellem arbejde og privatliv',
  },
};

export function topicLabel(tag: string, locale: string): string {
  const entry = topicLabels[tag];
  return entry ? localize(entry, locale) : tag;
}
