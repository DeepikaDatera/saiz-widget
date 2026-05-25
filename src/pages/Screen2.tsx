import { useState } from "react";
import { DetailView } from "../components/screen2/DetailView";
import { ResultView } from "../components/screen2/ResultView"
export function Screen2() {
    const [showDetail, setShowDetail] = useState(false);

    if (showDetail) {
        return <DetailView onBack={() => setShowDetail(false)} />;
    }

    return <ResultView onShowDetail={() => setShowDetail(true)} />;
}