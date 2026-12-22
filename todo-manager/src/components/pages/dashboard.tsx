import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Buttons from "../items/buttons";
import Fields from "../items/fields";
import Form from "../items/form";
import Input from "../items/input";
import Select from "../items/select";
import useQuotes from "../hooks/useQuotes";
import Divboxes from "../items/divBoxes";
import useTaskCRUD from "../hooks/useTaskCRUD";
import api from "../backend/api/axios";
import { isAxiosError } from "axios";
import UpdateForm from "../items/updateForm";
import type { taskProps } from "../interfaces/tasks";

export default function Dashboard() {
  const { quote } = useQuotes();
  const { todo, fetchTasks } = useTaskCRUD();
  const [selectedTask, setSelectedTask] = useState<taskProps | null>(null);
  const[msg,setMsg] = useState("");
  const navigate = useNavigate();
  const [data, setData] = useState({
    Tasktitle: "",
    TaskDescription: "",
    TaskPriority: "LOW",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setData((data) =>({ ...data, [e.target.name]: e.target.value }));
  };

  const choices = ["LOW","MEDIUM","HIGH"];

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const result = await api.post("/task/create", {
        title: data.Tasktitle,
        description: data.TaskDescription,
        priority: data.TaskPriority,
      });
      await fetchTasks();
      if (result) {
        setMsg("Task added");
      }
    } catch (error) {
      if (isAxiosError(error)) {
        console.log("Status: ", error.response?.status);
        console.log("Backend response : ", error.response?.data);
      } else {
        setMsg("Unable to create task");
      }
    }
  };
  const handleEdit = (task: taskProps) => {
  setSelectedTask(task);
};

const handleDelete = async (id: number) => {
  try {
    await api.delete(`/task/${id}`);
    await fetchTasks();
    setMsg("Task deleted");
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("Status:", error.response?.status);
      console.log("Backend response:", error.response?.data);
    } else {
      setMsg("Unable to delete task");
    }
  }
};
  const handleLogout = async () => {
    try {
      const logout = await api.post("/user/logout");
      if (logout) {
        navigate("/loginForm");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const priorityStyles: Record<string, string> = {
    high: "text-[#B91C1C] bg-[#FEE2E2]",
    medium: "text-[#B45309] bg-[#FEF3C7]",
    low: "text-gray-500 bg-gray-200",
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center gap-6 p-10 relative">
      <q className="text-gray-600 text-center wrap-break-word w-100"><address>{quote?.quote}</address></q>
      <div className="top flex justify-between items-center w-100">
        <h3 className="font-bold text-[1.4em]">Your Tasks</h3>
        <Buttons
          className="rounded-lg bg-black text-white py-1 px-4 cursor-pointer"
          onClick={handleLogout}
        >
          Log out
        </Buttons>
      </div>
      <Form onSubmit={handleSubmit}>
        <Fields>
          <Input
            type="text"
            name="Tasktitle"
            placeholder="Task title"
            value={data.Tasktitle}
            onChange={handleChange}
          />
        </Fields>
        <Fields>
          <Input
            type="text"
            name="TaskDescription"
            placeholder="Description (Optional)"
            value={data.TaskDescription}
            onChange={handleChange}
          />
        </Fields>
        <Select
          name="TaskPriority"
          onChange={handleChange}
          className="w-full border border-[#ccc] rounded-lg p-1 mb-4 outline-none"
          value={data.TaskPriority}
        >
          {choices.map((i,index) => (
            <option value={i.toUpperCase()} key={index}>{i}</option>
          ))}
        </Select>
        <div className="btns">
          <Buttons className="rounded-lg bg-[#00d44e] text-black py-1 px-4 cursor-pointer">
            Add task
          </Buttons>
          <p className="text-gray-600 p-2 w-full text-center">{ msg }</p>
        </div>
      </Form>
      {selectedTask && (
  <UpdateForm
    className="absolute inset-0 z-10 w-full min-h-full flex justify-center items-center backdrop-blur-[3px] bg-black/20"
    task={selectedTask}
    onClose={() => setSelectedTask(null)}
    onUpdated={fetchTasks}
  />
)}
      {todo.length > 0 ? (
  todo.map((i) => (
    <Divboxes key={i.id}>
      <div className="flex justify-between items-center w-full gap-4">
        <div className="flex justify-start items-center gap-3 min-w-0">
          <input type="checkbox" className="size-4 mt-1 shrink-0" />

          <div className="min-w-0">
            <h3 className="font-semibold wrap-break-words">
              {i.title}
            </h3>

            {i.description && (
              <p className="text-sm text-gray-500 wrap-break-words">
                {i.description}
              </p>
            )}
          </div>
        </div>

        {/* Priority */}
        <p
          className={`shrink-0 ${priorityStyles[i.priority.toLowerCase()] ?? priorityStyles.low} py-1 px-4 font-bold text-center text-xs rounded-3xl`}
        >
          {i.priority}
        </p>

        {/* Actions */}
        <div className="flex gap-3 shrink-0">
          <Buttons className="rounded-lg bg-[#00d44e] text-black py-1 px-4 cursor-pointer" 
          onClick={() => handleEdit(i)}>
            Edit
          </Buttons>

          <Buttons className="rounded-lg bg-black text-white py-1 px-4 cursor-pointer" 
          onClick={() => handleDelete(i.id)}>
            Delete
          </Buttons>
        </div>

      </div>
    </Divboxes>
  ))
) : (
  <Divboxes>
    <p className="text-gray-600 p-2 w-full text-center">
      There are no tasks
    </p>
  </Divboxes>
)}
    </div>
  );
}
