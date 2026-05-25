import { useState } from "react";
import { UnitToggle } from "../ui/UnitToggle";

export function ManualView({ onBack }: { onBack: () => void }) {
    const [unit, setUnit] = useState<"cm" | "in">("cm");
    const [chest, setChest] = useState<string>("80");
    const [waist, setWaist] = useState<string>("80");
    const [hips, setHips] = useState<string>("80");

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 px-5 pt-4 overflow-y-auto">

                <button
                    onClick={onBack}
                    className="flex items-center gap-1 text-xs text-gray-400 mb-4 hover:text-black transition-colors"
                >
                    ← Back
                </button>

                <h2 className="text-lg font-semibold text-black mb-1">
                    Enter your exact measurements
                </h2>
                <p className="text-xs text-gray-400 text-center mb-4">
                    Lorem ipsum dolor sit amet consectetur,
                    bibendum eu auctor arcu.
                </p>

                <div className="flex justify-center mb-5">
                    <UnitToggle onChange={(u) => setUnit(u)} />
                </div>

                <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 mb-3">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-black">Chest</span>
                        <span className="text-[10px] text-gray-400">{unit}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-300">{Number(chest) - 1}</span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={chest}
                            onChange={(e) => setChest(e.target.value)}
                            className="w-10 text-sm font-bold text-black text-center outline-none border-none bg-transparent"
                        />
                        <span className="text-xs text-gray-300">{Number(chest) + 1}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 mb-3">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-black">Waist</span>
                        <span className="text-[10px] text-gray-400">{unit}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-300">{Number(waist) - 1}</span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={waist}
                            onChange={(e) => setWaist(e.target.value)}
                            className="w-10 text-sm font-bold text-black text-center outline-none border-none bg-transparent"
                        />
                        <span className="text-xs text-gray-300">{Number(waist) + 1}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 mb-3">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-black">Hips</span>
                        <span className="text-[10px] text-gray-400">{unit}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-300">{Number(hips) - 1}</span>
                        <input
                            type="text"
                            inputMode="numeric"
                            value={hips}
                            onChange={(e) => setHips(e.target.value)}
                            className="w-10 text-sm font-bold text-black text-center outline-none border-none bg-transparent"
                        />
                        <span className="text-xs text-gray-300">{Number(hips) + 1}</span>
                    </div>
                </div>

            </div>

            <div className="px-5 pb-5 mt-auto">
                <button className="w-full py-3 bg-black text-white text-sm rounded-full font-medium">
                    🛍 Shop now
                </button>
            </div>
        </div>
    );
}