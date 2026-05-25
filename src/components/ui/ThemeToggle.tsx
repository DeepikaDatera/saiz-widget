import { useModelContext } from "../../context/ModelContext";

export function ThemeToggle() {
    const { isDark, toggle } = useModelContext();

    return (
        <button
            onClick={toggle}
            className="text-xs px-2 py-1 rounded border border-gray-200 hover:bg-gray-100 transition-all"
        >
            {isDark ? "Light" : "Dark"}
        </button>
    );
}