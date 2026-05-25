import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { GenderToggle } from "../ui/GenderToggle";
import { setAge, setHeight, setScreen, setWeight } from "../../store/slice/screenSlice";
import { H1Title, SubTitle } from "../ui/CustomText";
import { UnitToggle } from "../ui/UnitToggle";
import { useModelContext } from "../../context/ModelContext";
import { useState } from "react";

export function WelcomeView({ onShowInfo }: { onShowInfo: () => void }) {
    const dispatch = useDispatch<AppDispatch>();
    const [unit, setUnit] = useState<"cm" | "in">("cm");
    const { age, weight, height } = useSelector((s: RootState) => s.screen.userInput);
    const { isDark } = useModelContext();

    return (
        <div className={`flex flex-col h-full ${isDark ? "bg-gray-900" : "bg-white"}`}>
            <div className="flex-1 px-5 pt-4 flex flex-col items-center overflow-y-auto">
                <H1Title>Welcome to //SAIZ Recommender</H1Title>
                <SubTitle>Let's calculate the size that suits you best</SubTitle>
                <div className="w-full mb-5">
                    <UnitToggle onChange={(u) => setUnit(u)} />
                </div>
                <div className="mb-3 w-full">
                    <p className={`text-xs mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Gender
                    </p>
                    <GenderToggle />
                </div>
                <div className="mb-3 w-full">
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Age
                    </p>
                    <div className={`flex items-center border rounded px-3 py-2
            ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                        <input
                            type="number"
                            value={age ?? ""}
                            onChange={(e) => dispatch(setAge(Number(e.target.value)))}
                            placeholder="27"
                            className={`flex-1 text-xs outline-none bg-transparent
                ${isDark ? "text-white placeholder-gray-600" : "text-black placeholder-gray-400"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            yr
                        </span>
                    </div>
                </div>
                <div className="mb-3 w-full">
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Weight
                    </p>
                    <div className={`flex items-center border rounded px-3 py-2
            ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                        <input
                            type="number"
                            value={weight ?? ""}
                            onChange={(e) => dispatch(setWeight(Number(e.target.value)))}
                            placeholder="80"
                            className={`flex-1 text-xs outline-none bg-transparent
                ${isDark ? "text-white placeholder-gray-600" : "text-black placeholder-gray-400"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {unit}
                        </span>
                    </div>
                </div>
                <div className="mb-4 w-full">
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Height
                    </p>
                    <div className={`flex items-center border rounded px-3 py-2
            ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}>
                        <input
                            type="number"
                            value={height ?? ""}
                            onChange={(e) => dispatch(setHeight(Number(e.target.value)))}
                            placeholder="180"
                            className={`flex-1 text-xs outline-none bg-transparent
                ${isDark ? "text-white placeholder-gray-600" : "text-black placeholder-gray-400"}`}
                        />
                        <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                            {unit}
                        </span>
                    </div>
                </div>
                <button
                    onClick={onShowInfo}
                    className={`text-xs underline mb-4
            ${isDark ? "text-gray-500" : "text-gray-400"} cursor-pointer`}
                >
                    How does this work?
                </button>
            </div>
            <div className="px-5 pb-5 pt-3">
                <button
                    onClick={() => dispatch(setScreen(2))}
                    className={`w-full py-3 text-sm rounded-full font-medium
            ${isDark ? "bg-white text-black" : "bg-black text-white"} cursor-pointer`}
                >
                    Get your size recommendation
                </button>
            </div>

        </div>
    );
}