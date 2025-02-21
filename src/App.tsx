import React from 'react';
import logo from './logo.svg';
import './App.css';
import TextExample from './components/Card';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  return (
    <div className="App" style={{ backgroundColor: '#f0f0f2', minHeight: '100vh' }}>
      <div>
        <TextExample/>
      </div>
    </div>
  );
}

export default App;
