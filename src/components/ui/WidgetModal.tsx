import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store";
import { useModelContext } from "../../context/ModelContext";
import { ScreenFactory } from "../../factory/ScreenFactory";
import { closeModal } from "../../store/slice/screenSlice";
import { ThemeToggle } from "./ThemeToggle";

export function WidgetModal({ brandCode }: { brandCode: string }) {
    const dispatch = useDispatch<AppDispatch>();
    const isOpen = useSelector((s: RootState) => s.screen.modalOpen);
    const currentScreen = useSelector((s: RootState) => s.screen.current);
    const { isDark } = useModelContext();

    if (!isOpen) return null;

    const { Screen1, Screen2 } = ScreenFactory(brandCode);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div
                className={`
          w-[340px] min-h-[580px] rounded-2xl flex flex-col
          border shadow-xl overflow-hidden
          ${isDark
                        ? "bg-gray-900 text-white border-gray-700"
                        : "bg-white text-black border-gray-200"
                    }
        `}
            >

                <div className="flex items-center justify-between px-5 py-3">
                    <span className="text-xs font-semibold tracking-widest text-gray-400">
            // SAIZ
                    </span>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            onClick={() => dispatch(closeModal())}
                            className="text-gray-400 text-sm hover:text-black transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                <div className="flex gap-1 px-5">
                    <div
                        className={`h-0.5 flex-1 rounded-full transition-colors
              ${currentScreen === 1 ? "bg-black" : "bg-gray-200"}`}
                    />
                    <div
                        className={`h-0.5 flex-1 rounded-full transition-colors
              ${currentScreen === 2 ? "bg-black" : "bg-gray-200"}`}
                    />
                </div>

                <div className="flex-1 overflow-hidden">
                    {currentScreen === 1 ? <Screen1 /> : <Screen2 />}
                </div>

            </div>
        </div>
    );
}