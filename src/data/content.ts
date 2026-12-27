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
  { src: photo02, alt: "Dos personas compartiendo un momento junto al mar." },
  { src: photo03, alt: "Un recuerdo entre luces cálidas y globos." },
  { src: photo04, alt: "Una composición de recuerdos y fotografías." },
  { src: photo05, alt: "Una selfie al aire libre." },
  { src: photo06, alt: "Dos personas sentadas juntas frente a un espejo." },
  { src: photo07, alt: "Un abrazo junto a la decoración de Navidad." },
  { src: photo08, alt: "Una fotografía entre luces y decoración navideña." },
  { src: photo09, alt: "Un momento compartido junto a un árbol iluminado." },
  { src: photo10, alt: "Un instante de cariño capturado de cerca." }
] as const;

export const scenes = [
  {
    id: "primer-encuentro",
    index: "01",
    title: "Todo empezó con una mirada.",
    paragraphs: [
      "Todavía guardo aquel primer encuentro en el patio donde nos conocimos. La primera vez que cruzamos miradas, el tiempo que pasó sin vernos y aquella segunda vez en la que sentí que el corazón se me aceleraba.",
      "También recuerdo la caminata que parecía interminable por un simple refresco. Después llegaron otras primeras veces: presentarte a mi familia, conocer la playa juntos y tenerte por primera vez en casa."
    ],
    photos: [0, 4, 1],
    tone: "night"
  },
  {
    id: "primeras-veces",
    index: "02",
    title: "Las primeras veces se volvieron recuerdos.",
    paragraphs: [
      "Compartimos el cumpleaños de mi hermana, llegó nuestra primera fotografía y también nuestro primer baile. Después llegó mi cumpleaños, una fecha que casi nunca celebraba, y pudimos vivirlo de una manera distinta.",
      "Nuestro primer 24 de diciembre juntos también se quedó conmigo. Recuerdo tus lágrimas y lo mucho que me dolió tener que viajar lejos y no tenerte cerca. Sé que tu cumpleaños no fue como merecía por cosas que hice; este año quiero cuidarlo y celebrarlo mejor."
    ],
    photos: [2, 3, 6],
    tone: "paper"
  },
  {
    id: "distancia",
    index: "03",
    title: "Hubo días que nos enseñaron a extrañarnos.",
    paragraphs: [
      "La Semana Santa que compartimos fue una alegría para mí. Después llegaron momentos difíciles, la distancia y el dolor de sentir que podía perderte. También hubo situaciones complicadas alrededor de nosotros y con nuestras familias.",
      "No quiero fingir que todo fue sencillo. Hubo cosas que dolieron y que todavía nos toca comprender, pero también hubo tiempo para pensar, aprender y volver a encontrar la manera de acercarnos."
    ],
    photos: [5, 7],
    tone: "wine"
  },
  {
    id: "lado-bueno",
    index: "04",
    title: "Lo bonito está en cada momento contigo.",
    paragraphs: [
      "El lado bueno es compartir el tiempo contigo y poder imaginar un futuro juntos. A veces tengo miedo de que nuestros caminos vuelvan a separarse, pero también tengo muchas ganas de seguir construyendo algo bonito, con paciencia y cuidado.",
      "Cada salida al cine, a la piscina, a un restaurante o simplemente a cualquier lugar se convierte en un recuerdo especial. Sé que tenemos problemas, pero valoro muchísimo tu presencia y todo lo que compartimos."
    ],
    photos: [7, 8, 9],
    tone: "mocha"
  },
  {
    id: "aprendizajes",
    index: "05",
    title: "Todavía tenemos mucho por aprender.",
    paragraphs: [
      "Cada enseñanza y cada aprendizaje nos ayudan a crecer como pareja. Quiero que sepas cuánto valoro lo que eres, tus esfuerzos, tus metas y todo lo que sueñas conseguir.",
      "Quiero acompañarte en los momentos felices y en los difíciles, apoyarte en tus logros y estar presente cuando la vida no sea tan sencilla. También deseo que podamos cuidar la felicidad de nuestras familias y la nuestra."
    ],
    photos: [0, 2, 9],
    tone: "sage"
  }
] as const;

export type MemoryMoment = {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  symbol: string;
};

export const moments: MemoryMoment[] = [
  {
    id: "miradas",
    eyebrow: "EL PRINCIPIO",
    title: "Aquella mirada",
    detail: "Un encuentro sencillo, un tiempo sin vernos y una segunda mirada que hizo que el corazón se acelerara.",
    symbol: "✧"
  },
  {
    id: "refresco",
    eyebrow: "UNA ANÉCDOTA",
    title: "El refresco",
    detail: "Una caminata larguísima por algo tan pequeño. De esos recuerdos que todavía consiguen sacarnos una sonrisa.",
    symbol: "✳"
  },
  {
    id: "fotografia",
    eyebrow: "UNA PRIMERA VEZ",
    title: "La primera foto",
    detail: "La primera fotografía juntos, el primer baile y la emoción de empezar a guardar instantes compartidos.",
    symbol: "◇"
  },
  {
    id: "diciembre",
    eyebrow: "UNA FECHA",
    title: "24 de diciembre",
    detail: "Una noche llena de emociones que permanece en la memoria por todo lo que significó estar cerca.",
    symbol: "✦"
  },
  {
    id: "semana-santa",
    eyebrow: "UN MOMENTO FELIZ",
    title: "Semana Santa",
    detail: "Unos días compartidos que se sintieron como una alegría inmensa y que todavía merecen ser recordados.",
    symbol: "❋"
  },
  {
    id: "salidas",
    eyebrow: "LO COTIDIANO",
    title: "Cualquier salida",
    detail: "El cine, la piscina, un restaurante o una vuelta sin plan: lo especial siempre fue compartirlo.",
    symbol: "✧"
  }
];

export const content = {
  date: "31 · XII · 2026",
  year: "2027",
  title: "Una noche para recordar.",
  heroNote: "Una última noche para mirar lo vivido, guardar lo bonito y recibir todo lo que todavía podemos construir.",
  galleryTitle: "Los instantes que se quedaron.",
  closingTitle: "Que lo que viene nos encuentre juntos.",
  closingNote: "Te amo mucho. Eres una persona increíble. Gracias por cada momento; quiero seguir acompañándote, apoyándote y celebrando tus metas.",
  videoSrc: `${import.meta.env.BASE_URL}media/recuerdo.mp4`,
  videoPoster: `${import.meta.env.BASE_URL}media/poster.webp`,
  ambientAudioSrc: null as string | null
};

export type Photo = (typeof photos)[number];
