import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../App.css'

function Tasks({ tasks, setTasks, categories = [] }) {

  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = searchParams.get('category') || ''

  const [task, setTask] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(activeCategory)

  const [expandedTasks, setExpandedTasks] = useState([])
  const [editingId, setEditingId] = useState(null)

  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editDueDate, setEditDueDate] = useState('')

  // Keep selected category synchronized with URL
  useEffect(() => {
    setSelectedCategory(activeCategory)
  }, [activeCategory])

  // Get today's date in YYYY-MM-DD format
  const getToday = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  // Filter tasks according to selected category
  const filteredTasks = activeCategory
    ? tasks.filter(item => item.category === activeCategory)
    : tasks

  // Add Task
  const addTask = () => {

    if (task.trim() === '') {
      alert('Please enter a task')
      return
    }

    if (!selectedCategory) {
      alert('Please select a category')
      return
    }

    const newTask = {
      id: Date.now(),
      name: task.trim(),
      description: description.trim(),
      category: selectedCategory,
      dueDate: dueDate,
      completed: false,
      createdAt: new Date().toISOString()
    }

    setTasks(prev => [...prev, newTask])

    setTask('')
    setDescription('')
    setDueDate('')
  }

  // Complete or Undo
  const completeTask = (id) => {

    setTasks(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  // Delete Task
  const deleteTask = (id) => {

    if (!window.confirm('Do you want to delete this task?')) {
      return
    }

    setTasks(prev => prev.filter(item => item.id !== id))

    setExpandedTasks(prev =>
      prev.filter(taskId => taskId !== id)
    )
  }

  // Show or Hide Notes
  const toggleNotes = (id) => {

    setExpandedTasks(prev =>
      prev.includes(id)
        ? prev.filter(taskId => taskId !== id)
        : [...prev, id]
    )
  }

  // Start Editing
  const startEdit = (item) => {

    setEditingId(item.id)
    setEditName(item.name)
    setEditDescription(item.description || '')
    setEditCategory(item.category || '')
    setEditDueDate(item.dueDate || '')
  }

  // Save Edited Task
  const saveEdit = (id) => {

    if (editName.trim() === '') {
      alert('Task name cannot be empty')
      return
    }

    if (!editCategory) {
      alert('Please select a category')
      return
    }

    setTasks(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              name: editName.trim(),
              description: editDescription.trim(),
              category: editCategory,
              dueDate: editDueDate
            }
          : item
      )
    )

    setEditingId(null)
  }

  // Cancel Editing
  const cancelEdit = () => {

    setEditingId(null)
    setEditName('')
    setEditDescription('')
    setEditCategory('')
    setEditDueDate('')
  }

  // Change category filter
  const handleCategoryFilter = (value) => {

    setSearchParams(value ? { category: value } : {})
    setSelectedCategory(value)
  }

  const selectedCategoryInfo = categories.find(
    item => item.name === activeCategory
  )

  return (

    <div className="tasks-page">

      <h1>
        {activeCategory
          ? `${selectedCategoryInfo?.icon || '📁'} ${activeCategory} Tasks`
          : 'My Task Manager'}
      </h1>

      <p>Organize your day, one task at a time!</p>

      {/* ADD TASK */}

      <div className="task-input-section">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={e => setTask(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') addTask()
          }}
        />

        <textarea
          placeholder="Add a short note (optional)..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows="2"
        />

        {/* Category Selection */}

        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          <option value="">Choose a category</option>

          {categories.map(category => (
            <option key={category.id} value={category.name}>
              {category.icon} {category.name}
            </option>
          ))}

        </select>

        {/* Due Date Selection */}

        <label className="due-date-label">
          📅 Task Due Date
        </label>

        <input
          type="date"
          value={dueDate}
          min={getToday()}
          onChange={e => setDueDate(e.target.value)}
        />

        <button
          className="add-task-btn"
          onClick={addTask}
        >
          + Add Task
        </button>

      </div>

      {/* CATEGORY FILTER */}

      <div className="task-filter">

        <label>Filter by category:</label>

        <select
          value={activeCategory}
          onChange={e => handleCategoryFilter(e.target.value)}
        >
          <option value="">All Tasks</option>

          {categories.map(category => (
            <option key={category.id} value={category.name}>
              {category.icon} {category.name}
            </option>
          ))}

        </select>

        {activeCategory && (
          <button
            className="clear-filter-btn"
            onClick={() => handleCategoryFilter('')}
          >
            View All Tasks
          </button>
        )}

      </div>

      {/* TASK COUNT */}

      <h2>
        {activeCategory ? activeCategory : 'My Tasks'}
        {' '}({filteredTasks.length})
      </h2>

      {/* TASK LIST */}

      {filteredTasks.length === 0 ? (

        <div className="empty-tasks">
          <h3>📝 No tasks found!</h3>
          <p>
            {activeCategory
              ? `Add your first ${activeCategory} task.`
              : 'Add your first task and get started.'}
          </p>
        </div>

      ) : (

        <div className="task-list">

          {filteredTasks.map(item => (

            <div className="task-card" key={item.id}>

              {editingId === item.id ? (

                /* EDIT MODE */

                <div className="edit-task-form">

                  <input
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    placeholder="Task name"
                  />

                  <textarea
                    value={editDescription}
                    onChange={e => setEditDescription(e.target.value)}
                    placeholder="Write your task notes..."
                    rows="3"
                  />

                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value)}
                  >
                    <option value="">Choose category</option>

                    {categories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.icon} {category.name}
                      </option>
                    ))}

                  </select>

                  <label>📅 Due Date</label>

                  <input
                    type="date"
                    value={editDueDate}
                    onChange={e => setEditDueDate(e.target.value)}
                  />

                  <div className="edit-actions">

                    <button
                      className="save-btn"
                      onClick={() => saveEdit(item.id)}
                    >
                      ✓ Save
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              ) : (

                /* NORMAL TASK VIEW */

                <>

                  <div className="task-top">

                    <div className="task-name">

                      <span className={
                        item.completed ? 'completed' : ''
                      }>
                        {item.name}
                      </span>

                      <small className="task-category-label">
                        {categories.find(
                          category => category.name === item.category
                        )?.icon || '📁'} {item.category || 'Uncategorized'}
                      </small>

                      <small className={
                        item.completed
                          ? 'status-completed'
                          : 'status-pending'
                      }>
                        {item.completed ? 'Completed' : 'Pending'}
                      </small>

                      {item.dueDate && (
                        <small className="task-due-date">
                          📅 Due: {item.dueDate}
                        </small>
                      )}

                    </div>

                    <div className="task-actions">

                      <button
                        className={
                          item.completed ? 'undo-btn' : 'complete-btn'
                        }
                        onClick={() => completeTask(item.id)}
                      >
                        {item.completed ? '↩ Undo' : '✓ Complete'}
                      </button>

                      <button
                        className="edit-btn"
                        onClick={() => startEdit(item)}
                        title="Edit task"
                      >
                        ✏️
                      </button>

                      <button
                        className="delete-icon-btn"
                        onClick={() => deleteTask(item.id)}
                        title="Delete task"
                        aria-label={`Delete ${item.name}`}
                      >
                        🗑️
                      </button>

                    </div>

                  </div>

                  {/* NOTES TOGGLE */}

                  <button
                    className="notes-toggle"
                    onClick={() => toggleNotes(item.id)}
                  >
                    <span>
                      ♡ {expandedTasks.includes(item.id)
                        ? 'Hide Notes'
                        : 'View Notes'}
                    </span>

                    <span>
                      {expandedTasks.includes(item.id) ? '⌃' : '⌄'}
                    </span>

                  </button>

                  {/* EXPANDABLE DESCRIPTION */}

                  {expandedTasks.includes(item.id) && (

                    <div className="task-description">

                      {item.description ? (
                        <p>{item.description}</p>
                      ) : (
                        <p className="no-description">
                          No notes added yet. Click Edit to add one.
                        </p>
                      )}

                    </div>

                  )}

                </>

              )}

            </div>

          ))}

        </div>

      )}

    </div>

  )
}

export default Tasks