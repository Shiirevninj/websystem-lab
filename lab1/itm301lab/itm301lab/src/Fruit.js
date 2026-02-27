import React from 'react' 
export default function Friut({ fruit, toggleFruit }) { 
    function handleFruitClick() { 
        toggleFruit(fruit.id) 
    } 
    return ( 
    <div className="fruit-item"> 
        <label> 
            <input 
            type="checkbox" 
            checked={fruit.complete} 
            onChange={handleFruitClick} 
            /> 
4r            {fruit.name} 
            </label> 
            </div>     
    );
} 