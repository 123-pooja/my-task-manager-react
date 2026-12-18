import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'

function Categories({ categories, setCategories }) {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState('📌')
  const [color, setColor] = useState('#EDE9FE')

  const addCategory = (e) => {
    e.preventDefault()

    if (!name.trim()) {
      alert('Please enter a category name')
      return
    }

    const exists = categories.some(
      item => item.name.toLowerCase() === name.trim().toLowerCase()
    )

    if (exists) {
      alert('This category already exists')
      return
    }

    const newCategory = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      icon,
      color
    }

    setCategories(prev => [...prev, newCategory])

    setName('')
    setDescription('')
    setIcon('📌')
    setColor('#EDE9FE')

    alert('Category added successfully!')
  }

  const deleteCategory = (e, id) => {
    e.stopPropagation()

    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(prev =>
        prev.filter(item => item.id !== id)
      )
    }
  }

  return (
    <div className="categories-page">

      <h1>My Categories</h1>
      <p>Organize your tasks by category.</p>

      <form className="category-form" onSubmit={addCategory}>

        <h2>Add New Category</h2>

        <input
          type="text"
          placeholder="Category name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Short description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <label>Choose an icon</label>

        <select
          value={icon}
          onChange={e => setIcon(e.target.value)}
        >
          <option value="📌">📌 General</option>
          <option value="📚">📚 Study</option>
          <option value="💼">💼 Work</option>
          <option value="🏠">🏠 Personal</option>
          <option value="❤️">❤️ Health</option>
          <option value="🎯">🎯 Goals</option>
          <option value="🛒">🛒 Shopping</option>
          <option value="💡">💡 Ideas</option>
          <option value="🎮">🎮 Games</option>
        </select>

        <label>Choose a colour</label>

        <input
          type="color"
          value={color}
          onChange={e => setColor(e.target.value)}
        />

        <button type="submit" className="add-category-btn">
          + Add Category
        </button>

      </form>

      <h2>All Categories ({categories.length})</h2>

      <div className="category-grid">

        {categories.map(category => (

          <div
            className="category-card"
            key={category.id}
            style={{ borderTop: `4px solid ${category.color}` }}
            onClick={() =>
              navigate(`/tasks?category=${encodeURIComponent(category.name)}`)
            }
          >

            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <button
              type="button"
              className="category-delete-btn"
              onClick={e => deleteCategory(e, category.id)}
            >
              🗑️ Delete
            </button>

            <p className="category-hint">
              Click to view tasks →
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Categories