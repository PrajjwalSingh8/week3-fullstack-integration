import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function TaskManagerPage() {
  const { token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');

  const config = { headers: { Authorization: Bearer  } };

  const fetchTasks = async () => {
    const res = await axios.get(http://localhost:5000/api/tasks?status=, config);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await axios.post('http://localhost:5000/api/tasks', { title }, config);
    setTitle('');
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    await axios.put(http://localhost:5000/api/tasks/, { status: nextStatus }, config);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(http://localhost:5000/api/tasks/, config);
    fetchTasks();
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Welcome, {user?.name} — Task Manager</h2>
      <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input type="text" placeholder="New task title..." value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 1, padding: '8px' }} />
        <button type="submit" style={{ padding: '8px 16px' }}>Add Task</button>
      </form>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'pending', 'completed'].map((st) => (
          <button key={st} onClick={() => setFilter(st)} style={{ fontWeight: filter === st ? 'bold' : 'normal' }}>
            {st.toUpperCase()}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((t) => (
          <li key={t._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', border: '1px solid #ddd', marginBottom: '8px', borderRadius: '6px' }}>
            <span style={{ textDecoration: t.status === 'completed' ? 'line-through' : 'none' }}>
              {t.title} <small>({t.status})</small>
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => toggleStatus(t)}>Toggle Done</button>
              <button onClick={() => deleteTask(t._id)} style={{ color: 'red' }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
