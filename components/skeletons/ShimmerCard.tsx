export default function ShimmerCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 animate-pulse">
      {/* Image */}
      <div className="relative h-56 w-full bg-slate-200" />

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Title and Location Tag */}
        <div className="flex justify-between items-start">
          <div className="h-6 w-1/2 bg-slate-200 rounded-md" />
          <div className="h-6 w-1/4 bg-slate-200 rounded-md" />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-slate-200 rounded-md" />
          <div className="h-4 w-5/6 bg-slate-200 rounded-md" />
        </div>

        {/* Footer (Price & Button) */}
        <div className="flex items-center justify-between pt-4">
          <div className="h-7 w-1/3 bg-slate-200 rounded-md" />
          <div className="h-10 w-1/3 bg-slate-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}