import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store";
import { setSelectedSize } from "../../store/slice/screenSlice";
import { useModelContext } from "../../context/ModelContext";

export function SizeSelector({ sizes, value }: { sizes: string[], value?: string }) {
    const dispatch = useDispatch<AppDispatch>();
    const selected = useSelector((s: RootState) => s.screen.userInput.selectedSize);
    const { isDark } = useModelContext();
    const activeSize = selected ?? value;

    return (
        <div className="flex gap-2">
            {sizes.map((size) => (
                <button
                    key={size}
                    onClick={() => dispatch(setSelectedSize(size))}
                    className={`flex-1 py-2 text-xs rounded border transition-all
            ${activeSize === size
                            ? isDark
                                ? "bg-white text-black border-white"
                                : "bg-black text-white border-black"
                            : isDark
                                ? "bg-transparent text-gray-400 border-gray-600 hover:border-gray-400"
                                : "bg-white text-black border-gray-300 hover:border-black"
                        }`}
                >
                    {size}
                </button>
            ))}
        </div>
    );
}