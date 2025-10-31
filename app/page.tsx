"use client";

import { useEffect, useState } from "react";
import ExperienceCard from "@/components/ExperienceCard";
import CardGridSkeleton from "@/components/skeletons/CardGridSkeleton"; 
import ErrorMessage from "@/components/ErrorMessage";
import { IExperience } from "@/types/experience";

export default function Home() {
  const [experiences, setExperiences] = useState<IExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const categories = [
    "All",
    "Adventure",
    "Water Sports",
    "Trekking",
    "Cruise",
    "Wildlife",
    "Cultural",
  ];

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/experiences");
      const result = await response.json();

      if (result.success) {
        setExperiences(result.data);
      } else {
        setError(result.error || "Failed to load experiences");
      }
    } catch (err: any)
    {
      setError(err.message || "Something went wrong");
    } finally {
     
      setLoading(false);
    }
  };

  const filteredExperiences = experiences
    .filter((exp) =>
      selectedCategory === "All" ? true : exp.category === selectedCategory
    )
    .filter((exp) =>
      exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-50 to-indigo-100 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 text-balance">
            Discover Your Next Adventure
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto text-balance">
            Book unique travel experiences across India. From thrilling activities to cultural tours.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by title or location..."
                className="w-full px-6 py-4 border border-gray-300 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-yellow-600 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10">
        {/* Category Filter */}
        <div className="mb-10 flex justify-center flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Experiences Grid */}
        {loading ? (
          <CardGridSkeleton /> 
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchExperiences} />
        ) : filteredExperiences.length === 0 ? (
          <div className="text-center py-20">
            {/* ... No experiences UI ... */}
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-slate-600">
              Showing {filteredExperiences.length} experience
              {filteredExperiences.length !== 1 ? "s" : ""}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExperiences.map((experience) => (
                <ExperienceCard key={experience._id} experience={experience} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}