const ProductCardSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow-md animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-gray-300 rounded-t-lg"></div>

      {/* Content */}
      <div className="card-body p-4 space-y-3">
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>

        <div className="flex justify-between">
          <div className="h-4 bg-gray-300 rounded w-16"></div>
          <div className="h-4 bg-gray-300 rounded w-12"></div>
        </div>

        <div className="h-6 bg-gray-300 rounded w-24"></div>

        <div className="h-9 bg-gray-300 rounded w-full"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
