import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  name: string;
  image: string;
  category: string;
  onClick: () => void;
  featured?: boolean;
}

export default function CategoryCard({ name, image, category, onClick, featured = false }: CategoryCardProps) {
  return (
    <Link
      href={`/products?subcategory=${name}`}
      onClick={onClick}
      className="block w-full group relative"
    >
      <div className={`relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-lotus-bg/50 shadow-sm group-hover:shadow-xl transition-all duration-500 ${featured ? "aspect-[3/4] sm:aspect-[2/3]" : "aspect-[3/4]"}`}>
        
        {/* Product Image */}
        <Image
          src={image}
          alt={`Shop ${name}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 will-change-transform"
        />

        {/* Gradient overlay — deepens on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/80 group-hover:via-black/25" />

        {/* Top badge */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-bold tracking-[0.15em] rounded-full border border-white/20 uppercase">
            Shop Now
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex items-end justify-between">
          <div>
            <h3 className="text-white font-bold text-sm sm:text-base tracking-wide drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
              {name}
            </h3>
            <p className="text-white/70 text-[10px] sm:text-xs mt-0.5 font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              Explore collection →
            </p>
          </div>

          {/* Arrow icon */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-400 flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
