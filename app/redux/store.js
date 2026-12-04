import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/app/redux/features/authSlice"

export const makeStore = () => {
    return configureStore({
        reducer: {
            auth: authReducer,
        },
    });
};