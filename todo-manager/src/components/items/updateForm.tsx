
import React, { useState, useEffect } from "react";
import Buttons from "../items/buttons";
import Fields from "../items/fields";
import Form from "../items/form";
import Input from "../items/input";
import Select from "../items/select";
import api from "../backend/api/axios";
import { isAxiosError } from "axios";
import type { taskProps } from "../interfaces/tasks";


interface formProps {
  className: string;
  task: taskProps;
  onClose: () => void;
  onUpdated: () => Promise<void>;
}

export default function UpdateForm({
  className,
  task,
  onClose,
  onUpdated
}: formProps) {

  const [msg, setMsg] = useState("");
  const [data, setData] = useState({
    Tasktitle: task.title,
    TaskDescription: task.description ?? "",
    TaskPriority: task.priority.toUpperCase(),
  });
  useEffect(() => {
    setData({
      Tasktitle: task.title,
      TaskDescription: task.description ?? "",
      TaskPriority: task.priority.toUpperCase(),
    });
    setMsg("");
  }, [task]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleUpdate = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.put(`/task/${task.id}`, {
        title: data.Tasktitle,
        description: data.TaskDescription,
        priority: data.TaskPriority
      });

      await onUpdated();
      setMsg("Task updated");
      onClose();

    } catch (error) {
      if (isAxiosError(error)) {
        console.log("Status:", error.response?.status);
        console.log("Backend response:", error.response?.data);

        setMsg(error.response?.data?.message ?? "Unable to update task");
      } else {
        setMsg("Unable to update task");
      }
    }
  };

  const choices = ["LOW", "MEDIUM", "HIGH"];

  return (
    <div className={className}>
      <Form onSubmit={handleUpdate}>
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-[1.3rem]">Update form</h1>

          <button type="button" onClick={onClose} className="cursor-pointer">
            X
          </button>
        </div>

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
          {choices.map((i) => (
            <option value={i} key={i}>
              {i}
            </option>
          ))}
        </Select>

        <div className="btns">
          <Buttons className="rounded-lg bg-[#00d44e] text-black py-1 px-4 cursor-pointer">
            Save changes
          </Buttons>

          <p className="text-gray-600 p-2 w-full text-center">
            {msg}
          </p>
        </div>
      </Form>
    </div>
  );
}
