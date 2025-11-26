import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserModel } from "../Models/UserModel";

const userSlice = createSlice({
    name: "user",
    initialState: null as UserModel | null,
    reducers: {
        setUser: (_state, action: PayloadAction<UserModel | null>) => action.payload,
    },
});

export const { setUser } = userSlice.actions;

export const store = configureStore({
    reducer: {
        user: userSlice.reducer,
    },
});

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

