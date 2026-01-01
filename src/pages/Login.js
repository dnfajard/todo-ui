import { Box, Card, CardContent, TextField, Button, Typography, Stack } from '@mui/material';
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { loginUser } from "../api/authApi";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
      e.preventDefault();
        
        try {
          const token = await loginUser(email, password);
          if (token) {
            login(token);
            navigate("/todos");
          } else {
            alert("Invalid credentials");
          }
        } catch (error) {
          alert(error.message); 
        }


    };
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#f5f5f5'
            }}
        >
      <Card sx={{ maxWidth: 400, width: '100%', mx: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" component="h1" gutterBottom textAlign="center" mb={3}>
            Login
          </Typography>

          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleLogin}
            >
              Submit
            </Button>

            <Button
              fullWidth
              variant="outlined"
              size="large"
              onClick={() => navigate("/signup")}
            >
              Create an account
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
    );
}