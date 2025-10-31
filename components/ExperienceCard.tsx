import Link from "next/link";
import Image from "next/image";
import { IExperience } from "@/types/experience";

interface ExperienceCardProps {
  experience: IExperience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Link href={`/experiences/${experience._id}`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col border border-gray-100">
        {/* Image */}
        <div className="relative h-56 w-full">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex-grow flex flex-col">
          {/* Title & Location */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-slate-800 line-clamp-2">
              {experience.title}
            </h3>
            <span className="inline-block bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-md flex-shrink-0 ml-2">
              {experience.location.split(',')[0]} {/* Shows only the city */}
            </span>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-grow">
            {experience.description}
          </p>

          {/* Footer: Price & Button */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div>
              <span className="text-sm text-slate-500">From</span>
              <p className="text-xl font-bold text-slate-800">
                ₹{experience.basePrice.toLocaleString()}
              </p>
            </div>
            <div className="bg-yellow-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-yellow-600 transition-colors duration-300">
              View Details
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}