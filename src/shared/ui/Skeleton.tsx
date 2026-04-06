import React from "react";

type SkeletonLinesProps = {
  lines?: number;           // number of lines
  width?: string | number;  // width of each line (can be % or px)
  height?: number;          // height of each line in px
  gap?: number;             // space between lines
  className?: string;       // extra classes
};

export const Skeleton: React.FC<SkeletonLinesProps> = ({
  lines = 3,
  width = "100%",
  height = 16,
  gap = 8,
  className = "",
}) => {
  return (
    <div className={`flex flex-col ${className}`} style={{ gap }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="bg-gray-200 animate-pulse rounded-md"
          style={{ width, height }}
        />
      ))}
    </div>
  );
};
export default Skeleton;
