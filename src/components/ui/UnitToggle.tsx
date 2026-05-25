import { useState } from "react";

interface UnitToggleProps {
    onChange?: (unit: "cm" | "in") => void;
}

export function UnitToggle({ onChange }: UnitToggleProps) {
    const [unit, setUnit] = useState<"cm" | "in">("cm");

    const handleChange = (selected: "cm" | "in") => {
        setUnit(selected);
        onChange?.(selected);
    };

    return (
        <div className="flex w-25 bg-gray-100 rounded-full p-0.5">
            <button
                onClick={() => handleChange("cm")}
                className={`px-4 py-1 text-xs rounded-full transition-all
          ${unit === "cm"
                        ? "bg-black text-white"
                        : "text-gray-500"
                    }`}
            >
                cm
            </button>
            <button
                onClick={() => handleChange("in")}
                className={`px-4 py-1 text-xs rounded-full transition-all
          ${unit === "in"
                        ? "bg-black text-white"
                        : "text-gray-500"
                    }`}
            >
                in
            </button>
        </div>
    );
}