"use client"
import { create } from "zustand";


 const useTaskStore=create((set)=>({task:[],

addTask:(text)=>
    set((state)=>({
     tasks:[...state.task,{id:Date.now(),text,status:"pending"},],
    })),
toggleStatus: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "pending" ? "completed" : "pending" }
          : t
      ),
    })),
deleteTask:(id)=>set((state)=>({tasks:state.task.filter((t)=>t.id!==id),})),
}));
export default useTaskStore;