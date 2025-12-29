import React, { useEffect, useState } from 'react'

const Memory = () => {
    const [gridsize ,setGrid] = useState(4);

  const [cards ,setCrad] = useState([]);
   const [solved ,setSolved] = useState([]);
    const [disable ,setDisble] = useState([]);
    const [flipped , setFlipped] = useState([]);

     const [won ,setWon] = useState([]);
  
const handleGridSizeChange =(e)=>{   
const size = parseInt(e.target.value);
if(size >=2 && size <=10) setGrid(size)
};

const initializGame = () =>{
    const totalCards = gridsize * gridsize; // 16
    const pairCount = Math.floor(totalCards /2); // 8

    const number  = [...Array(pairCount).keys().map((n)=> n+1)];
    const shuffledCards = [...number, ...number].sort((a, b)=> Math.random
()-0.5)
.slice(0, totalCards)
.map((number,index)=> ({id: index, number}));

setCrad(shuffledCards);
setFlipped ([]);
setDisble ([]);
setSolved([]);
setWon(false)



console.log(shuffledCards);
}

useEffect(()=>{
    initializGame();

}, 
[gridsize]);
const handleClick=()=>{
  if(disable || won) return;
}



  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-grey-100 p-4'>

        <h1 className='text-3xl font-bold mb-6'> Memory Game </h1>
  {/* INPUT */}
  <div className='mb-4'>
    
<label htmlFor='gridSize'> Grid Size :(max 10)</label>
<input type='number' id='gridSize' min="2" max="10" value="gridSize" 
onChange={handleGridSizeChange}
className='border-2 border-gray-300 rounded px-2 py-1' 
>
    
</input>
</div>




{/* Game Borad  */}
<div className={`grid gap-2 mb-4`}
style={{
    gridTemplateColumns:`repeat(${gridsize},minmax(0,1fr))`,
    width:`min(100%, ${gridsize *5.5}rem)`
}}
>
{cards.map((cards)=>{
    return ( 
    <div key={cards.key}
    onClick={handleClick}
     className='aspect-square flex items-center justify-center text-xl
    font-bold rounded-lg cursor-pointer transition-all duration-300 bg-gray-300 text-gray-400'>
        {cards.number}
        </div>
        ) ;
})}

</div>




{/* Result  */}





  {/* Result / Play Again Btn   */}




    </div>
  )
}

export default Memory