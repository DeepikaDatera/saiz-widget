import type { Product, ProductMeasurement } from "../types/prodcut.type";

export function mapProduct(raw: Product) {
    const measurements: ProductMeasurement[] = (
        raw.productMeasurements ?? []
    ).map((m: ProductMeasurement) => ({
        productSize: m.productSize ?? "",
        chest: m.chest ?? 0,
        waist: m.waist ?? 0,
        hip: m.hip ?? 0,
        length: m.length ?? 0,
        chestRange: m.chestRange ?? { min: 0, max: 0, display: false },
        waistRange: m.waistRange ?? { min: 0, max: 0, display: false },
        hipRange: m.hipRange ?? { min: 0, max: 0, display: false },
        lengthRange: m.lengthRange ?? { min: 0, max: 0, display: false },
    }));

    const availableSizes = measurements.map((m) => m.productSize);

    return {
        id: raw.id ?? "",
        name: raw.productName ?? "",
        brandCode: raw.brandCode ?? "",
        productCode: raw.productCode ?? "",
        isActive: raw.isActive ?? false,
        garmentType: raw.garmentType ?? "",
        productGenderType: raw.productGenderType ?? "",
        availableSizes,
        productMeasurements: measurements,
        display: {
            chest: raw.display?.chest ?? false,
            waist: raw.display?.waist ?? false,
            hip: raw.display?.hip ?? false,
            length: raw.display?.length ?? false,
        },
    };
}