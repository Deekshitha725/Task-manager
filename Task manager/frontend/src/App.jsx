import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://localhost:5000/api'

const BG_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
  'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80',
  'https://images.unsplash.com/photo-1490750967868-88df5691cc46?w=400&q=80',
]

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Work')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all')

  useEffect(() => { fetchTasks() }, [])

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API}/tasks`)
      setTasks(res.data)
    } catch (err) { console.error(err) }
  }

  const addTask = async () => {
    if (!title.trim()) return
    await axios.post(`${API}/tasks`, { title, category, priority })
    setTitle('')
    fetchTasks()
  }

  const toggleTask = async (id, completed) => {
    await axios.put(`${API}/tasks/${id}`, { completed: !completed })
    fetchTasks()
  }

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`)
    fetchTasks()
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'done') return t.completed
    return true
  })

  const done = tasks.filter(t => t.completed).length
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  const priorityStyle = (p) => {
    if (p === 'high') return { background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5' }
    if (p === 'medium') return { background: '#fef9c3', color: '#ca8a04', border: '1px solid #fde047' }
    return { background: '#dcfce7', color: '#16a34a', border: '1px solid #86efac' }
  }

  const categoryEmoji = (c) => {
    if (c === 'Work') return '💼'
    if (c === 'Personal') return '🏠'
    if (c === 'Study') return '📚'
    return '📌'
  }

  return (
    <div style={{ background: '#f5f0e8', minHeight: '100vh', fontFamily: 'Georgia, serif' }}>

      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -40, left: -40, width: 150, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}/>
        <div style={{ position: 'absolute', bottom: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }}/>

        <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: 'white', margin: 0, letterSpacing: -1 }}>TaskFlow</h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: 8, fontSize: 16 }}>Stay productive, stay awesome ✨</p>

        {/* Stats Row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 24, flexWrap: 'wrap' }}>
          {[
            { label: '📋 Total', value: tasks.length, bg: 'rgba(255,255,255,0.2)' },
            { label: '✅ Done', value: done, bg: 'rgba(52,211,153,0.3)' },
            { label: '⏳ Pending', value: tasks.length - done, bg: 'rgba(248,113,113,0.3)' },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, borderRadius: 16, padding: '12px 24px', backdropFilter: 'blur(10px)' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: 'white' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 20px' }}>

        {/* Progress */}
        {tasks.length > 0 && (
          <div style={{ background: 'white', borderRadius: 16, padding: 20, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6b7280', marginBottom: 10 }}>
              <span>🎯 Overall Progress</span>
              <span style={{ fontWeight: 700, color: '#7c3aed' }}>{progress}%</span>
            </div>
            <div style={{ height: 10, background: '#f3f4f6', borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: 10, width: `${progress}%`, background: 'linear-gradient(90deg, #667eea, #764ba2)', transition: 'width 0.5s ease' }}/>
            </div>
          </div>
        )}

        {/* Inspiration Images */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, overflow: 'hidden', borderRadius: 16 }}>
          {BG_IMAGES.map((src, i) => (
            <div key={i} style={{ flex: 1, height: 80, borderRadius: 12, overflow: 'hidden' }}>
              <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
            </div>
          ))}
        </div>

        {/* Add Task Card */}
        <div style={{ background: 'white', borderRadius: 20, padding: 24, marginBottom: 24, boxShadow: '0 4px 20px rgba(102,126,234,0.15)', border: '2px solid rgba(102,126,234,0.1)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#374151', marginBottom: 16, marginTop: 0 }}>➕ Add New Task</h2>
          <input
            style={{ width: '100%', borderRadius: 12, padding: '12px 16px', border: '2px solid #e5e7eb', fontSize: 14, outline: 'none', marginBottom: 12, boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.2s' }}
            placeholder="What needs to be done? 📝"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            onFocus={e => e.target.style.borderColor = '#667eea'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <select
              style={{ flex: 1, borderRadius: 10, padding: '10px 14px', border: '2px solid #e5e7eb', fontSize: 13, outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
              value={category} onChange={e => setCategory(e.target.value)}
            >
              <option value="Work">💼 Work</option>
              <option value="Personal">🏠 Personal</option>
              <option value="Study">📚 Study</option>
            </select>
            <select
              style={{ flex: 1, borderRadius: 10, padding: '10px 14px', border: '2px solid #e5e7eb', fontSize: 13, outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
              value={priority} onChange={e => setPriority(e.target.value)}
            >
              <option value="low">🟢 Low Priority</option>
              <option value="medium">🟡 Medium Priority</option>
              <option value="high">🔴 High Priority</option>
            </select>
            <button
              onClick={addTask}
              style={{ padding: '10px 24px', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', fontWeight: 700, cursor: 'pointer', fontSize: 14, fontFamily: 'inherit', transition: 'transform 0.1s' }}
              onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.target.style.transform = 'scale(1)'}
            >
              + Add Task
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['all', 'active', 'done'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '8px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: 13, fontFamily: 'inherit', textTransform: 'capitalize',
                background: filter === f ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'white',
                color: filter === f ? 'white' : '#6b7280',
                boxShadow: filter === f ? '0 4px 12px rgba(102,126,234,0.4)' : '0 2px 6px rgba(0,0,0,0.06)'
              }}
            >
              {f === 'all' ? '📋 All' : f === 'active' ? '⏳ Active' : '✅ Done'}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(task => (
            <div
              key={task.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                background: task.completed ? '#f9fafb' : 'white',
                borderRadius: 14, padding: '14px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                border: task.completed ? '1px solid #e5e7eb' : '1px solid rgba(102,126,234,0.15)',
                transition: 'all 0.2s'
              }}
            >
              <button
                onClick={() => toggleTask(task.id, task.completed)}
                style={{
                  width: 26, height: 26, borderRadius: '50%', cursor: 'pointer', flexShrink: 0,
                  background: task.completed ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'white',
                  border: task.completed ? 'none' : '2px solid #d1d5db',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: 'white', fontWeight: 900
                }}
              >
                {task.completed ? '✓' : ''}
              </button>

              <span style={{ flex: 1, fontSize: 15, color: task.completed ? '#9ca3af' : '#1f2937', textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.title}
              </span>

              <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 20, background: '#ede9fe', color: '#7c3aed', fontWeight: 600 }}>
                {categoryEmoji(task.category)} {task.category}
              </span>

              <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600, ...priorityStyle(task.priority) }}>
                {task.priority}
              </span>

              <button
                onClick={() => deleteTask(task.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#d1d5db', fontSize: 20, lineHeight: 1, padding: '0 4px', transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color = '#ef4444'}
                onMouseOut={e => e.target.style.color = '#d1d5db'}
              >×</button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 20px', color: '#9ca3af' }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🌸</div>
              <p style={{ fontSize: 16 }}>{filter === 'done' ? 'No completed tasks yet!' : 'No tasks here. Add one above!'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App