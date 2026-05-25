import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";
import { setScreen } from "../../store/slice/screenSlice";
import { H1Title } from "../ui/CustomText";
import { useModelContext } from "../../context/ModelContext";

const STEPS = [
    "By entering these details, we can calculate your probable size, all info will be compared with the sizes of the selected brand to recommend the best size for you.",
    "This information you provide will remain anonymous and only be used for recommending your size.",
    "Help us to improve the number of returns and create a positive and sustainable system for recommending your size.",
];

export function HowItWorksView({ onBack }: { onBack: () => void }) {
    const dispatch = useDispatch<AppDispatch>();
    const { isDark } = useModelContext();

    return (
        <div className={`flex flex-col h-full w-full ${isDark ? "bg-gray-900" : "bg-white"}`}>
            <div className="flex flex-col items-start gap-2 p-4">

                <button
                    onClick={onBack}
                    className={`text-xs ${isDark ? "text-gray-400" : "text-gray-400"}`}
                >
                    ← Back
                </button>

                <H1Title>How //SAIZ works</H1Title>

                <div className="space-y-4 w-full">
                    {STEPS.map((step, i) => (
                        <div
                            key={i}
                            className={`flex flex-col items-end gap-2 border rounded-lg p-3
                ${isDark ? "border-gray-700" : "border-gray-200"}`}
                        >
                            <p className={`text-xs font-medium leading-relaxed
                ${isDark ? "text-gray-300" : "text-gray-900"}`}>
                                {step}
                            </p>
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0
                ${isDark ? "border-gray-600" : "border-gray-300"}`}>
                                <span className={`text-[10px] ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                    {i + 1}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            <div className="px-5 pb-5 mt-auto">
                <button
                    onClick={() => dispatch(setScreen(2))}
                    className={`w-full py-3 text-sm rounded-full font-medium
            ${isDark ? "bg-white text-black" : "bg-black text-white"}`}
                >
                    Get your size recommendation
                </button>
            </div>
        </div>
    );
}