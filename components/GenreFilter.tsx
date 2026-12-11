import {  MouseEventHandler, useState } from "react";

interface GenreFilterProp{
    genre: string;
     setFilter: (value: string) => void;
     active: boolean; 
    
}
const GenreFilter = ({genre, setFilter, active}: GenreFilterProp) => {
 
  const [background, setBackground] = useState<string>("rounded-sm bg-blue-200 px-4 py-2 text-black"); 
  
 
  const handleClick = ():void => {
    setFilter(genre); 
  //  changeBackground(); 
   
  }
  // const changeBackground = ():void =>{
  //   setBackground("rounded-sm bg-blue-700 px-4 py-2 text-black");   
  // }

  const bg = active ? "rounded-sm bg-blue-700 px-4 py-2 text-black"
  : "rounded-sm bg-blue-200 px-4 py-2 text-black"; 

  
    return (
    <div>
      <button 
          className={bg}
          onClick={handleClick}
          
      >{genre}</button>
    </div>
  )
}

export default GenreFilter
