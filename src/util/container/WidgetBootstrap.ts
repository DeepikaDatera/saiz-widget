import type { WidgetConfig } from "../types/widget.types";

export function readConfig(): WidgetConfig {
    const el = document.getElementById("saiz-widget-container");

    if (!el) {
        throw new Error("SAIZ: #saiz-widget-container div not found on page.");
    }

    return {
        brandCode: el.dataset.brandcode ?? "",
        productCode: el.dataset.productcode ?? "",
        visitorId: el.dataset.visitorid ?? "",
        language: el.dataset.language ?? "en-us",
    };
}