
import { useState, useEffect } from 'react'
import API from './api'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  // Load tasks from MongoDB
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await API.get('/tasks')
        setTasks(response.data)
      } catch (error) {
        console.error('Error fetching tasks:', error)
        alert('Could not load tasks from backend')
      }
    }

    fetchTasks()
  }, [])

  // Add new task
  async function addTask(e) {
    e.preventDefault()

    if (!title.trim() || !dueDate) {
      alert('Please enter a task and due date')
      return
    }

    const newTask = {
      title: title.trim(),
      priority,
      dueDate,
      status: 'Pending'
    }

    try {
      const response = await API.post('/tasks', newTask)
      setTasks([...tasks, response.data])
      setTitle('')
      setPriority('Medium')
      setDueDate('')
    } catch (error) {
      console.error('Error adding task:', error)
      alert('Could not add task')
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      await API.delete(`/tasks/${id}`)
      setTasks(tasks.filter(task => task._id !== id))
    } catch (error) {
      console.error('Error deleting task:', error)
      alert('Could not delete task')
    }
  }

  // Update task status
  async function updateStatus(id, newStatus) {
    try {
      const response = await API.put(`/tasks/${id}`, {
        status: newStatus
      })

      setTasks(tasks.map(task =>
        task._id === id ? response.data : task
      ))
    } catch (error) {
      console.error('Error updating task:', error)
      alert('Could not update task status')
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || task.status === filter

    return matchesSearch && matchesFilter
  })

  const completed = tasks.filter(
    task => task.status === 'Completed'
  ).length

  const pending = tasks.filter(
    task => task.status === 'Pending'
  ).length

  const inProgress = tasks.filter(
    task => task.status === 'In Progress'
  ).length

  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <span>Student Task Manager</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome back! 👋</h2>
          <p>Organize your studies and stay productive.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </section>

        <section className="task-form">
          <h2>Add a New Task</h2>

          <form onSubmit={addTask}>
            <input
              type="text"
              placeholder="Enter task name"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />

            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

            <button type="submit">+ Add Task</button>
          </form>
        </section>

        <section className="task-list">
          <h2>My Tasks</h2>

          <input
            className="search"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="filters">
            {['All', 'Pending', 'In Progress', 'Completed'].map(
              status => (
                <button
                  key={status}
                  className={filter === status ? 'active' : ''}
                  onClick={() => setFilter(status)}
                >
                  {status}
                </button>
              )
            )}
          </div>

          {filteredTasks.length === 0 ? (
            <p className="empty">No tasks found.</p>
          ) : (
            filteredTasks.map(task => (
              <div className="task-card" key={task._id}>
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p>Due: {task.dueDate}</p>

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority} Priority
                  </span>

                  <span className="status">{task.status}</span>
                </div>

                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={e =>
                      updateStatus(task._id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
