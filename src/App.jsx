import { useEffect, useState } from "react";
import Inputform from "./components/Inputform";
import Todolist from "./components/Todolist";
import EditModal from "./components/EditModal";



const App = () => {
  const [todo, setTodo] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  return (
    <>
      <h1 className="text-6xl text-blue-500 text-center mt-5">Todo App.</h1>
      <Inputform todo={todo} setTodo={setTodo} />
      <Todolist todo={todo} setTodo={setTodo} />
      {/* <EditModal/> */}
    </>
  );
};

export default App;
