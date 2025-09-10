const pool = require("../db");

const getAllTask = async (req, res, next) => {
  try {
    console.log("Fetching all tasks");
    const getAllTask = await pool.query("SELECT * FROM tasks");
    res.json(getAllTask.rows);
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    //console.log(error.message);
    //res.status(500).json({ error: "Internal server error" });
    next(error);
  }
};

const createTask = async (req, res, next) => {
  //const task = req.body;
  const { title, description } = req.body;
  //console.log(task);
  try {
    const result = await pool.query(
      "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
      //[task.title, task.description]
      [title, description]
    );
    res.json(result.rows[0]);
  } catch (error) {
    //res.json({ error: error.message });
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const response = await pool.query("DELETE FROM tasks WHERE id = $1  ", [
      id,
    ]);
    if (response.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    return res.sendStatus(204).json({ message: "Task deleted successfully" });
    //res.send("deleting a task");
    console.log(id);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const result = await pool.query(
      "UPDATE tasks SET title = $1, description = $2 WHERE id = $3 RETURNING *",
      [title, description, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    console.log(result);
    return res.json(result.rows[0]);
    //res.send("updating a task");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTask,
  getTask,
  createTask,
  deleteTask,
  updateTask,
};
