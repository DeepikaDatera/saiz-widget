import { Screen1 } from "../pages/Screen1";
import { Screen2 } from "../pages/Screen2";

const SCREEN_REGISTRY: Record<string, {
    Screen1: React.ComponentType;
    Screen2: React.ComponentType;
}> = {
    ohapril: { Screen1, Screen2 },
    default: { Screen1, Screen2 },
};

export function ScreenFactory(brandCode: string) {
    return (
        SCREEN_REGISTRY[brandCode.toLowerCase()] ?? SCREEN_REGISTRY.default
    );
}