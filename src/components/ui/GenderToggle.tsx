import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store";
import { setGender } from "../../store/slice/screenSlice";

const OPTIONS = ["male", "female", "other"] as const;

export function GenderToggle() {
    const dispatch = useDispatch<AppDispatch>();
    const selected = useSelector((s: RootState) => s.screen.userInput.gender);

    return (
        <div className="flex gap-2">
            {OPTIONS.map((opt) => (
                <button
                    key={opt}
                    onClick={() => dispatch(setGender(opt))}
                    className={`flex-1 py-1.5 capitalize text-xs rounded-lg border transition-all
            ${selected === opt.toLowerCase()
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-gray-300"
                        }`}
                >
                    {opt}
                </button>
            ))}
        </div>
    );
}