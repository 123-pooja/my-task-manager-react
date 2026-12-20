import { useState } from 'react'
import '../App.css'

function Calendar({ tasks = [], setTasks, categories = [] }) {

  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()))
  const [view, setView] = useState('Month')

  const [showAllCategories, setShowAllCategories] = useState(true)
  const [selectedCategories, setSelectedCategories] = useState([])

  const [popupMode, setPopupMode] = useState(null)
  const [editingTask, setEditingTask] = useState(null)

  const [taskName, setTaskName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState(selectedDate)

  const today = formatDate(new Date())

  // Format date as YYYY-MM-DD
  function formatDate(date) {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }

  // Display readable date
  const displayDate = (date) =>
    date.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })

  // Combine categories from props and existing tasks
  const uniqueCategories = [
    ...categories,
    ...tasks
      .filter(task => task.category)
      .filter(task =>
        !categories.some(item => item.name === task.category)
      )
      .map((task, index) => ({
        id: `extra-${index}`,
        name: task.category,
        icon: '📁',
        color: '#EDE9FE'
      }))
  ].filter((item, index, array) =>
    array.findIndex(category => category.name === item.name) === index
  )

  // Category filtering
  const filteredTasks = tasks.filter(task =>
    showAllCategories ||
    selectedCategories.includes(task.category)
  )

  const getCategory = (name) =>
    uniqueCategories.find(item => item.name === name) || {
      name: name || 'General',
      icon: '📁',
      color: '#EDE9FE'
    }

  // Toggle category filter
  const toggleCategory = (name) => {

    if (showAllCategories) {
      setShowAllCategories(false)
      setSelectedCategories(
        uniqueCategories
          .map(item => item.name)
          .filter(item => item !== name)
      )
      return
    }

    setSelectedCategories(previous =>
      previous.includes(name)
        ? previous.filter(item => item !== name)
        : [...previous, name]
    )
  }

  // Show all categories
  const showAll = () => {
    setShowAllCategories(true)
    setSelectedCategories([])
  }

  const monthName = currentDate.toLocaleString('default', {
    month: 'long'
  })

  // Go to today
  const goToToday = () => {
    const now = new Date()
    setCurrentDate(now)
    setSelectedDate(formatDate(now))
    setPopupMode(null)
  }

  // Navigate calendar
  const navigate = (direction) => {

    const next = new Date(currentDate)

    if (view === 'Month') {
      next.setMonth(next.getMonth() + direction)
    } else if (view === 'Week') {
      next.setDate(next.getDate() + direction * 7)
    } else {
      next.setDate(next.getDate() + direction)
    }

    setCurrentDate(next)
  }

  // Get calendar dates
  const getCalendarDates = () => {

    if (view === 'Day') {
      return [new Date(currentDate)]
    }

    if (view === 'Week') {

      const start = new Date(currentDate)
      start.setDate(start.getDate() - start.getDay())

      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(start)
        date.setDate(start.getDate() + index)
        return date
      })
    }

    const firstDay = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    )

    const start = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1 - firstDay.getDay()
    )

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start)
      date.setDate(start.getDate() + index)
      return date
    })
  }

  const calendarDates = getCalendarDates()

  // Get tasks for a particular date
  const getTasksForDate = (date) =>
    filteredTasks.filter(task => task.dueDate === formatDate(date))

  // Tasks for selected date
  const selectedTasks = getTasksForDate(
    new Date(selectedDate + 'T00:00:00')
  )

  // Select date
  const handleDateClick = (date) => {

    const dateString = formatDate(date)

    setSelectedDate(dateString)
    setCurrentDate(date)
    setPopupMode(null)
  }

  // Add task popup
  const openAddPopup = (date) => {

    const dateString = formatDate(date)

    setSelectedDate(dateString)
    setCurrentDate(date)

    setTaskName('')
    setDescription('')
    setCategory(uniqueCategories[0]?.name || '')
    setDueDate(dateString)

    setEditingTask(null)
    setPopupMode('add')
  }

  // Edit task popup
  const openEditPopup = (task) => {

    setEditingTask(task)
    setTaskName(task.name || '')
    setDescription(task.description || '')
    setCategory(task.category || '')
    setDueDate(task.dueDate || selectedDate)

    setPopupMode('edit')
  }

  // Close popup
  const closePopup = () => {
    setPopupMode(null)
    setEditingTask(null)
  }

  // Save task
  const saveTask = (event) => {

    event.preventDefault()

    if (!taskName.trim()) {
      alert('Please enter a task name.')
      return
    }

    if (!dueDate) {
      alert('Please select a due date.')
      return
    }

    if (!setTasks) return

    if (popupMode === 'edit' && editingTask) {

      setTasks(previous =>
        previous.map(task =>
          task.id === editingTask.id
            ? {
                ...task,
                name: taskName.trim(),
                description: description.trim(),
                category,
                dueDate
              }
            : task
        )
      )

    } else {

      const newTask = {
        id: Date.now(),
        name: taskName.trim(),
        description: description.trim(),
        category,
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate
      }

      setTasks(previous => [...previous, newTask])
    }

    setSelectedDate(dueDate)
    setCurrentDate(new Date(dueDate + 'T00:00:00'))

    closePopup()
  }

  // Delete task
  const deleteTask = (task) => {

    if (!setTasks) return

    const confirmed = window.confirm(
      `Delete "${task.name}"?`
    )

    if (!confirmed) return

    setTasks(previous =>
      previous.filter(item => item.id !== task.id)
    )

    closePopup()
  }

  // Complete / Undo task
  const toggleComplete = (task) => {

    if (!setTasks) return

    setTasks(previous =>
      previous.map(item =>
        item.id === task.id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  return (

    <div className="outlook-calendar">

      {/* Page Heading */}

      <div className="calendar-page-heading">

        <div>
          <h1>My Calendar 📅</h1>
          <p>Manage your schedule and upcoming deadlines.</p>
        </div>

        <button className="today-btn" onClick={goToToday}>
          Today
        </button>

      </div>

      {/* Category Filters */}

      <div className="calendar-category-filter">

        <div className="filter-heading">

          <div>
            <h3>Filter by Category</h3>
            <p>Select one or more categories.</p>
          </div>

          <button
            className="show-all-filter-btn"
            onClick={showAll}
          >
            Show All
          </button>

        </div>

        <div className="category-filter-options">

          {uniqueCategories.map(item => {

            const active =
              showAllCategories ||
              selectedCategories.includes(item.name)

            return (

              <button
                key={item.id || item.name}
                className={`category-chip ${active ? 'chip-active' : ''}`}
                onClick={() => toggleCategory(item.name)}
                type="button"
              >
                <span>{item.icon}</span>
                {item.name}
                {active && <span>✓</span>}
              </button>

            )
          })}

        </div>

        <p className="filter-result-text">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>

      </div>

      <div className="calendar-layout">

        {/* Sidebar */}

        <aside className="calendar-sidebar">

          <h3>Mini Calendar</h3>

          <div className="mini-calendar-header">

            <button onClick={() => navigate(-1)}>‹</button>

            <strong>
              {monthName} {currentDate.getFullYear()}
            </strong>

            <button onClick={() => navigate(1)}>›</button>

          </div>

          <div className="mini-calendar-grid">

            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(
              (day, index) => (
                <div className="mini-day-name" key={index}>
                  {day}
                </div>
              )
            )}

            {Array.from({ length: 42 }, (_, index) => {

              const first = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
              )

              const start = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1 - first.getDay()
              )

              const date = new Date(start)
              date.setDate(start.getDate() + index)

              const dateString = formatDate(date)

              return (

                <button
                  key={dateString}
                  className={`mini-date
                    ${date.getMonth() !== currentDate.getMonth() ? 'other-month' : ''}
                    ${dateString === today ? 'mini-today' : ''}
                    ${dateString === selectedDate ? 'mini-selected' : ''}
                  `}
                  onClick={() => handleDateClick(date)}
                >
                  {date.getDate()}
                </button>

              )
            })}

          </div>

          {/* Calendar Legend */}

          <div className="calendar-sidebar-legend">

            <h3>My Calendars</h3>

            <p>
              <span className="legend-dot pending-dot"></span>
              Pending Tasks
            </p>

            <p>
              <span className="legend-dot completed-dot"></span>
              Completed Tasks
            </p>

            <p>
              <span className="legend-dot today-dot"></span>
              Today
            </p>

          </div>

          {/* Selected Date Summary */}

          <div className="calendar-summary">

            <h3>Selected Date</h3>

            <h2>
              {displayDate(new Date(selectedDate + 'T00:00:00'))}
            </h2>

            <p>
              {selectedTasks.length} scheduled tasks
            </p>

          </div>

        </aside>

        {/* Main Calendar */}

        <section className="calendar-main">

          <div className="month-navigation">

            <div className="month-title">

              <h2>
                {view === 'Day'
                  ? displayDate(currentDate)
                  : view === 'Week'
                    ? `Week of ${displayDate(calendarDates[0])}`
                    : `${monthName} ${currentDate.getFullYear()}`}
              </h2>

            </div>

            <div className="calendar-view-controls">

              {['Day', 'Week', 'Month'].map(item => (

                <button
                  key={item}
                  className={view === item ? 'view-active' : ''}
                  onClick={() => setView(item)}
                >
                  {item}
                </button>

              ))}

            </div>

            <div className="month-controls">
              <button onClick={() => navigate(-1)}>❮</button>
              <button onClick={() => navigate(1)}>❯</button>
            </div>

          </div>

          {/* Calendar Grid */}

          <div className={`calendar-month-grid ${view.toLowerCase()}-view`}>

            {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
              .filter((_, index) =>
                view !== 'Day' || index === currentDate.getDay()
              )
              .map(day => (

                <div className="month-day-heading" key={day}>
                  {day}
                </div>

              ))}

            {calendarDates.map(date => {

              const dateString = formatDate(date)
              const dayTasks = getTasksForDate(date)

              return (

                <div
                  key={dateString}
                  className={`month-date-cell
                    ${date.getMonth() !== currentDate.getMonth() && view === 'Month' ? 'muted-date' : ''}
                    ${dateString === today ? 'current-day' : ''}
                    ${dateString === selectedDate ? 'active-date' : ''}
                  `}
                  onClick={() => handleDateClick(date)}
                >

                  <div className="date-cell-top">

                    <button
                      className="month-date-number"
                      onClick={(event) => {
                        event.stopPropagation()
                        handleDateClick(date)
                      }}
                    >
                      {date.getDate()}
                    </button>

                    <button
                      className="date-add-btn"
                      title="Add task"
                      onClick={(event) => {
                        event.stopPropagation()
                        openAddPopup(date)
                      }}
                    >
                      +
                    </button>

                  </div>

                  <div className="month-events">

                    {dayTasks.slice(0, view === 'Month' ? 3 : 10).map(task => {

                      const item = getCategory(task.category)

                      return (

                        <button
                          key={task.id}
                          className={`month-event ${task.completed ? 'event-completed' : 'event-pending'}`}
                          style={{
                            backgroundColor: item.color || '#EDE9FE'
                          }}
                          onClick={(event) => {
                            event.stopPropagation()
                            setSelectedDate(dateString)
                            openEditPopup(task)
                          }}
                          title="Click to edit task"
                        >
                          {item.icon} {task.name}
                        </button>

                      )
                    })}

                    {dayTasks.length > (view === 'Month' ? 3 : 10) && (

                      <small className="more-events">
                        +{dayTasks.length - (view === 'Month' ? 3 : 10)} more
                      </small>

                    )}

                  </div>

                </div>

              )
            })}

          </div>

          {/* Selected Date Tasks Section */}

          <div className="calendar-selected-tasks">

            <div className="selected-tasks-heading">

              <div>

                <h2>
                  Tasks for {displayDate(
                    new Date(selectedDate + 'T00:00:00')
                  )}
                </h2>

                <p>
                  {selectedTasks.length === 0
                    ? 'No scheduled activities'
                    : `${selectedTasks.length} task(s) scheduled`}
                </p>

              </div>

              <button
                className="selected-add-task-btn"
                onClick={() =>
                  openAddPopup(
                    new Date(selectedDate + 'T00:00:00')
                  )
                }
              >
                + Add Task
              </button>

            </div>

            {selectedTasks.length === 0 ? (

              /* Empty State */

              <div className="calendar-empty-state">

                <div className="calendar-empty-icon">
                  📅
                </div>

                <h3>No tasks for this day</h3>

                <p>
                  You don't have any tasks scheduled for{' '}
                  {displayDate(
                    new Date(selectedDate + 'T00:00:00')
                  )}.
                </p>

                <span>
                  Enjoy your free time! ✨
                </span>

                <button
                  className="empty-add-task-btn"
                  onClick={() =>
                    openAddPopup(
                      new Date(selectedDate + 'T00:00:00')
                    )
                  }
                >
                  + Create a Task
                </button>

              </div>

            ) : (

              /* Tasks List */

              <div className="selected-tasks-list">

                {selectedTasks.map(task => {

                  const item = getCategory(task.category)

                  return (

                    <div className="selected-task-card" key={task.id}>

                      <div>

                        <h3>{task.name}</h3>

                        <p>
                          {task.completed
                            ? '✅ Completed'
                            : '⏳ Pending'}
                        </p>

                        <small>
                          {item.icon} {item.name}
                        </small>

                        {task.description && (
                          <p className="selected-task-description">
                            {task.description}
                          </p>
                        )}

                      </div>

                      <div className="selected-task-actions">

                        <button onClick={() => openEditPopup(task)}>
                          ✏️
                        </button>

                        <button onClick={() => toggleComplete(task)}>
                          {task.completed ? '↩️' : '✓'}
                        </button>

                        <button onClick={() => deleteTask(task)}>
                          🗑️
                        </button>

                      </div>

                    </div>

                  )
                })}

              </div>

            )}

          </div>

        </section>

      </div>

      {/* Popup */}

      {popupMode && (

        <div
          className="calendar-modal-backdrop"
          onClick={closePopup}
        >

          <div
            className="calendar-modal"
            onClick={event => event.stopPropagation()}
          >

            <div className="calendar-modal-header">

              <h2>
                {popupMode === 'date'
                  ? 'Tasks for this date'
                  : popupMode === 'edit'
                    ? 'Edit Task ✏️'
                    : 'Add New Task ✨'}
              </h2>

              <button onClick={closePopup}>×</button>

            </div>

            {popupMode === 'date' ? (

              <>

                <p className="modal-date-label">
                  {displayDate(
                    new Date(selectedDate + 'T00:00:00')
                  )}
                </p>

                {selectedTasks.length === 0 ? (

                  <p className="modal-empty">
                    No tasks scheduled for this date.
                  </p>

                ) : (

                  selectedTasks.map(task => (

                    <div className="modal-task-row" key={task.id}>

                      <div>
                        <strong>{task.name}</strong>

                        <small>
                          {task.category} · {task.completed ? 'Completed' : 'Pending'}
                        </small>
                      </div>

                      <button onClick={() => openEditPopup(task)}>
                        ✏️ Edit
                      </button>

                    </div>

                  ))

                )}

                <button
                  className="modal-primary-btn"
                  onClick={() =>
                    openAddPopup(
                      new Date(selectedDate + 'T00:00:00')
                    )
                  }
                >
                  + Add Task
                </button>

              </>

            ) : (

              <form
                className="calendar-task-form"
                onSubmit={saveTask}
              >

                <label>Task name</label>

                <input
                  value={taskName}
                  onChange={event => setTaskName(event.target.value)}
                  placeholder="Enter task name"
                  required
                />

                <label>Description / Notes</label>

                <textarea
                  value={description}
                  onChange={event => setDescription(event.target.value)}
                  placeholder="Enter task details"
                  rows="3"
                />

                <label>Category</label>

                <select
                  value={category}
                  onChange={event => setCategory(event.target.value)}
                >
                  <option value="">Select category</option>

                  {uniqueCategories.map(item => (

                    <option key={item.name} value={item.name}>
                      {item.icon} {item.name}
                    </option>

                  ))}

                </select>

                <label>Due date</label>

                <input
                  type="date"
                  value={dueDate}
                  onChange={event => setDueDate(event.target.value)}
                  required
                />

                <div className="calendar-modal-actions">

                  {popupMode === 'edit' && (

                    <button
                      type="button"
                      className="modal-delete-btn"
                      onClick={() => deleteTask(editingTask)}
                    >
                      Delete
                    </button>

                  )}

                  <button
                    type="button"
                    className="modal-cancel-btn"
                    onClick={closePopup}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="modal-primary-btn"
                  >
                    Save Task
                  </button>

                </div>

              </form>

            )}

          </div>

        </div>

      )}

    </div>
  )
}

export default Calendar