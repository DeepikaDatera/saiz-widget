import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { readConfig } from "../util/container/WidgetBootstrap";
import { fetchProduct } from "../store/slice/productSlice";

const config = readConfig();

export function useWidget() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((s: RootState) => s.product);

    useEffect(() => {
        dispatch(fetchProduct({
            brandCode: config.brandCode,
            productCode: config.productCode,
        }));
    }, []);

    return {
        config,
        loading,
        error,
        isActive: data?.isActive ?? false,
    };
}