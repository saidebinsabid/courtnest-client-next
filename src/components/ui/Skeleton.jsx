import React from "react";

/** Shimmer skeleton block. Compose several to build loading placeholders. */
const Skeleton = ({ className = "" }) => (
  <div className={`skeleton-shimmer rounded-lg ${className}`} />
);

/** Ready-made card-shaped skeleton for grids of cards. */
export const SkeletonCard = ({ className = "" }) => (
  <div className={`rounded-2xl border border-black/5 bg-gray-100 p-4 ${className}`}>
    <Skeleton className="h-44 w-full" />
    <Skeleton className="mt-4 h-5 w-2/3" />
    <Skeleton className="mt-2 h-4 w-1/2" />
    <Skeleton className="mt-4 h-9 w-full" />
  </div>
);

export default Skeleton;
