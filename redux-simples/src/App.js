import React from 'react';
import logo from './logo.svg';
import './styles/App.css';

import Intervalo from './components/Intervalo';
import Media from './components/Media';
import Soma from './components/Soma';
import Sorteio from './components/Sorteio';

function App() {
  return (
    <div className="App">
      <div className='linha'>
        <Intervalo></Intervalo>
      </div>      
      <div className='linha'>
        <Media></Media>
        <Soma></Soma>
      </div>            
      <div className='linha'>
        <Sorteio></Sorteio>
      </div>      
    </div>
  );
}

export default App;
