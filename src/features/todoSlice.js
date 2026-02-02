import { createSlice } from "@reduxjs/toolkit";

/*
  Todo {
    id: string          (uuid or Date.now)
    text: string
    done: boolean
  }
*/

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    value: [],
  },
  reducers: {
    addToDo(state, action) {
      state.value.push({
        id: crypto.randomUUID(),
        text: action.payload.text,
        done: false,
      });
    },
    toggleTodo(state, action) {
      const todo = state.value.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
    deleteTodo(state, action) {
      state.value = state.value.filter((t) => t.id !== action.payload);
    },
    clearCompleted(state) {
      state.value = state.value.filter((t) => !t.done);
    },
  },
});
  
  export const {addToDo, toggleTodo, deleteTodo,clearCompleted} = todoSlice.actions

  export default todoSlice.reducer