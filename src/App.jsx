import { useState, useEffect, } from 'react';

function TodoItem({ task, onToggle,onDelete,isEditing, editingText,onStartEdit, onSaveEdit, onCancelEdit, onChangeEdit }) {
  return (
    <li>
  <div onDoubleClick={() => onStartEdit(task)} style={{ width: '100%' }}>
    {isEditing ? (
      <input
        value={editingText}
        autoFocus
        onChange={(e) => onChangeEdit(e.target.value)}
        onBlur={() => onSaveEdit(task.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSaveEdit(task.id);
          if (e.key === 'Escape') onCancelEdit();
        }}
        style={{ width: '100%' }}
      />
    ) : (
      <span
        style={{
          textDecoration: task.completed ? 'line-through' : 'none',
          cursor: 'pointer',
          opacity: task.completed ? 0.7 : 1
        }}
        onClick={() => onToggle(task.id)}
        title="Clic para completar / desmarcar. Doble clic para editar."
      >
        {task.text}
      </span>
    )}
  </div>

  <button type="button" onClick={() => onDelete(task.id)}>Eliminar</button>
</li>   
  );
}

function App() {
  // Ahora cada tarea es un objeto
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [
        { id: 1, text: 'Aprender React', completed: false },
        { id: 2, text: 'Hacer la compra', completed: true },
      ];
    }  catch {
      return [
        { id: 1, text: 'Aprender React', completed: false },
        { id: 2, text: 'Hacer la compra', completed: true },
      ];
    }
  }); 
  const [newTaskText, setNewTaskText] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } , [tasks]);

   const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };
 
  // Función para eliminar una tarea
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    if (editingTaskId === taskId) {
      setEditingTaskId(null);
      setEditingTaskText('');
    }
  };

  // Iniciar edición 
const startEdit = (task) => {
  setEditingTaskId(task.id);
  setEditingTaskText(task.text);
};

const onChangeEdit = (text) => setEditingTaskText(text);

// Guardar edición 
const saveEdit = (taskId) => {
  const text = editingTaskText.trim();
  if (!text) {               // si se queda vacío, cancelamos para no perder por error
    cancelEdit();
    return;
  }
  setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, text } : t)));
  cancelEdit();
};

// Cancelar edición 
const cancelEdit = () => {
  setEditingTaskId(null);
  setEditingTaskText('');
};


  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim() === '') return;
  
    const newTask = {
      id: Date.now(), 
      text: newTaskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  const [filter, setFilter] = useState('all');

  const filteredTasks = (() => {
    switch (filter) {
      case 'active': return tasks.filter(t => !t.completed);
      case 'completed': return tasks.filter(t => t.completed);
      default: return tasks;
    }
  })();

  return (
    <>
    <main>
      <h1>Lista de Tareas</h1>

      <div className="filters" style={{ display:'flex', gap:8, margin:'12px 0' }}>
      <button
        className={filter === 'all' ? 'active' : ''}
        onClick={() => setFilter('all')}
      >Todas</button>

      <button
        className={filter === 'active' ? 'active' : ''}
        onClick={() => setFilter('active')}
      >Pendientes</button>

      <button
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => setFilter('completed')}
      >Completadas</button>
    </div>
      
      {/* 2. Añadimos el evento onSubmit */}
      <form onSubmit={handleSubmit}> 
        <input 
          type="text" 
          placeholder="¿Qué necesitas hacer?"
          value={newTaskText} 
          onChange={(e) => setNewTaskText(e.target.value)} 
        />
        <button type="submit">Agregar</button>
      </form>

            <section>
        <h2>Mis Tareas</h2>
        <ul>
          {/* Usamos .map() para renderizar la lista dinámicamente */}
          {filteredTasks.map((task) => (
            <TodoItem key={task.id} task={task}  onToggle=  {toggleTaskCompletion} onDelete={deleteTask} isEditing={editingTaskId === task.id} editingText={editingTaskText} onStartEdit={startEdit} onSaveEdit={saveEdit} onCancelEdit={cancelEdit} onChangeEdit = {onChangeEdit} /> 
          ))}
        </ul>
      </section>
    </main>
    <footer className="footer">Creado por: <strong>Carlos Flor</strong> y <strong>Acosta</strong></footer>
    </>
      
    
  )
}
      
export default App