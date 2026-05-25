import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slice/productSlice";
import screenReducer from "./slice/screenSlice";
import themeReducer from "./slice/themeSlice";
export const store = configureStore({
    reducer: {
        product: productReducer,
        screen: screenReducer,
        theme: themeReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;