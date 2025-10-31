export default function ResultSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 text-center max-w-md w-full border border-gray-100 animate-pulse">
      {/* Icon Placeholder */}
      <div className="flex justify-center mb-6">
        <div className="bg-slate-200 rounded-full w-20 h-20" />
      </div>

      {/* Title Placeholder */}
      <div className="h-8 w-3/4 bg-slate-200 rounded-md mb-4 mx-auto" />
      
      {/* Subtitle Placeholder */}
      <div className="h-5 w-1/2 bg-slate-200 rounded-md mb-8 mx-auto" />
      
      {/* Button Placeholder */}
      <div className="h-12 w-1/2 bg-slate-200 rounded-lg mx-auto" />
    </div>
  );
}