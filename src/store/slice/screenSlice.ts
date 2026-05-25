import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Gender = "male" | "female" | "other" | null;
type Screen = 1 | 2;

const screenSlice = createSlice({
    name: "screen",
    initialState: {
        current: 1 as Screen,
        modalOpen: false,
        userInput: {
            gender: null as Gender,
            age: null as number | null,
            weight: null as number | null,
            height: null as number | null,
            selectedSize: null as string | null,
        },
    },
    reducers: {
        setScreen(state, action: PayloadAction<Screen>) {
            state.current = action.payload;
        },
        openModal(state) {
            state.modalOpen = true;
        },
        closeModal(state) {
            state.modalOpen = false;
            state.current = 1;
        },
        setGender(state, action: PayloadAction<Gender>) {
            state.userInput.gender = action.payload;
        },
        setAge(state, action: PayloadAction<number>) {
            state.userInput.age = action.payload;
        },
        setWeight(state, action: PayloadAction<number>) {
            state.userInput.weight = action.payload;
        },
        setHeight(state, action: PayloadAction<number>) {
            state.userInput.height = action.payload;
        },
        setSelectedSize(state, action: PayloadAction<string>) {
            state.userInput.selectedSize = action.payload;
        },
    },
});

export const {
    setScreen,
    openModal,
    closeModal,
    setGender,
    setAge,
    setWeight,
    setHeight,
    setSelectedSize,
} = screenSlice.actions;

export default screenSlice.reducer;