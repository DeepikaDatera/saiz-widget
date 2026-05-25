export interface WidgetConfig {
    brandCode: string;
    productCode: string;
    visitorId: string;
    language: string;
}

export type ThemeType = "light" | "dark";

export type ScreenType = 1 | 2;

export interface UserInput {
    gender: "male" | "female" | "other" | null;
    age: number | null;
    weight: number | null;
    height: number | null;
    selectedSize: string | null;
}