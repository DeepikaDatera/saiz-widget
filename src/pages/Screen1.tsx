import { useState } from "react";
import { HowItWorksView } from "../components/screen1/HowItWorksView";
import { WelcomeView } from "../components/screen1/WelcomeView";

export function Screen1() {
    const [showInfo, setShowInfo] = useState(false);
    console.log(showInfo, "dddddddddddddddddddddd");

    if (showInfo) {
        return <HowItWorksView onBack={() => setShowInfo(false)} />;
    }

    return <WelcomeView onShowInfo={() => setShowInfo(true)} />;
}