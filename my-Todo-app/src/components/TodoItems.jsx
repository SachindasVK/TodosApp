import React from "react";
import ticked from "../assets/ticked.png";
import not_ticked from "../assets/not_ticked.png";
import deleted from "../assets/deleted.png";
import edit from "../assets/edit.png";

const TodoItems = ({
  text,
  id,
  isComplete,
  deleteTodo,
  toggle,
  editTodo,
  createdAt,
}) => {
  const timeDisplay = (() => {
    if (!createdAt) return "";

    const now = new Date();
    const past = new Date(createdAt);
    const diff = Math.floor((now - past) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)} day${Math.floor(diff / 86400) > 1 ? "s" : ""} ago`;
  })();
  return (
    <div className="flex items-center my-3 gap-2">
      <div
        onClick={() => {
          toggle(id);
        }}
        className="flex flex-1 items-center cursor-pointer"
      >
        <img src={isComplete ? ticked : not_ticked} alt="" className="w-7" />
        <p
          className={`text-slate-700 ml-4 text-[17px] decoration-slate-700 ${isComplete ? "line-through" : ""}`}
        >
          {text}
        </p>
      </div>
      <p className="text-slate-400 text-sm">{timeDisplay}</p>

      <img
        onClick={() => {
          editTodo(id, text);
        }}
        src={edit}
        alt=""
        className="w-7 cursor-pointer"
      />
      <img
        onClick={() => {
          deleteTodo(id);
        }}
        src={deleted}
        alt=""
        className="w-7 cursor-pointer"
      />
    </div>
  );
};

export default TodoItems;
