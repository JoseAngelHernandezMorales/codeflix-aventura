export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  duration: string
  category: string
  director: string
  cast: string[]
  synopsis: string
  image: string
  poster: string
  trailer: string
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Indiana Jones y el Dial del Destino",
    year: 2023,
    rating: 6.5,
    duration: "154 min",
    category: "Aventura",
    director: "James Mangold",
    cast: ["Harrison Ford", "Phoebe Waller-Bridge", "Antonio Banderas", "Mads Mikkelsen"],
    synopsis:
      "El legendario arqueólogo Indiana Jones regresa para una última aventura épica. En 1969, Jones se encuentra en una carrera contra el tiempo para recuperar un artefacto legendario que puede cambiar el curso de la historia. Acompañado por su ahijada Helena, debe enfrentarse a antiguos enemigos nazis que buscan usar el poder del Dial de Arquímedes para sus propios fines oscuros. Una aventura que lo llevará desde las calles de Nueva York hasta las profundidades del océano y los desiertos de África.",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/Af4bXE63pVsb2FtbW8uYIyPBadD.jpg",
    trailer: "https://www.youtube.com/embed/ZMysDRLIJ74",
  },
  {
    id: 2,
    title: "Uncharted: Fuera del Mapa",
    year: 2022,
    rating: 6.3,
    duration: "116 min",
    category: "Aventura",
    director: "Ruben Fleischer",
    cast: ["Tom Holland", "Mark Wahlberg", "Sophia Ali", "Antonio Banderas"],
    synopsis:
      'Nathan Drake, un astuto cazador de tesoros, es reclutado por el experimentado buscador de fortunas Victor "Sully" Sullivan para recuperar una fortuna perdida por Fernando de Magallanes hace 500 años. Lo que comienza como un simple trabajo de recuperación se convierte en una carrera emocionante alrededor del mundo para llegar al premio antes que el despiadado Moncada. Si Nate y Sully pueden descifrar las pistas y resolver uno de los misterios más antiguos del mundo, podrían encontrar un tesoro de 5 mil millones de dólares.',
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/rJHC1RUORuUhtfNb4Npclx0xnOf.jpg",
    trailer: "https://www.youtube.com/embed/eHp3MbsCbMg",
  },
  {
    id: 3,
    title: "Jumanji: El Siguiente Nivel",
    year: 2019,
    rating: 6.7,
    duration: "123 min",
    category: "Aventura",
    director: "Jake Kasdan",
    cast: ["Dwayne Johnson", "Jack Black", "Kevin Hart", "Karen Gillan"],
    synopsis:
      "En Jumanji: El Siguiente Nivel, la pandilla está de vuelta pero el juego ha cambiado. Cuando regresan a Jumanji para rescatar a uno de los suyos, descubren que nada es como esperaban. Los jugadores tendrán que enfrentarse a lugares desconocidos e inexplorados, desde áridos desiertos hasta montañas nevadas, para escapar del juego más peligroso del mundo. Con nuevos personajes y avatares diferentes, esta aventura promete ser más épica y desafiante que nunca.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/bB42KDdfWkOvmzmYkmK58ZlCa9P.jpg",
    trailer: "https://www.youtube.com/embed/rBxcF-r9Ibs",
  },
  {
    id: 4,
    title: "Avatar: El Camino del Agua",
    year: 2022,
    rating: 7.6,
    duration: "192 min",
    category: "Aventura",
    director: "James Cameron",
    cast: ["Sam Worthington", "Zoe Saldaña", "Sigourney Weaver", "Kate Winslet"],
    synopsis:
      "Ambientada más de una década después de los acontecimientos de la primera película, Avatar: El Camino del Agua comienza a contar la historia de la familia Sully, los problemas que los persiguen, lo que tienen que hacer para mantenerse a salvo, las batallas que libran para seguir con vida y las tragedias que soportan. Jake Sully y Neytiri han formado una familia y hacen todo lo posible por permanecer juntos. Sin embargo, deben abandonar su hogar y explorar las regiones de Pandora cuando una antigua amenaza reaparece.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    trailer: "https://www.youtube.com/embed/d9MyW72ELq0",
  },
  {
    id: 5,
    title: "Guardianes de la Galaxia Vol. 3",
    year: 2023,
    rating: 7.9,
    duration: "150 min",
    category: "Aventura",
    director: "James Gunn",
    cast: ["Chris Pratt", "Zoe Saldaña", "Dave Bautista", "Karen Gillan"],
    synopsis:
      "Peter Quill, todavía conmocionado por la pérdida de Gamora, debe reunir a su equipo para defender el universo y proteger a uno de los suyos. Una misión que, si no se completa con éxito, podría llevar al final de los Guardianes tal como los conocemos. Los Guardianes se embarcan en una aventura épica que revelará el origen de Rocket y pondrá a prueba los lazos que los unen como familia. Esta es la conclusión emocional de la trilogía que cambiará para siempre el destino de estos héroes cósmicos.",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
    trailer: "https://www.youtube.com/embed/u3V5KDHRQvk",
  },
  {
    id: 6,
    title: "Dungeons & Dragons: Honor Entre Ladrones",
    year: 2023,
    rating: 7.2,
    duration: "134 min",
    category: "Aventura",
    director: "Jonathan Goldstein, John Francis Daley",
    cast: ["Chris Pine", "Michelle Rodriguez", "Regé-Jean Page", "Justice Smith"],
    synopsis:
      "Un ladrón encantador y un grupo de aventureros poco probables emprenden un atraco épico para recuperar una reliquia perdida. Pero las cosas se tuercen peligrosamente cuando se topan con las personas equivocadas. Dungeons & Dragons: Honor entre ladrones trae el rico mundo y el espíritu juguetón del legendario juego de rol a la pantalla grande en una aventura hilarante y llena de acción. La película está repleta de monstruos fantásticos, hechizos poderosos y un humor irreverente que captura la esencia del juego.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/v7UF7ypAqjsFZFdjksjQ7IUpXdn.jpg",
    trailer: "https://www.youtube.com/embed/IiMinixSXII",
  },
  {
    id: 7,
    title: "Jungle Cruise",
    year: 2021,
    rating: 6.6,
    duration: "127 min",
    category: "Aventura",
    director: "Jaume Collet-Serra",
    cast: ["Dwayne Johnson", "Emily Blunt", "Edgar Ramírez", "Jack Whitehall"],
    synopsis:
      "Basada en la famosa atracción de Disneyland, Jungle Cruise es una aventura épica por el Amazonas con el carismático capitán Frank Wolff y la intrépida investigadora Dra. Lily Houghton. Lily viaja desde Londres hasta la selva amazónica y recluta los servicios de Frank para guiarla río abajo en La Quila, su destartalado pero encantador barco. Lily está decidida a descubrir un antiguo árbol con poderes curativos sin precedentes, que posee el poder de cambiar el futuro de la medicina. En esta búsqueda épica, el dúo improbable se encuentra con innumerables peligros y fuerzas sobrenaturales.",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/9dKCd55IuTT5QRs989m9Qlb7d2B.jpg",
    trailer: "https://www.youtube.com/embed/f_HvoipFcA8",
  },
  {
    id: 8,
    title: "The Lost City",
    year: 2022,
    rating: 6.1,
    duration: "112 min",
    category: "Aventura",
    director: "Aaron Nee, Adam Nee",
    cast: ["Sandra Bullock", "Channing Tatum", "Daniel Radcliffe", "Brad Pitt"],
    synopsis:
      "La brillante pero reclusa autora Loretta Sage ha pasado su carrera escribiendo sobre lugares exóticos en sus populares novelas de aventuras románticas protagonizadas por el apuesto modelo de portada Alan. Durante una gira promocional con Alan, Loretta es secuestrada por un excéntrico multimillonario que espera que ella pueda llevarlo al tesoro de la antigua ciudad perdida de su última historia. Decidido a demostrar que puede ser un héroe en la vida real y no solo en las páginas de sus libros, Alan se lanza al rescate. La desventurada pareja deberá trabajar juntos para sobrevivir a los elementos de la jungla y encontrar el antiguo tesoro antes de que se pierda para siempre.",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/neMZH82Stu91d3iqvLdNQfqPPyl.jpg",
    trailer: "https://www.youtube.com/embed/nfKO9rYDmE8",
  },
  {
    id: 9,
    title: "Tomb Raider",
    year: 2018,
    rating: 6.3,
    duration: "119 min",
    category: "Aventura",
    director: "Roar Uthaug",
    cast: ["Alicia Vikander", "Dominic West", "Walton Goggins", "Daniel Wu"],
    synopsis:
      "Lara Croft es la independiente hija de un aventurero excéntrico que desapareció cuando ella era apenas una adolescente. Ahora, con 21 años y sin rumbo en su vida, Lara navega por las caóticas calles de Londres como mensajera en bicicleta. Decidida a forjarse su propio camino, se niega a hacerse cargo del imperio global de su padre, igual de reacia a creer que realmente se ha ido. Aconsejada para enfrentar los hechos y seguir adelante después de siete años sin él, Lara no puede entender qué lo llevó a su misión final a una isla mítica en algún lugar de la costa de Japón. Pero contra toda lógica, Lara decide resolver el misterio de su muerte y se embarca en su primera aventura.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/ePyN2nX9t8SOl70eRW47Q29zUFO.jpg",
    trailer: "https://www.youtube.com/embed/8ndhidEmUbI",
  },
  {
    id: 10,
    title: "Aquaman y el Reino Perdido",
    year: 2023,
    rating: 5.6,
    duration: "124 min",
    category: "Aventura",
    director: "James Wan",
    cast: ["Jason Momoa", "Patrick Wilson", "Amber Heard", "Yahya Abdul-Mateen II"],
    synopsis:
      "Habiendo fracasado en derrotar a Aquaman la primera vez, Black Manta, aún impulsado por la necesidad de vengar la muerte de su padre, no se detendrá ante nada para derrotar a Aquaman de una vez por todas. Esta vez Black Manta es más formidable que nunca y ejerce el poder del mítico Tridente Negro, que desata una fuerza antigua y malévola. Para derrotarlo, Aquaman recurrirá a su hermano encarcelado Orm, el ex Rey de la Atlántida, para forjar una alianza improbable. Juntos, deben dejar de lado sus diferencias para proteger su reino y salvar a la familia de Aquaman, y al mundo, de una destrucción irreversible.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/8xV47NDrjdZDpkVcCFqkdHa3T0C.jpg",
    trailer: "https://www.youtube.com/embed/UGc5Tzz19UY",
  },
  {
    id: 11,
    title: "Shang-Chi y la Leyenda de los Diez Anillos",
    year: 2021,
    rating: 7.4,
    duration: "132 min",
    category: "Aventura",
    director: "Destin Daniel Cretton",
    cast: ["Simu Liu", "Awkwafina", "Tony Leung", "Michelle Yeoh"],
    synopsis:
      "Shang-Chi debe enfrentarse al pasado que pensó que había dejado atrás cuando se ve envuelto en la red de la misteriosa organización de los Diez Anillos. Criado por su padre para ser un asesino, Shang-Chi huyó a San Francisco buscando una vida normal. Pero cuando su pasado lo alcanza, debe confrontar el legado de los Diez Anillos y el padre que lo entrenó para ser un guerrero. Una aventura épica que lo llevará a través de dimensiones místicas y lo obligará a elegir entre la vida que construyó y el destino que siempre estuvo destinado a cumplir.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/xeKZRJwrFAzA5QEYmHYlktXSj9R.jpg",
    trailer: "https://www.youtube.com/embed/8YjFbMbfXaQ",
  },
  {
    id: 12,
    title: "Dune",
    year: 2021,
    rating: 8.0,
    duration: "155 min",
    category: "Aventura",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Rebecca Ferguson", "Oscar Isaac", "Zendaya"],
    synopsis:
      "Una adaptación mítica y emocionalmente cargada de la novela de Frank Herbert, Dune cuenta la historia de Paul Atreides, un joven brillante y talentoso nacido con un gran destino que debe viajar al planeta más peligroso del universo para asegurar el futuro de su familia y su pueblo. Mientras fuerzas malévolas explotan en conflicto por el suministro exclusivo del recurso más preciado del planeta, una mercancía capaz de desbloquear el mayor potencial de la humanidad, solo aquellos que puedan conquistar sus miedos sobrevivirán. Una epopeya de ciencia ficción que explora temas de política, religión, ecología y el destino de la humanidad.",
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=800&fit=crop",
    poster: "https://image.tmdb.org/t/p/original/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    trailer: "https://www.youtube.com/embed/8g18jFHCLXk",
  },
]
