import React from "react";

function TaskList({ tasks = [], toggleTask, deleteTask }) {
	if (!tasks || tasks.length === 0) return <p className="small-muted">No tasks to show.</p>;

	return (
		<ul className="task-list">
			{tasks.map((task) => (
				<li key={task.id} className="task-item">
					<input
						type="checkbox"
						checked={!!task.completed}
						onChange={() => toggleTask && toggleTask(task.id)}
					/>
					<span className={"task-title" + (task.completed ? " completed" : "")}>{task.title}</span>
					{deleteTask && (
						<button className="delete-btn" onClick={() => deleteTask(task.id)}>
							Delete
						</button>
					)}
				</li>
			))}
		</ul>
	);
}

export default TaskList;
