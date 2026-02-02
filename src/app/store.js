import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todoSlice"


const saved = JSON.parse(localStorage.getItem("todos") || "[]");
const preloadedState = { todo: { value: saved } };

export const store = configureStore({
  reducer: { todo: todoReducer },
  preloadedState,
});

store.subscribe(() => {
  localStorage.setItem("todos", JSON.stringify(store.getState().todo.value));
});
