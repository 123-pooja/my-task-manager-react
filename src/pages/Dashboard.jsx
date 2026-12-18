function Dashboard({ tasks = [] }) {

  // Calculate task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    task => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Calculate completion percentage
  const completionRate = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="dashboard">

      <h1>Welcome to My Task Manager</h1>

      <p>Manage your daily activities in one place.</p>

      <div className="dashboard-cards">

        {/* Total Tasks */}
        <div className="card total-card">

          <div className="card-icon total-icon">
            📋
          </div>

          <h3>Total Tasks</h3>

          <h2>{totalTasks}</h2>

          <p>All your tasks</p>

        </div>

        {/* Completed Tasks */}
        <div className="card completed-card">

          <div className="card-icon completed-icon">
            ✅
          </div>

          <h3>Completed Tasks</h3>

          <h2>{completedTasks}</h2>

          <p>Tasks finished</p>

        </div>

        {/* Pending Tasks */}
        <div className="card pending-card">

          <div className="card-icon pending-icon">
            ⏳
          </div>

          <h3>Pending Tasks</h3>

          <h2>{pendingTasks}</h2>

          <p>Tasks remaining</p>

        </div>

        {/* Task Completion Rate */}
        <div className="card rate-card">

          <div className="card-icon rate-icon">
            📈
          </div>

          <h3>Completion Rate</h3>

          <h2>{completionRate}%</h2>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${completionRate}%`
              }}
            ></div>

          </div>

          <p>Overall progress</p>

        </div>

      </div>

    </div>
  )
}

export default Dashboard