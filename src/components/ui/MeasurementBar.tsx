import { useModelContext } from "../../context/ModelContext";

export function MeasurementBar({
    label,
    min,
    max,
}: {
    label: string;
    min: number;
    max: number;
}) {
    const { isDark } = useModelContext();

    return (
        <div className="mb-3">
            <div className="flex justify-between mb-1">
                <span className={`text-xs ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {label}
                </span>
                <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                    {min} – {max} cm
                </span>
            </div>
            <div className={`h-1.5 rounded-full overflow-hidden
        ${isDark ? "bg-gray-700" : "bg-gray-100"}`}>
                <div className={`h-full rounded-full w-3/4
          ${isDark ? "bg-white" : "bg-black"}`}
                />
            </div>
        </div>
    );
}