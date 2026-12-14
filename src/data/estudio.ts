// Servicios y trabajos tomados del Instagram de @deberling_castro_studio.
// Precios, duraciones y horario no están publicados por ella: no se muestran.
export type Cat = 'Uñas' | 'Cejas' | 'Pestañas' | 'Maquillaje';

export const servicios = [
  {
    id: 'unas-acrilicas', cat: 'Uñas' as Cat, t: 'Uñas acrílicas',
    d: 'Largo y forma a tu gusto, con el diseño que tengas en mente o uno que armemos juntas.',
    foto: 'cromado-rosa', alt: 'Uñas acrílicas cuadradas en rosa cromado',
    puntos: ['Cuadradas, almendra o la forma que prefieras', 'Lisas, cromadas o con diseño', 'Trae tu referencia si ya la tienes'],
  },
  {
    id: 'soft-gel', cat: 'Uñas' as Cat, t: 'Soft Gel',
    d: 'Extensión ligera y flexible que no maltrata tu uña natural.',
    foto: 'francesa-blanca', alt: 'Uñas en francesa blanca con flor en relieve',
    puntos: ['Se siente liviana en la mano', 'Cuida tu uña natural', 'Ideal para francesas y diseños delicados'],
  },
  {
    id: 'nail-art', cat: 'Uñas' as Cat, t: 'Nail art',
    d: 'Francesas, flores en relieve, piedras, dorados y diseños de temporada.',
    foto: 'flor-dorada', alt: 'Uñas rosa con flores y detalles dorados',
    puntos: ['Flores 3D y relieves', 'Líneas y bordes dorados', 'Navidad, Halloween y fechas especiales'],
  },
  {
    id: 'cejas', cat: 'Cejas' as Cat, t: 'Micropigmentación de cejas',
    d: 'Cejas definidas que duran meses, diseñadas según la forma de tu rostro.',
    foto: 'cejas-antes-despues', alt: 'Antes y después de un diseño de cejas',
    puntos: ['Diseño pensado para tu rostro', 'Te levantas con las cejas listas', 'Antes y después reales en su Instagram'],
  },
  {
    id: 'pestanas', cat: 'Pestañas' as Cat, t: 'Pestañas',
    d: 'Una mirada más intensa, con el estilo que va contigo.',
    puntos: ['Pregúntanos por los estilos disponibles'],
  },
  {
    id: 'maquillaje', cat: 'Maquillaje' as Cat, t: 'Maquillaje social',
    d: 'Para grados, matrimonios, cumpleaños y eventos.',
    foto: 'maquillaje-social', alt: 'Maquillaje social con sombras doradas',
    puntos: ['Grados y matrimonios', 'Cumpleaños y fiestas', 'Cualquier evento donde quieras brillar'],
  },
];

export const galeria: { f: string; cat: Cat; alt: string }[] = [
  { f: 'navidad-plumas', cat: 'Uñas', alt: 'Diseño navideño con lazo, esfera y copo de nieve' },
  { f: 'flor-dorada', cat: 'Uñas', alt: 'Uñas rosa con flores y anillo dorado' },
  { f: 'maquillaje-social', cat: 'Maquillaje', alt: 'Maquillaje social con sombras doradas' },
  { f: 'cromo-dorado', cat: 'Uñas', alt: 'Nude con borde dorado cromado' },
  { f: 'francesa-colores', cat: 'Uñas', alt: 'Francesa en azul y amarillo con puntos' },
  { f: 'cejas-antes-despues', cat: 'Cejas', alt: 'Antes y después de un diseño de cejas' },
  { f: 'navidad-baston', cat: 'Uñas', alt: 'Uñas rojas con bastón de caramelo y copos' },
  { f: 'azul-estrellas', cat: 'Uñas', alt: 'Uñas almendra azules con flores y estrellas doradas' },
  { f: 'flores-playa', cat: 'Uñas', alt: 'Uñas con flores 3D, conchas y francesa celeste' },
  { f: 'vino-nude', cat: 'Uñas', alt: 'Combinación vino y nude con línea dorada' },
  { f: 'cromado-rosa', cat: 'Uñas', alt: 'Uñas acrílicas cuadradas en rosa cromado' },
  { f: 'halloween-plumas', cat: 'Uñas', alt: 'Diseño de Halloween con fantasma y araña' },
  { f: 'fantasmas', cat: 'Uñas', alt: 'Fantasmas en relieve y gotas rojas' },
  { f: 'francesa-blanca', cat: 'Uñas', alt: 'Francesa blanca clásica con flor' },
];
