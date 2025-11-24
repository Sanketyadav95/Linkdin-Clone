import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import MyNetwork from './pages/MyNetwork/MyNetwork';
import Jobs from './pages/Jobs/Jobs';
import Messaging from './pages/Messaging/Messaging';
import Notifications from './pages/Notifications/Notifications';
import Profile from './pages/Profile/Profile';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="app__body">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mynetwork" element={<MyNetwork />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/messaging" element={<Messaging />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;