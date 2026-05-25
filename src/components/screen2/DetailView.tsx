import { useState } from "react";
import { UnitToggle } from "../ui/UnitToggle";
import { useModelContext } from "../../context/ModelContext";

export function DetailView({ onBack }: { onBack: () => void }) {
    const { isDark } = useModelContext();
    const [unit, setUnit] = useState<"cm" | "in">("cm");
    const [chest, setChest] = useState<string>("80");
    const [waist, setWaist] = useState<string>("80");
    const [hips, setHips] = useState<string>("80");

    return (
        <div className={`flex flex-col h-full ${isDark ? "bg-gray-900" : "bg-white"}`}>
            <div className="flex-1 px-5 pt-4 flex flex-col overflow-y-auto">

                <button
                    onClick={onBack}
                    className={`text-xs mb-3 text-left ${isDark ? "text-gray-400" : "text-gray-400"}`}
                >
                    ← Back
                </button>

                <h2 className={`text-lg font-bold text-center mb-1
          ${isDark ? "text-white" : "text-black"}`}>
                    Enter your exact measurements
                </h2>

                <p className={`text-xs text-center mb-4
          ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    Lorem ipsum dolor sit amet consectetur,
                    bibendum eu auctor arcu.
                </p>

                <div className="flex justify-center mb-5">
                    <UnitToggle onChange={(u) => setUnit(u)} />
                </div>

                <div className={`flex items-center justify-between border rounded-xl px-4 py-3 mb-3
          ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                    <div className="flex items-center gap-1">
                        <span className={`text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                            Chest
                        </span>
                        <span className={`text-[10px] ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {unit}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(chest) - 1}
                        </span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={chest}
                            onChange={(e) => setChest(e.target.value)}
                            className={`w-10 text-sm font-bold text-center outline-none bg-transparent
                ${isDark ? "text-white" : "text-black"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(chest) + 1}
                        </span>
                    </div>
                </div>

                <div className={`flex items-center justify-between border rounded-xl px-4 py-3 mb-3
          ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                    <div className="flex items-center gap-1">
                        <span className={`text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                            Waist
                        </span>
                        <span className={`text-[10px] ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {unit}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(waist) - 1}
                        </span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={waist}
                            onChange={(e) => setWaist(e.target.value)}
                            className={`w-10 text-sm font-bold text-center outline-none bg-transparent
                ${isDark ? "text-white" : "text-black"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(waist) + 1}
                        </span>
                    </div>
                </div>

                <div className={`flex items-center justify-between border rounded-xl px-4 py-3 mb-3
          ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                    <div className="flex items-center gap-1">
                        <span className={`text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                            Hips
                        </span>
                        <span className={`text-[10px] ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {unit}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(hips) - 1}
                        </span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={hips}
                            onChange={(e) => setHips(e.target.value)}
                            className={`w-10 text-sm font-bold text-center outline-none bg-transparent
                ${isDark ? "text-white" : "text-black"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            {Number(hips) + 1}
                        </span>
                    </div>
                </div>

            </div>

            <div className="px-5 pb-5 pt-3">
                <button
                    className={`w-full py-3 text-sm rounded-full font-medium
            ${isDark ? "bg-white text-black" : "bg-black text-white"}`}
                >
                    Shop now
                </button>
            </div>
        </div>
    );
}