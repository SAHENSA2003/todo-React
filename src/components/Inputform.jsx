import React, { useState } from 'react'
import { IoIosAdd } from "react-icons/io";

const Inputform = ({todo,setTodo}) => {
    const [input, setInput] = useState("");
     function addTodo() {
        if (input === "") {
          return;
        }
        setTodo([...todo, { title: input, id: Date.now() }]);
        console.log(todo);
        setInput("");
      }
  return (
      <div className="input-form  m-auto flex justify-center gap-3 mt-12">
            <input
              value={input}
              type="text"
              placeholder="add your todo here..."
              onChange={(e) => {
                setInput(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
              className="border-[2px] rounded p-2"
            />
            <button onClick={()=>addTodo()} className="add">
              <IoIosAdd className="text-4xl text-green-400 bg-[#EFBF04] rounded-md" />
            </button>
          </div>
  )
}

export default Inputform