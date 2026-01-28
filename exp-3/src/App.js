import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Chip from '@mui/material/Chip';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('myTasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
  }, [tasks]);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#1976d2' },
    },
  });

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask.trim(), completed: false }]);
    setNewTask('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editText.trim() } : t));
    setEditId(null);
    setEditText('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const clearAll = () => {
    setTasks([]);
    setConfirmClearAll(false);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            To-Do List
          </Typography>
          <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {/* Input + Add */}
        <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
          <TextField
            fullWidth
            label="What needs to be done?"
            variant="outlined"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') addTask(); }}
          />
          <Button variant="contained" startIcon={<AddIcon />} onClick={addTask}>
            Add
          </Button>
        </Box>

        {/* Filters & Stats */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(_, newFilter) => { if (newFilter) setFilter(newFilter); }}
            aria-label="task filter"
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="pending">Pending</ToggleButton>
            <ToggleButton value="completed">Completed</ToggleButton>
          </ToggleButtonGroup>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip label={`Total: ${stats.total}`} color="primary" />
            <Chip label={`Pending: ${stats.pending}`} color="warning" variant="outlined" />
            <Chip label={`Done: ${stats.completed}`} color="success" variant="outlined" />
          </Box>
        </Box>

        {/* Task List */}
        <List sx={{ bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1 }}>
          {filteredTasks.length === 0 ? (
            <ListItem>
              <ListItemText primary="No tasks to show" sx={{ textAlign: 'center', color: 'text.secondary' }} />
            </ListItem>
          ) : (
            filteredTasks.map((task) => (
              <ListItem
                key={task.id}
                disablePadding
                secondaryAction={
                  <>
                    {editId !== task.id && (
                      <>
                        <IconButton edge="end" aria-label="edit" onClick={() => startEdit(task.id, task.text)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton edge="end" aria-label="delete" onClick={() => deleteTask(task.id)}>
                          <DeleteIcon color="error" />
                        </IconButton>
                      </>
                    )}
                  </>
                }
              >
                <ListItemButton dense onClick={() => { if (editId !== task.id) toggleComplete(task.id); }}>
                  <ListItemIcon>
                    <Checkbox edge="start" checked={task.completed} tabIndex={-1} disableRipple />
                  </ListItemIcon>

                  {editId === task.id ? (
                    <Box sx={{ display: 'flex', flexGrow: 1, gap: 1 }}>
                      <TextField
                        fullWidth
                        size="small"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(task.id); }}
                        autoFocus
                      />
                      <Button variant="contained" size="small" onClick={() => saveEdit(task.id)}>
                        Save
                      </Button>
                    </Box>
                  ) : (
                    <ListItemText
                      primary={task.text}
                      primaryTypographyProps={{
                        style: {
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? 'text.secondary' : 'text.primary',
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))
          )}
        </List>

        {/* Action Buttons */}
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          {tasks.some(t => t.completed) && (
            <Button variant="outlined" color="warning" onClick={clearCompleted}>
              Clear Completed
            </Button>
          )}
          {tasks.length > 0 && (
            <Button variant="outlined" color="error" onClick={() => setConfirmClearAll(true)}>
              Clear All Tasks
            </Button>
          )}
        </Box>
      </Container>

      {/* Confirmation Dialog for Clear All */}
      <Dialog open={confirmClearAll} onClose={() => setConfirmClearAll(false)}>
        <DialogTitle>Clear All Tasks?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently delete all {stats.total} tasks. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmClearAll(false)}>Cancel</Button>
          <Button onClick={clearAll} color="error" variant="contained">Clear All</Button>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
}

export default App;