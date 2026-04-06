import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/shared/ui/input';

interface FilterSearchProps {
    value: string;
    onChange: (value: string) => void;
}

/** Search input with magnifier icon, used inside searchable filter sections */
export function FilterSearch({ value, onChange }: FilterSearchProps) {
    return (
        <div className="relative">
            <Input
                placeholder="Search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="h-9 pr-9"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black" />
        </div>
    );
}
