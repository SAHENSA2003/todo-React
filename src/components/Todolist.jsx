import React from "react";
import { LuNotebookPen } from "react-icons/lu";
import { MdDelete } from "react-icons/md";

const Todolist = ({ delTodo, todo,setTodo }) => {
  function delTodo(id) {
    // filter does not return original array so we have to set the filter value inside of setTodo
    setTodo(todo.filter((t) => t.id !== id));
  }

  return (
    <div className="todoList w-80 bg-gray-200 m-auto mt-5 p-5 rounded-md max-h-96 overflow-scroll element">
      {todo.map((item) => (
        <div
          className="w-full bg-rose-300 mb-2 flex justify-between rounded p-2"
          key={item.id}
        >
          <div className="content w-[70%] element overflow-scroll ">
            {item.title}
          </div>

          <div className="buttons w-[25%] flex justify-around">
            <div className="editbtn cursor-pointer">{<LuNotebookPen />}</div>
            <div
              onClick={() => delTodo(item.id)}
              className="delbtn cursor-pointer"
            >
              {<MdDelete />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Todolist;
