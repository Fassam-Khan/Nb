"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "@/redux/features/authSlice";

export default function AuthProvider({ children }) {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getUser());
    }, [dispatch]);

    return children;
}