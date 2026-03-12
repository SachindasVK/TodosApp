import React, { useEffect, useRef, useState } from "react";
import TodoItems from "./TodoItems";



const Todo = () => {
  const [todoList, setTodoList] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : [],
  );
  
  const [editTask, setEditTask] = useState(null);
  const inputRef = useRef();
  const pendingCount = todoList.filter((todo) => !todo.isComplete).length;
  const completedCount = todoList.filter((todo) => todo.isComplete).length;


  // add task
  const add = () => {
    const inputText = inputRef.current.value.trim();

    // input empty
    if (inputText === "") {
      return alert("Task cannot be empty");
    }

    // check duplicate tasks
    const isDuplicateData = todoList.some(
      (task) => task.text.toLowerCase() === inputText.toLowerCase(),
    );
    if (isDuplicateData) {
      return alert("task is already exist");
    }

    // minimum length
    if (inputText.length < 3) {
      return alert("Task must be atleast 3 characters");
    }

    // maximum length
    if (inputText > 50) {
      return alert("Task must be less than 50 characters");
    }

    if (!inputText.trim()) {
      alert("Task cannot contain only spaces");
      return;
    }

    if (editTask) {
      setTodoList((prev) =>
        prev.map((todo) =>
          todo.id === editTask ? { ...todo, text: inputText } : todo,
        ),
      );

      setEditTask(null);
      inputRef.current.value = "";
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
      createdAt: new Date().toISOString(),
    };
    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    if (!window.confirm("⚠️ Do you really want to delete this task?"))return
    setTodoList((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== id);
    });
  };

  const toggle = (id) => {
    setTodoList((prevTodo) => {
      return prevTodo.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      });
    });
  };

  const editTodo = (id, text) => {
    inputRef.current.value = text;
    setEditTask(id);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl">
      {/* title  */}
      <div className="flex items-center mt-7 gap-3">
        <span className="material-symbols-outlined text-4xl">list</span>
        <h1 className="text-2xl font-semibold">Todo-List</h1>
        <div className="flex items-end gap-3 justify-between">
          <p className="text-green-600 font-bold">
            completed: {completedCount}
          </p>
          <p
            className={`${pendingCount > 0 ? "text-red-600" : "text-green-600"} font-bold`}
          >
            Pending: {pendingCount}
          </p>
        </div>
      </div>

      {/* input box  */}
      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          ref={inputRef}
          onKeyDown={(e) => {
            if (e.key === "Enter") add();
          }}
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2"
          type="text"
          placeholder="Add your task"
        />
        <button
          onClick={add}
          className="border-none rounded-full bg-sky-600 w-32 h-14 text-white text-lg font-bold cursor-pointer"
        >
          {editTask ? "UPDATE" : "ADD +"}
        </button>
      </div>

      {/* todo list */}
      <div>
        {[...todoList]
          .sort((a, b) => a.isComplete - b.isComplete)
          .map((item) => {
            return (
              <TodoItems
                key={item.id}
                text={item.text}
                id={item.id}
                isComplete={item.isComplete}
                deleteTodo={deleteTodo}
                toggle={toggle}
                editTodo={editTodo}
                createdAt={item.createdAt}
              />
            );
          })}
      </div>
    </div>
  );
};

export default Todo;
