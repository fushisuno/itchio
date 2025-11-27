import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gamepad,
  Ghost,
  Users,
  Book,
  Music,
  Wrench,
  Monitor,
  Apple,
  DollarSign,
} from "lucide-react";
import { FaLinux } from "react-icons/fa";

const platformIcons = { Windows: Monitor, macOS: Apple, Linux: FaLinux };

const games = [
  {
    id: 1,
    title: "Celeste",
    category: "Platformer / Adventure",
    rating: "4.8",
    description:
      "Celeste é um jogo de plataforma desafiador que conta a história de Madeline e sua jornada para escalar a montanha Celeste.",
    platforms: ["Windows", "macOS", "Linux"],
    price: 79.9,
    isFree: false,
    cover:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg",
    banner:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg",
    isGameJam: false,
    media: [
      "blob:https://store.steampowered.com/e1eb375b-d369-46c3-b721-cdbb403ceab5",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/ss_2a1bb82a0f4b8f1f318a3f1d9e4f5cfa0b4b3c1d.1920x1080.jpg",
      "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
    ],
  },
  {
    id: 2,
    title: "Hollow Knight",
    category: "Metroidvania / Adventure",
    rating: "4.7",
    description:
      "Hollow Knight é um metroidvania atmosférico que explora um reino subterrâneo cheio de inimigos, segredos e exploração intensa.",
    platforms: ["Windows", "macOS", "Linux"],
    price: 0,
    isFree: true,
    cover:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    banner:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    isGameJam: true,
    media: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/ss_5e9e2d4c27c2e5d7b9a2e9d9d3e5f7d6c4c4d2b3.1920x1080.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/ss_3d4f2e6c1b2a4e5c6d7f8e9a0b1c2d3e4f5a6b7c.1920x1080.jpg",
    ],
  },
];

const jamGames = [
  {
    id: 101,
    title: "Pixel Quest Jam",
    category: "Platformer / Adventure",
    rating: "4.5",
    description:
      "Um jogo experimental criado durante uma Game Jam, com gráficos em pixel art e mecânicas inovadoras.",
    platforms: ["Windows", "Linux"],
    price: 0,
    isFree: true,
    cover: "https://via.placeholder.com/300x400.png?text=Pixel+Quest+Jam",
    banner:
      "https://via.placeholder.com/800x400.png?text=Pixel+Quest+Jam+Banner",
    isGameJam: true,
    media: [
      "https://via.placeholder.com/800x400.png?text=Gameplay+1",
      "https://via.placeholder.com/800x400.png?text=Gameplay+2",
    ],
  },
  {
    id: 102,
    title: "Maze Runner Jam",
    category: "Puzzle / Adventure",
    rating: "4.3",
    description:
      "Corrida contra o tempo em labirintos gerados proceduralmente, desenvolvido em 48h durante uma Game Jam.",
    platforms: ["Windows", "macOS"],
    price: 0,
    isFree: true,
    cover: "https://via.placeholder.com/300x400.png?text=Maze+Runner+Jam",
    banner:
      "https://via.placeholder.com/800x400.png?text=Maze+Runner+Jam+Banner",
    isGameJam: true,
    media: [
      "https://via.placeholder.com/800x400.png?text=Gameplay+1",
      "https://via.placeholder.com/800x400.png?text=Gameplay+2",
    ],
  },
  {
    id: 103,
    title: "Soundscape Jam",
    category: "Music / Experimental",
    rating: "4.6",
    description:
      "Uma experiência sonora interativa criada em uma Game Jam, explorando música generativa.",
    platforms: ["Windows", "macOS", "Linux"],
    price: 0,
    isFree: true,
    cover: "https://via.placeholder.com/300x400.png?text=Soundscape+Jam",
    banner:
      "https://via.placeholder.com/800x400.png?text=Soundscape+Jam+Banner",
    isGameJam: true,
    media: [
      "https://via.placeholder.com/800x400.png?text=Gameplay+1",
      "https://via.placeholder.com/800x400.png?text=Gameplay+2",
    ],
  },
];

const categories = [
  "Platformer",
  "Adventure",
  "Metroidvania",
  "Horror",
  "Multiplayer",
  "Visual novels",
  "Simulation",
  "macOS",
  "Roguelike",
  "Linux",
  "Game assets",
  "Tools",
  "Music",
  "Books",
  "On Sale",
  "Free",
  "Top sellers",
];

const categoryIcons = {
  Platformer: Gamepad,
  Adventure: Gamepad,
  Metroidvania: Gamepad,
  Horror: Ghost,
  Multiplayer: Users,
  "Visual novels": Book,
  Simulation: Gamepad,
  macOS: Gamepad,
  Roguelike: Gamepad,
  Linux: Gamepad,
  "Game assets": Wrench,
  Tools: Wrench,
  Music: Music,
  Books: Book,
  "On Sale": Gamepad,
  Free: DollarSign,
  "Top sellers": DollarSign,
};

export default function Home() {
  const [currentGameIndex, setCurrentGameIndex] = useState(0);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const scrollRef = useRef(null);

  const allGames = [...games, ...jamGames];

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * allGames.length);
    setCurrentGameIndex(randomIndex);
  }, []);

  const currentGame = allGames[currentGameIndex];

  const nextMedia = () =>
    setCurrentMediaIndex((prev) => (prev + 1) % currentGame.media.length);
  const prevMedia = () =>
    setCurrentMediaIndex(
      (prev) => (prev - 1 + currentGame.media.length) % currentGame.media.length
    );

  const scrollLeft = () =>
    scrollRef.current?.scrollBy({ left: -250, behavior: "smooth" });
  const scrollRight = () =>
    scrollRef.current?.scrollBy({ left: 250, behavior: "smooth" });

  const filteredGames = selectedCategory
    ? games.filter((game) =>
        game.category.toLowerCase().includes(selectedCategory.toLowerCase())
      )
    : games;

  const PriceBadge = ({ isFree, price }) => (
    <span
      className={`absolute top-2 right-2 text-sm font-semibold px-3 py-1 rounded-lg shadow-md ${
        isFree ? "bg-green-600 text-white" : "bg-yellow-400 text-black"
      }`}
    >
      {isFree ? "Grátis" : `R$ ${price.toFixed(2)}`}
    </span>
  );

  return (
    <main className="w-full min-h-screen bg-base-200">
      {/* Banner principal */}
      <section className="relative w-full min-h-[22rem] sm:h-[26rem] md:h-[30rem] flex items-center">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.5)), url(${currentGame.banner})`,
          }}
        />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="flex-shrink-0 h-40 w-28 sm:h-60 sm:w-40 md:h-[22rem] md:w-[14rem] cursor-pointer">
            <img
              src={currentGame.cover}
              alt={currentGame.title}
              className="h-full w-full object-cover rounded-lg shadow-2xl"
            />
          </div>

          <div className="flex-1 flex flex-col gap-2 text-white relative px-1 sm:px-0">
            <PriceBadge isFree={currentGame.isFree} price={currentGame.price} />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold cursor-pointer">
              {currentGame.title}
            </h2>
            <p className="text-xs sm:text-sm opacity-90">{currentGame.category}</p>
            <p className="text-xs sm:text-sm text-yellow-400">
              Rating: {currentGame.rating} ⭐
            </p>
            <p className="text-xs sm:text-sm opacity-80 line-clamp-3">
              {currentGame.description}
            </p>

            <div className="flex flex-wrap gap-1 sm:gap-2 mt-1">
              {currentGame.platforms.map((plat, idx) => {
                const Icon = platformIcons[plat];
                return (
                  <span
                    key={idx}
                    className="bg-blue-600 text-white text-[10px] sm:text-xs px-2 py-[2px] rounded-full flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    {Icon && <Icon className="w-3 h-3" />}
                    {plat}
                  </span>
                );
              })}
              {currentGame.isGameJam && (
                <span className="bg-purple-600 text-white text-[10px] sm:text-xs px-2 py-[2px] rounded-full shadow-sm cursor-pointer">
                  Game Jam
                </span>
              )}
            </div>

            {/* Carrossel de mídia */}
            <div className="relative flex items-center mt-3 sm:mt-4">
              <button
                onClick={prevMedia}
                className="absolute left-0 z-10 p-1 sm:p-2 bg-black/30 hover:bg-black/50 rounded-full cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </button>

              <div className="overflow-hidden w-full flex justify-center cursor-pointer">
                {currentGame.media[currentMediaIndex].endsWith(".mp4") ? (
                  <video
                    src={currentGame.media[currentMediaIndex]}
                    controls
                    autoPlay
                    loop
                    className="h-28 sm:h-40 md:h-52 rounded-lg shadow-md object-cover"
                  />
                ) : (
                  <img
                    src={currentGame.media[currentMediaIndex]}
                    className="h-28 sm:h-40 md:h-52 rounded-lg shadow-md object-cover"
                  />
                )}
              </div>

              <button
                onClick={nextMedia}
                className="absolute right-0 z-10 p-1 sm:p-2 bg-black/30 hover:bg-black/50 rounded-full cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </button>
            </div>

            <div className="flex justify-center gap-1 sm:gap-2 mt-2">
              {currentGame.media.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${
                    idx === currentMediaIndex ? "bg-yellow-400" : "bg-white/50"
                  } cursor-pointer`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="py-4 px-4 sm:px-8 flex items-center relative">
        <button
          onClick={scrollLeft}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 btn btn-circle btn-xs sm:btn-sm bg-white/30 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto mx-8 sm:mx-10 scrollbar-hidden"
        >
          {categories.map((cat, idx) => {
            const Icon = categoryIcons[cat];
            const active = selectedCategory === cat;
            return (
              <button
                key={idx}
                onClick={() => setSelectedCategory(active ? null : cat)}
                className={`flex items-center gap-2 px-4 py-2 flex-shrink-0 rounded-lg shadow-md transition-all text-sm sm:text-base cursor-pointer ${
                  active ? "bg-blue-600 text-white" : "bg-white text-gray-700"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat}
              </button>
            );
          })}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 btn btn-circle btn-xs sm:btn-sm bg-white/30 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </section>

      {/* Jogos */}
      <section className="px-4 sm:px-8 pb-10">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg sm:text-xl font-bold cursor-pointer">Jogos</h2>
          <button className="btn btn-xs sm:btn-sm btn-outline cursor-pointer">
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-transform hover:-translate-y-1 relative cursor-pointer"
            >
              <img
                src={game.cover}
                className="w-full h-44 sm:h-48 object-cover"
              />
              <PriceBadge isFree={game.isFree} price={game.price} />

              <div className="p-3 sm:p-4">
                <h3 className="font-semibold text-base sm:text-lg">{game.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{game.category}</p>
                <p className="text-xs text-yellow-500 mt-1">
                  Rating: {game.rating} ⭐
                </p>

                <div className="flex flex-wrap gap-1 mt-1">
                  {game.platforms.map((plat, idx) => {
                    const Icon = platformIcons[plat];
                    return (
                      <span
                        key={idx}
                        className="bg-blue-600 text-white text-[10px] sm:text-xs px-2 py-[2px] rounded-full flex items-center gap-1 cursor-pointer"
                      >
                        {Icon && <Icon className="w-3 h-3" />}
                        {plat}
                      </span>
                    );
                  })}
                </div>

                <p className="text-xs mt-2 text-gray-600 line-clamp-3">{game.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Game Jams */}
      <section className="px-4 sm:px-8 pb-12">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg sm:text-xl font-bold cursor-pointer">Game Jams</h2>
          <button className="btn btn-xs sm:btn-sm btn-outline cursor-pointer">
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {jamGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-transform hover:-translate-y-1 relative cursor-pointer"
            >
              <img
                src={game.cover}
                className="w-full h-44 sm:h-48 object-cover"
              />
              <PriceBadge isFree={game.isFree} price={game.price} />

              <div className="p-3 sm:p-4">
                <h3 className="font-semibold text-base sm:text-lg">{game.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{game.category}</p>
                <p className="text-xs text-yellow-500 mt-1">
                  Rating: {game.rating} ⭐
                </p>
                <p className="text-xs mt-2 text-gray-600 line-clamp-3">{game.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
