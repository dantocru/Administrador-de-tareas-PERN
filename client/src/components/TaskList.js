//2.18.36
import { useEffect, useState } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const loadTasks = async () => {
    const response = await fetch("http://localhost:4000/task");
    const data = await response.json();
    setTasks(data);
    console.log(data);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:4000/task/${id}`, {
      method: "DELETE",
    });
    setTasks(tasks.filter((task) => task.id !== id));
  };
  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <h1>Task List Component</h1>
      {tasks.map((task) => (
        <Card
          style={{ marginBottom: ".7rem", backgroundColor: "#1e272e" }}
          key={task.id}
        >
          <CardContent
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            <div style={{ color: "white" }}>
              <Typography>{task.title}</Typography>
              <Typography>{task.description}</Typography>
            </div>
            <div>
              <Button
                variant="contained"
                color="inherit"
                style={{ marginRight: ".5rem" }}
                onClick={() => navigate(`/tasks/${task.id}/edit`)}
              >
                edit
              </Button>
              <Button
                variant="contained"
                color="warning"
                onClick={() => handleDelete(task.id)}
              >
                delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
