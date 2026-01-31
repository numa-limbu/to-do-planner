import axios from "axios";
import { useEffect, useState } from "react";
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";

function AllTasks({ tasks: propTasks, addTask, toggleTask, deleteTask }) {
  const [tasks, setTasks] = useState(propTasks || []);

  useEffect(() => {
    if (propTasks) {
      setTasks(propTasks);
      return;
    }
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=20")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, [propTasks]);

  return (
    <div className="card">
      <div className="header">
        <div>
          <h3 className="title">All Tasks</h3>
          <p className="subtitle">View and manage all your tasks</p>
        </div>
      </div>

      {addTask && <AddTask addTask={addTask} />}
      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  );
}

export default AllTasks;
