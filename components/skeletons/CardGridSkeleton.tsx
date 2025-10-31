import ShimmerCard from "./ShimmerCard";

export default function CardGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
     
      {Array(6)
        .fill(0)
        .map((_, index) => (
          <ShimmerCard key={index} />
        ))}
    </div>
  );
}