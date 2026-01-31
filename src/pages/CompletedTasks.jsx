import axios from "axios";
import { useEffect, useState } from "react";
import TaskList from "../components/TaskList";

function CompletedTasks({ tasks: propTasks, toggleTask, deleteTask }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (propTasks) {
      setTasks(propTasks.filter((t) => t.completed));
      return;
    }

    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=20")
      .then((res) => setTasks(res.data.filter((task) => task.completed)))
      .catch((err) => console.error(err));
  }, [propTasks]);

  return (
    <div className="card">
      <div className="header">
        <div>
          <h3 className="title">Completed Tasks</h3>
          <p className="subtitle">Tasks you've finished</p>
        </div>
      </div>

      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  );
}

export default CompletedTasks;
