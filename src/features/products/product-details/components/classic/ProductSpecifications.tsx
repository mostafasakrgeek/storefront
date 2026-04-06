import React from "react";

interface Specification {
  label: string;
  value: string;
}

interface ProductSpecificationsProps {
  specifications: Specification[];
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  specifications,
}) => {
  return (
    <div>
      <h3 className="mb-4 text-black font-medium text-md">
        Specifications
      </h3>

      <div className="flex flex-col gap-2 ">
        {specifications.map((spec, index) => {
          const isGreyRow = index % 2 === 0; 

          return (
            <div key={spec.label} className="flex w-full justify-between items-center">
              {/* Label */}
              <div
                className={`flex-1 px-5 py-3 text-sm text-black rounded-l-md 
                  ${isGreyRow ? "bg-gray-100" : "bg-white"}`}
              >
                {spec.label}
              </div>

              {/* Value */}
              <div
                className={`flex-[2] px-5 py-3 text-sm font-medium text-black rounded-r-md
                  ${isGreyRow ? "bg-gray-100" : "bg-white"}`}
              >
                {spec.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductSpecifications;
