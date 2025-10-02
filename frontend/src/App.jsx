import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, Container } from '@mui/material';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import GameDetail from './components/games/GameDetail';
import Navbar from './components/shared/Navbar';
import AddGameForm from './components/AddGameForm';
import Home from './components/Home';

function PrivateRoute({ children }) {
  const isLoggedIn = !!localStorage.getItem('token');
  return isLoggedIn ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <CssBaseline />
      <Navbar />
      <Container maxWidth="lg" style={{ marginTop: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/games/:id" element={
            <PrivateRoute>
              <GameDetail />
            </PrivateRoute>
          } />
          <Route path="/add-game" element={
            <PrivateRoute>
              <AddGameForm />
            </PrivateRoute>
          } />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;