import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ProductService } from "../../util/service/productService";
import { mapProduct } from "../../util/mapper/productMapper";
import type { Product } from "../../util/types/prodcut.type";


const service = new ProductService();

export const fetchProduct = createAsyncThunk(
    "product/fetch",
    async ({ brandCode, productCode }: { brandCode: string; productCode: string }) => {
        const raw = await service.getProduct(brandCode, productCode);
        return mapProduct(raw);
    }
);

const productSlice = createSlice({
    name: "product",
    initialState: {
        data: null as Product | null,
        loading: false,
        error: null as string | null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed";
            });
    },
});

export default productSlice.reducer;