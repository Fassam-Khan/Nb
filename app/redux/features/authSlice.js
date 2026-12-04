import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getUser = createAsyncThunk(
    "auth/getUser",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get("/api/auth/me");

            return res.data.user;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "User not found"
            );
        }
    }
);

const initialState = {
    user: null,
    loading: true,
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            state.loading = false;
        },

        clearUser: (state) => {
            state.user = null;
            state.loading = false;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(getUser.pending, (state) => {
                state.loading = true;
            })

            .addCase(getUser.fulfilled, (state, action) => {
                state.user = action.payload;
                state.loading = false;
            })

            .addCase(getUser.rejected, (state) => {
                state.user = null;
                state.loading = false;
            });
    },
});

export const { setUser, clearUser } = authSlice.actions;

export default authSlice.reducer;