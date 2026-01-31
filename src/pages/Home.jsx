import React from "react";
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock } from "react-icons/hi";

function Home() {
  return (
    <div className="card">
      <div className="header">
        <div>
          <h3 className="title">To-Do Planner</h3>
          <p className="subtitle">Simple, fast, and reliable task manager</p>
        </div>
      </div>

      <p style={{ marginTop: 12 }}>This app shows tasks using React and Axios. Use the navigation to view, add, and manage tasks.</p>

      <div className="feature-grid" style={{ marginTop: 18 }}>
        <div className="feature">
          <div className="feature-icon"><HiOutlineClipboardList size={28} /></div>
          <div>
            <h4 style={{ margin: 0 }}>Organize</h4>
            <p className="small-muted" style={{ margin: 4 }}>Group and prioritize your tasks</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon"><HiOutlineCheckCircle size={28} /></div>
          <div>
            <h4 style={{ margin: 0 }}>Track Progress</h4>
            <p className="small-muted" style={{ margin: 4 }}>Mark tasks complete and stay on top</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon"><HiOutlineClock size={28} /></div>
          <div>
            <h4 style={{ margin: 0 }}>Reminders</h4>
            <p className="small-muted" style={{ margin: 4 }}>Keep pending items visible</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
