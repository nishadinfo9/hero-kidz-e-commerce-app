const ProductDetailsSkeleton = () => {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Image */}
        <div className="h-80 bg-gray-300 rounded-xl"></div>

        {/* Info */}
        <div className="space-y-4">
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>

          <div className="flex gap-3">
            <div className="h-4 bg-gray-300 rounded w-16"></div>
            <div className="h-4 bg-gray-300 rounded w-20"></div>
          </div>

          <div className="h-8 bg-gray-300 rounded w-40"></div>
          <div className="h-10 bg-gray-300 rounded w-full md:w-40"></div>

          <div className="space-y-2 mt-6">
            <div className="h-4 bg-gray-300 rounded w-48"></div>
            <div className="h-4 bg-gray-300 rounded w-full"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          </div>
        </div>
      </div>

      <div className="mt-10 h-40 bg-gray-300 rounded-xl"></div>
      <div className="mt-8 h-32 bg-gray-300 rounded-xl"></div>
    </div>
  );
};

export default ProductDetailsSkeleton;
