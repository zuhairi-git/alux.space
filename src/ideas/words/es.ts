import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const es: IdeaWords = {
  original: {
    title: 'Todo proyecto empieza sobrecargado.',
    hint: 'Arrastra el control hasta que todo encuentre su lugar.',
    steps: ['Escuchar', 'Enfocar', 'Decidir', 'Crear', 'Aprender'],
    notes: [
      'Todo aquí le importa a alguien, así que todo grita.',
      'Cada mensaje va a donde corresponde.',
      'Una acción manda. Las demás están a un toque.',
      'La búsqueda y las ofertas dan un paso atrás, pero siguen ahí.',
    ],
    drag: 'Arrastra',
    slider: 'Lo clara que está la pantalla',
    to: 'Todo en su lugar',
    choose: 'Elige una pantalla',
    frames: { web: 'Web', mobile: 'Móvil' },
    screen: { title: 'Tu pedido está en camino.', body: 'Llega hoy entre las 14 y las 16 h.', action: 'Seguir' },
    order: {
      heading: 'Tu pedido', things: ['Lámpara de mesa', 'Taza de café'], prices: ['89 €', '14 €'], total: 'Total', sum: '103 €',
    },
    news: {
      count: '3', driver: 'A 3 paradas', next: 'Ya te toca', paid: 'Pagado', home: '¿No hay nadie?', answer: 'Responder',
    },
    around: {
      promo: '20 % de descuento hoy', fresh: 'Nuevo',
      extras: ['Ofertas', 'Invitar', 'Premium', 'Ayuda'],
      nav: ['Novedades', 'Rebajas', 'Marcas'], search: 'Buscar', upsell: 'Prueba Premium gratis',
      more: 'También te puede gustar', others: ['Jarrón', 'Silla', 'Reloj'], offers: 'Ofertas para ti',
    },
    done: 'No se perdió nada. Todo encontró su lugar. Así trabajo.',
  },
  nebula: {
    title: 'Trescientas voces. Una decisión.',
    hint: 'Cada punto es algo que dijo una persona. Haz una pregunta.',
    note: 'Las voces son inventadas para este ejemplo.',
    ask: 'Pregunta a las voces',
    questions: ['¿Qué dice la gente?', '¿Qué quiere decir?', '¿Qué duele más?', '¿Y qué construimos?'],
    themes: ['Esperar sin saber', 'Demasiados pasos', 'Palabras que no entiendo', 'Preguntas repetidas', 'Miedo a equivocarse'],
    answer: 'Tienes a dos personas delante. Unos diez minutos.',
    because: '{{count}} personas no pedían rapidez. Pedían saber.',
  },
  multiverse: {
    title: 'Cámbialo todo. Conserva la idea.',
    hint: 'Arrastra la línea. A un lado está el pensamiento; al otro, la apariencia.',
    seam: 'Entre el pensamiento y la apariencia',
    choose: 'Elige una apariencia',
    realities: { web: 'Web', phone: 'Móvil', comic: 'Cómic' },
    sample: { title: 'Tu turno es el siguiente.', body: 'La doctora te atenderá en unos diez minutos.', action: 'Ya estoy aquí' },
    turned: inArabic,
  },
  trisolaris: {
    title: 'Un producto es un problema de tres cuerpos.',
    hint: 'Arrastra los tres hasta que el producto mantenga su rumbo.',
    people: 'Personas',
    business: 'Negocio',
    technology: 'Tecnología',
    product: 'el producto',
    move: 'Mover: {{name}}',
    balanced: 'En equilibrio. El producto mantiene su rumbo.',
    pulling: '{{a}} y {{b}} tiran a la vez, y el producto va detrás.',
  },
};
export default es;
