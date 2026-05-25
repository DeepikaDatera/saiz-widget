import { useModelContext } from "../../context/ModelContext";

export const H1Title = ({ children }: { children: React.ReactNode }) => {
    const { isDark } = useModelContext();
    return (
        <h2 className={`text-lg text-center max-w-50 font-bold mb-0.5
      ${isDark ? "text-white" : "text-black"}`}>
            {children}
        </h2>
    );
};

export const SubTitle = ({ children }: { children: React.ReactNode }) => {
    const { isDark } = useModelContext();
    return (
        <p className={`text-xs mb-4
      ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {children}
        </p>
    );
};