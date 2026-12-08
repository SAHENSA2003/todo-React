import React, { useState } from "react";
import { LuNotebookPen } from "react-icons/lu";
import { MdDelete } from "react-icons/md";
import DeleteModal from "./DeleteModal";
import EditModal from "./EditModal";

const Todolist = ({ todo, setTodo }) => {

  const [delModal, setDelModal] = useState(false);
  const [todoToDel, setTodoDel] = useState(null);

  const [editModal, setEditModal] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState(null);


  function handelDelModal(id) {
    setDelModal(true);
    setTodoDel(id)
  };

  function cancelDel() {
    setDelModal(false);
    setTodoDel(null)
  };

  function confirmDel() {
    // filter does not return original array so we have to set the filter value inside of setTodo
    setTodo(todo.filter((t) => t.id !== todoToDel));
    setDelModal(false);
    setTodoDel(null)
  };

  // Edit 
  function handelEditModal(item) {
    setEditModal(true);
    setTodoToEdit(item);
  };
  function cancelEdit() {
    setEditModal(false)
    setTodoToEdit(null);
  };

  function confirmEdit(newTitle) {
    setTodo(todo.map(task => task.id === todoToEdit.id ? { ...task, title: newTitle } : task))
    setEditModal(false)
    setTodoToEdit(null);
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
            <div
              className="editBtn cursor-pointer"
              onClick={() => handelEditModal(item)}>{<LuNotebookPen />}</div>
            <div
              onClick={() => handelDelModal(item.id)}
              className="delBtn cursor-pointer"
            >
              {<MdDelete />}
            </div>
          </div>
        </div>
      ))}

      {delModal && <DeleteModal cancelDel={cancelDel} confirmDel={confirmDel} />}
      {editModal && <EditModal cancelEdit={cancelEdit} confirmEdit={confirmEdit} currentValue ={todoToEdit.title}/>}

    </div>
  );
};

export default Todolist;
