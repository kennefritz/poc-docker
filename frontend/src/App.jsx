import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:5001/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState({ titre: '', description: '' })
  const [loading, setLoading] = useState(true)

  // Charger les tâches au démarrage
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setTodos(data)
      setLoading(false)
    } catch (error) {
      console.error('Erreur:', error)
      setLoading(false)
    }
  }

  const addTodo = async (e) => {
    e.preventDefault()
    if (!newTodo.titre.trim()) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo)
      })
      const data = await response.json()
      setTodos([...todos, data])
      setNewTodo({ titre: '', description: '' })
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const toggleComplete = async (todo) => {
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, complete: !todo.complete })
      })
      const updated = await response.json()
      setTodos(todos.map(t => t.id === updated.id ? updated : t))
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      setTodos(todos.filter(t => t.id !== id))
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  if (loading) return <div style={styles.container}>Chargement...</div>

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 Todo List - Docker Stack</h1>
      <p style={styles.subtitle}>.NET + React + PostgreSQL</p>

      <form onSubmit={addTodo} style={styles.form}>
        <input
          type="text"
          placeholder="Titre de la tâche"
          value={newTodo.titre}
          onChange={(e) => setNewTodo({ ...newTodo, titre: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Description (optionnel)"
          value={newTodo.description}
          onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>Ajouter</button>
      </form>

      <div style={styles.todoList}>
        {todos.map(todo => (
          <div key={todo.id} style={styles.todoItem}>
            <div style={styles.todoContent}>
              <input
                type="checkbox"
                checked={todo.complete}
                onChange={() => toggleComplete(todo)}
                style={styles.checkbox}
              />
              <div>
                <h3 style={{ 
                  ...styles.todoTitle, 
                  textDecoration: todo.complete ? 'line-through' : 'none',
                  color: todo.complete ? '#999' : '#333'
                }}>
                  {todo.titre}
                </h3>
                {todo.description && (
                  <p style={styles.todoDescription}>{todo.description}</p>
                )}
              </div>
            </div>
            <button 
              onClick={() => deleteTodo(todo.id)} 
              style={styles.deleteButton}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center',
    color: '#333'
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginTop: '-10px'
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  input: {
    flex: 1,
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px'
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  todoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  todoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '5px',
    border: '1px solid #eee'
  },
  todoContent: {
    display: 'flex',
    gap: '15px',
    alignItems: 'flex-start',
    flex: 1
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    marginTop: '5px'
  },
  todoTitle: {
    margin: '0 0 5px 0',
    fontSize: '18px'
  },
  todoDescription: {
    margin: 0,
    color: '#666',
    fontSize: '14px'
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '20px'
  }
}

export default App