import axios from "axios";

const BASE_URL = "https://staging-saiz-app.com/api/Product";
const API_KEY = "1fabc8404abd4f60b619b57a3d1790a8";

export class ProductService {
    async getProduct(brandCode: string, productCode: string) {
        const response = await axios.get(
            `${BASE_URL}/GetProductForWidget/${brandCode}/${productCode}`,
            {
                headers: {
                    "SAIZ-API-KEY": API_KEY,
                },
            }
        );
        return response.data;
    }
}