import type { IdeaWords } from '../types';
import { inArabic } from './samples';

const es: IdeaWords = {
  original: {
    title: 'Todo proyecto empieza como un nudo.',
    hint: 'Tira del hilo.',
    steps: ['Escuchar', 'Enfocar', 'Decidir', 'Crear', 'Aprender'],
    grip: 'El extremo del hilo',
    done: 'Siempre fue un solo hilo. Así trabajo.',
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
