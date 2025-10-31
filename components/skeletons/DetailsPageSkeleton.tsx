export default function DetailsPageSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button Skeleton */}
        <div className="h-6 w-24 bg-slate-200 rounded-md mb-6 animate-pulse" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative h-96 w-full rounded-2xl bg-slate-200 animate-pulse" />
            
            {/* Title */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 space-y-3">
              <div className="h-8 w-3/4 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-5 w-full bg-slate-200 rounded-md animate-pulse" />
              <div className="h-5 w-1/2 bg-slate-200 rounded-md animate-pulse" />
            </div>

            {/* Date Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="h-6 w-1/3 bg-slate-200 rounded-md mb-4 animate-pulse" />
              <div className="flex flex-wrap gap-3">
                <div className="h-10 w-20 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-10 w-20 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-10 w-20 bg-slate-200 rounded-lg animate-pulse" />
              </div>
            </div>

            {/* Time Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="h-6 w-1/3 bg-slate-200 rounded-md mb-4 animate-pulse" />
              <div className="flex flex-wrap gap-3">
                <div className="h-10 w-24 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-10 w-24 bg-slate-200 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 sticky top-24 space-y-4">
              <div className="h-6 w-1/2 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-8 w-1/3 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-5 w-full bg-slate-200 rounded-md animate-pulse" />
              <div className="h-5 w-full bg-slate-200 rounded-md animate-pulse" />
              <div className="border-t border-slate-200 pt-4">
                <div className="h-6 w-full bg-slate-200 rounded-md animate-pulse" />
              </div>
              <div className="h-12 w-full bg-slate-200 rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}