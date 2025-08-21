import React from 'react';
import logo from './logo.svg';
import './App.css';

// ✅ Import your NavBar component
import NavBar from './nav/NavBar'; // Adjust the path if it's located elsewhere
function App() {
  return (
    <div className="App">
      {/* ✅ Add the NavBar at the top */}
      <NavBar />

      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
