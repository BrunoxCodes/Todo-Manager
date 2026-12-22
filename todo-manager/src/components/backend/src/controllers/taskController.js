import { prisma } from "../db/connection.js";

export const createTask = async (req, res) => {
  const { title, description, status, priority } = req.body;
  try {
    if (!title.trim()=="") {
      const addTask = await prisma.tasks.create({
        data: { title, description, status, priority, createdBy: req.user.id },
      });
      res.status(201).json({
        message: "Task created",
        data: addTask,
      });
    }
    res.status(200).json({ message: "Please state the title for this task" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllTasks = async(req, res) => {
    const { id } = req.user;
    try{
        const allTasks = await prisma.tasks.findMany({
            where: { createdBy: +id }
        });
        if (!allTasks) {
            res.json({
                message: "Tasks table is empty"
            });
        }
        res.status(200).json({allTasks});
    }catch(error){
        res.status(500).json({message: error.message});
    }
}

export const getUniqueTask = async(req, res) => {
    const { id } = req.params;
    try{
        const uniqueTask = await prisma.tasks.findUnique({
            where: { id: parseInt(id) }
        });
        if (!uniqueTask) {
            res.json({ message:"Task Not Found" });
        }
        res.status(200).json({
            message:"Task Found",
            uniqueTask
        })
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

export const updateTask = async(req, res) => {
    const { id } = req.params;
    const { title, description, status, priority } = req.body;
    try{
        const updateTask = await prisma.tasks.update({
            where: { id: parseInt(id) },
            data: { title, description, status, priority, createdBy: req.user.id }
        });
        if (!updateTask) {
            res.json({
                message:"Couldn't update this task"
            });
        }
        res.status(200).json({
            message:"Task updated",
            updateTask
        });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

export const deleteTask = async(req, res) => {
    const { id } = req.params;
    try {
        const deleteQuery = await prisma.tasks.delete({
            where: { id: parseInt(id) }
        })
        if(!deleteQuery){
            res.json({ message:"Unable to delete this task" });
        }
        res.status(200).json({ message: "Task deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
