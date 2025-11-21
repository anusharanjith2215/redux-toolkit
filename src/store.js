// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import  counterSlice  from './Redux-Toolkit/CounterSlice/CounterSlice';

export const store = configureStore({
    reducer: {
        counterSlice : counterSlice
    },
});