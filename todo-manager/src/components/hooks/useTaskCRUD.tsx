import { useState, useEffect, useCallback } from "react";
import type { taskProps } from "../interfaces/tasks";
import api from "../backend/api/axios";

export default function useTaskCRUD() {
  const [loading, setLoading] = useState(false);
  const [todo, setTodo] = useState<taskProps[]>([]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);

    try {
      const res = await api.get<{ allTasks: taskProps[] }>("/task/getAll");

      setTodo(res.data.allTasks ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return { todo, loading, fetchTasks };
}