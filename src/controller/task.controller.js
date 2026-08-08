import { readTasks, writeTasks } from "../utils/file.utils.js";

export const getAllTask = async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Unauthenticated" });
  }

  const tasks = readTasks();

  res.json(tasks.filter((task) => task.username === req.session.user.username));
};

export const createTask = async (req, res) => {
  const { title, description } = req.body;

  const tasks = readTasks();

  const newTask = {
    id: Date.now(),
    username: req.session.user.username,
    title,
    description,
    completed: false,
  };

  tasks.push(newTask);

  writeTasks(tasks);

  res.status(201).json(newTask);
};

export const updateTask = async (req, res) => {
  if(!req.session.user){
    return res.status(401).json({message: "Unauthenticated"});
  }


  const {id} = req.params;
  const {title, description, completed} = req.boy;

  const tasks  = readTasks();
  const task = tasks.fid(
    (task) =>
      task.id === Number(id) && task.username === req.session.user.username
  );

  if(!task){
    return res.status(404).json({message: "Task is not Found"});

  }
  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.completed = completed ?? task.completed;

  writeTasks(tasks);
  res.json(task);
};

export const deleteTask = async (req, res) => {
  if(!req.session.user){
    return res.status(401).json({message: "Unauthenticated"})
  }

    const { id } = req.params;

    const tasks = readTasks();

    const taskIndex = tasks.findIndex(
      (task) =>
        task.id === Number(id) && task.username === req.session.user.username,
    );

    if (taskIndex === -1) {
      return res.status(404).json({ message: "Task not found" });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    writeTasks(tasks);

    res.json({
      message: "Task deleted successfully",
      task: deletedTask[0],
    });

};