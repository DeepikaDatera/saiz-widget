export interface ProductMeasurement {
    productSize: string;
    chest: number;
    waist: number;
    hip: number;
    length: number;
    chestRange: { min: number; max: number; display: boolean };
    waistRange: { min: number; max: number; display: boolean };
    hipRange: { min: number; max: number; display: boolean };
    lengthRange: { min: number; max: number; display: boolean };
}

export interface Product {
    id: string;
    name: string;
    brandCode: string;
    productCode: string;
    productName?: string;
    isActive: boolean;
    garmentType: string;
    productGenderType: string;
    availableSizes: string[];
    productMeasurements: ProductMeasurement[];
    display: {
        chest: boolean;
        waist: boolean;
        hip: boolean;
        length: boolean;
    };
}