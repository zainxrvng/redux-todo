import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addToDo,
  toggleTodo,
  deleteTodo,
  clearCompleted,
} from "./features/todoSlice";

function App() {
  const todos = useSelector((state) => state.todo.value);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex flex-col items-center p-10 text-white font-sans">
      <h1 className="text-5xl font-extralight tracking-wider mb-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
        Todo List
      </h1>

      <input
        className="w-full max-w-lg px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
        placeholder="What needs to be done?"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            dispatch(addToDo({ text: e.target.value }));
            e.target.value = "";
          }
        }}
      />

      <ul className="w-full max-w-lg mt-8 space-y-3">
        {todos.map((t) => (
          <li
            key={t.id}
            className="group flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-3 hover:bg-white/10 transition"
            
          >
            
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => dispatch(toggleTodo(t.id))}
              className="w-5 h-5 accent-pink-500 cursor-pointer"
            />
            <span
              className={`flex-1 ${t.done ? "line-through text-gray-500" : "text-gray-100"}`}
            >
              {t.text}
            </span>
            <button
              onClick={() => dispatch(deleteTodo(t.id))}
              className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-xl transition"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos.some((t) => t.done) && (
        <button
          onClick={() => dispatch(clearCompleted())}
          className="mt-10 text-sm text-gray-400 hover:text-white transition"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}

export default App;
