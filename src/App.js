import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import News from './components/News'

const App = () => {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<News category="all" />} />
          <Route path="/cricket" element={<News category="cricket" />} />
          <Route path="/google" element={<News category="google" />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
