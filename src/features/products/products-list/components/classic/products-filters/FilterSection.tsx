import React from 'react';

interface FilterSectionProps {
    title: React.ReactNode;
    onClear?: () => void;
    children: React.ReactNode;
    noBorder?: boolean;
}

/** Renders the title row and optional Clear button shared by all filter sections */
export function FilterSection({ title, onClear, children, noBorder }: FilterSectionProps) {
    return (
        <div className={`flex flex-col gap-4 mb-6 ${noBorder ? '' : 'border-b pb-6'}`}>
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">{title}</h3>
                {onClear && (
                    <button
                        className="text-xs text-gray-500 underline cursor-pointer hover:text-gray-700"
                        onClick={onClear}
                    >
                        Clear
                    </button>
                )}
            </div>
            {children}
        </div>
    );
}
