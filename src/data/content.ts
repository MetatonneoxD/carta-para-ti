import photo01 from "../assets/photos/foto-01.webp";
import photo02 from "../assets/photos/foto-02.webp";
import photo03 from "../assets/photos/foto-03.webp";
import photo04 from "../assets/photos/foto-04.webp";
import photo05 from "../assets/photos/foto-05.webp";
import photo06 from "../assets/photos/foto-06.webp";
import photo07 from "../assets/photos/foto-07.webp";
import photo08 from "../assets/photos/foto-08.webp";
import photo09 from "../assets/photos/foto-09.webp";
import photo10 from "../assets/photos/foto-10.webp";

export const photos = [
  { src: photo01, alt: "Una fotografía compartida durante un paseo." },
  { src: photo02, alt: "Dos personas junto al mar." },
  { src: photo03, alt: "Un momento compartido entre luces cálidas." },
  { src: photo04, alt: "Un recuerdo enmarcado en un collage ilustrado." },
  { src: photo05, alt: "Una fotografía al aire libre." },
  { src: photo06, alt: "Dos personas compartiendo un momento frente a un espejo." },
  { src: photo07, alt: "Un abrazo bajo la decoración de Navidad." },
  { src: photo08, alt: "Un momento compartido frente a un árbol iluminado." },
  { src: photo09, alt: "Una fotografía en un espacio decorado para diciembre." },
  { src: photo10, alt: "Un primer plano de un momento compartido." }
] as const;

export const scenes = [
  {
    id: "primer-encuentro",
    index: "01",
    title: "Desde que nos vimos la primera vez cruzamos miradas",
    paragraphs: [
      "Cuando nos conocimos en el patio de [el lugar donde nos conocimos], cuando comenzaste a acosarme. Desde que nos vimos la primera vez cruzamos miradas, desde que pasó el tiempo sin vernos. Nuestros caminos se cruzaron cuando te vi la primera vez y la segunda vez, a mí se me aceleró el corazón, cuando me hiciste caminar por todo [el barrio] por un refresco jajaja 🤣, cuando te presenté a mis padres por primera vez, la primera vez que nos fuimos a la playa y la primera vez que te quedaste en mi casa."
    ],
    photos: [0, 1, 4],
    tone: "night"
  },
  {
    id: "primeras-veces",
    index: "02",
    title: "La primera foto juntos y el primer baile",
    paragraphs: [
      "Cuando pasamos el cumpleaños de mi hermana, la primera foto juntos y el primer baile. Cuando pasó por primera vez mi cumpleaños, que nunca celebraba mi cumpleaños. Cuando pasamos nuestra primera vez el 24 de diciembre, cuando te vi llorar el 24. Cuando me fui de viaje, me dolió tanto que no estuvieras. Cuando llegó tu cumpleaños, sé que no la pasaste bien por mi culpa y todo, pero este año quiero celebrarlo y mejorarlo."
    ],
    photos: [2, 3, 6],
    tone: "paper"
  },
  {
    id: "distancia",
    index: "03",
    title: "Me dolió mucho perderte",
    paragraphs: [
      "Cuando pasamos Semana Santa juntos, para mí fue mi alegría que estuvieras conmigo. Y cuando llegó el día que me dejaste, me dolió mucho perderte y todo lo malo que pasó. Y ahora que pasó el tiempo y esperar y esperar de estar juntos, cuando fue difícil con mis padres, todo y bueno muchas cosas que pasaron."
    ],
    photos: [5, 7],
    tone: "wine"
  },
  {
    id: "lado-bueno",
    index: "04",
    title: "El lado bueno",
    paragraphs: [
      "Pero el lado bueno es pasar todo el tiempo contigo y tener mi futuro contigo. Tengo miedo de que al final me dejes y todo. Yo quiero que este año duremos juntos para siempre. Cada salida, lugar, cine, piscina, restaurante, lugar que estoy contigo me siento feliz. Sé que hay problemas, pero tu presencia yo lo valoro tanto y lo quiero."
    ],
    photos: [7, 8, 9],
    tone: "mocha"
  },
  {
    id: "aprendizajes",
    index: "05",
    title: "Cada aprendizaje es algo nuevo para nosotros como pareja",
    paragraphs: [
      "Cada enseñanza que nosotros hacemos es algo bueno. Cada aprendizaje es algo nuevo para nosotros como pareja que somos. Sé que tu familia no te valora como yo lo hago. Quiero estar en los momentos felices y malos en tu vida, en la salud y en la enfermedad. Quiero estar para todos tus logros y metas. Es algo muy importante en la vida: la felicidad de mis padres y de los tuyos."
    ],
    photos: [0, 2, 9],
    tone: "sage"
  }
] as const;

export const content = {
  date: "31 · XII · 2026",
  year: "2027",
  title: "Feliz Año Nuevo",
  closingTitle: "Feliz Año Nuevo",
  closingNote: "Te amo mucho y eres la mejor en todo. Espero estar para ti para siempre.",
  videoSrc: `${import.meta.env.BASE_URL}media/recuerdo.mp4`,
  videoPoster: `${import.meta.env.BASE_URL}media/poster.webp`
};

export type Photo = (typeof photos)[number];