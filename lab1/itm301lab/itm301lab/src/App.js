import React, { useState, useRef, useEffect } from 'react';
import FruitList from './FruitList';
import { v4 as uuidv4 } from 'uuid';
import './App.css';

const LOCAL_STORAGE_KEY = "fruitsApp.fruits";

function App() {
  const [fruits, setFruits] = useState([]);
  const fruitNameRef = useRef();

  useEffect(() => {
    const storedFruits = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
    if (storedFruits) setFruits(storedFruits);
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fruits));
  }, [fruits]);

  function toggleFruit(id) {
    const newFruits = [...fruits];
    const fruit = newFruits.find(fruit => fruit.id === id);
    fruit.complete = !fruit.complete;
    setFruits(newFruits);
  }

  function handleAddFruits() {
    const name = fruitNameRef.current.value;
    if (name === '') return;
    setFruits(prevFruits => {
      return [...prevFruits, { id: uuidv4(), name: name, complete: false }];
    });
    fruitNameRef.current.value = null;
  }

  function handleClearFruits() {
    const newFruits = fruits.filter(fruit => !fruit.complete);
    setFruits(newFruits);
  }

  return (
    <div className="container">
      <h1>Жимсний жагсаалт</h1>

      <div className="input-group">
        <input ref={fruitNameRef} type="text" placeholder="Жимсний нэр оруулах..." />
      </div>

      <div className="button-group">
        <button onClick={handleAddFruits}>Жагсаалт нэмэх</button>
        <button onClick={handleClearFruits}>Арилгах</button>
      </div>

      <FruitList fruits={fruits} toggleFruit={toggleFruit} />

      <div className="count">
        {fruits.filter(fruit => !fruit.complete).length} -ийг нэмсэн
      </div>
    </div>
  );
}

export default App;
