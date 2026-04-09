import { useEffect, useState } from "react";
import { Box, Container, Card, CardContent, Typography, TextField, Button, IconButton, Alert } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from "react-router-dom";
import { getTodos, addTodo, editTodo, deleteTodo } from "../api/todosApi";
import { logout } from "../api/authApi";
import { TODO_COLORS } from '../theme/theme';


export default function Todos() {
  
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText ] = useState("");
  
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
       loadTodos();
    }, []);


    const loadTodos = async () => {
      try {
        const data = await getTodos();
        setError(null);
        setTodos(data);
      } catch (err) {
        setError(err.message);
      }
    }
    const handleAddTodo = async () => {
      try {
        const added = await addTodo(newTodo);
        setError(null);
        setTodos([...todos, added]);
      } catch (err) {
        setError(err.message);
      }
    
      setNewTodo("");
    }

    const handleLogout = async () => {
      try {
        await logout();
        setError(null);
        navigate('/login');
      } catch (err) {
        setError(err.message);
      }

    }

    const handleDeleteTodo = async (id) => {
      try{
          await deleteTodo(id);
          setError(null);
          setTodos(todos.filter(todo => todo.id !== id));
      } catch (err) {
          setError(err.message);
      }
    }

    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditText(todo.text);
    }

    const cancelEdit = () => {
        setEditingId(null);
        setEditText("");
    }

    const saveEdit = async (id) => {
      try {
        const updated = await editTodo(id, editText);
        setTodos(todos.map(todo => todo.id === id ? updated : todo));
        setEditingId(null);
        setEditText("");

      } catch (err) {
          setError(err.message);
      }
    }

    const handleKeyPress = (e, action) => {
        if (e.key === 'Enter') {
            action();
        }
    }
    
    return (
        
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <Typography variant="h5" fontWeight="600">
          MindfulTasks
        </Typography>
        <Button variant="contained" onClick={handleLogout}>
          Log Out
        </Button>
      </Box>
      <Container maxWidth="md" sx={{ pt: 3 }}>
        {/* Header */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="h4" component="h1" fontWeight={600} color="text.primary">
                  ✨ My Todo List
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Stay organized, one task at a time
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Add Todo */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <TextField
                fullWidth
                placeholder="Add a new task..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyUp={(e) => handleKeyPress(e, handleAddTodo)}
              />
              <Button
                variant="contained"
                onClick={handleAddTodo}
              >
                Add
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Todo List */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            {todos.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 5, color: 'text.secondary' }}>
                <Typography>No tasks yet. Add one above to get started!</Typography>
              </Box>
            ) : (
              todos.map((todo, index) => {
                const isEditing = editingId === todo.id;
                const borderColor = TODO_COLORS.border[index % 3];

                return (
                  <Box
                    key={todo.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      p: 2.25,
                      mb: 1.5,
                      bgcolor: isEditing ? TODO_COLORS.background.editing : TODO_COLORS.background.normal,
                      borderRadius: 3,
                      borderLeft: `4px solid ${borderColor}`,
                      transition: 'all 0.2s',
                      '&:hover': {
                        bgcolor: TODO_COLORS.background.hover,
                        transform: 'translateX(2px)'
                      }
                    }}
                  >
                    {isEditing ? (
                      <>
                        <TextField
                          fullWidth
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyUp={(e) => handleKeyPress(e, () => saveEdit(todo.id))}
                          autoFocus
                          size="small"
                        />
                        <IconButton 
                          onClick={() => saveEdit(todo.id)} 
                          color="secondary"
                          sx={{ bgcolor: 'secondary.main', color: 'white', '&:hover': { bgcolor: '#38a169' } }}
                        >
                          <SaveIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={cancelEdit} 
                          sx={{ 
                            bgcolor: TODO_COLORS.icon.cancel, 
                            '&:hover': { bgcolor: TODO_COLORS.icon.cancelHover } 
                          }}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        <Box sx={{ flex: 1, fontSize: '1.05rem', color: 'text.primary' }}>
                          {todo.text}
                        </Box>
                        <IconButton 
                          onClick={() => startEdit(todo)} 
                          size="small" 
                          sx={{ 
                            color: TODO_COLORS.icon.default, 
                            '&:hover': { color: 'primary.main' } 
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={() => handleDeleteTodo(todo.id)} 
                          size="small" 
                          sx={{ 
                            color: TODO_COLORS.icon.default, 
                            '&:hover': { color: 'error.main' } 
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </>
                    )}
                  </Box>
                );
              })
            )}
          </CardContent>
        </Card>

        {error && <Alert severity="error" sx={{ mb: 3, p: 2 }}>{error}</Alert>}
      </Container>
    </Box>
    );
};