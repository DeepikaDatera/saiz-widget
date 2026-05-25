/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { toggleTheme } from "../store/slice/themeSlice";

const BRAND_STYLES: Record<string, { accentColor: string }> = {
    ohapril: { accentColor: "#f97316" },
    default: { accentColor: "#111111" },
};

const ModelContext = createContext<{
    isDark: boolean;
    accentColor: string;
    toggle: () => void;
} | null>(null);

export function ModelProvider({
    brandCode,
    children,
}: {
    brandCode: string;
    children: ReactNode;
}) {
    const dispatch = useDispatch<AppDispatch>();
    const theme = useSelector((state: RootState) => state.theme.value);

    const brand = BRAND_STYLES[brandCode.toLowerCase()] ?? BRAND_STYLES.default;

    return (
        <ModelContext.Provider
            value={{
                isDark: theme === "dark",
                accentColor: brand.accentColor,
                toggle: () => dispatch(toggleTheme()),
            }}
        >
            {children}
        </ModelContext.Provider>
    );
}

export function useModelContext() {
    const ctx = useContext(ModelContext);
    if (!ctx) throw new Error("not found");
    return ctx;
}