import {  MouseEventHandler } from "react";

interface GenreFilterProp{
    genre: string;
     setFilter: (value: string) => void;
    
}
const GenreFilter = ({genre, setFilter}: GenreFilterProp) => {
  
  const handleClick = ():void => {
    setFilter(genre); 
  }
  
    return (
    <div>
      <button 
          className="rounded-sm bg-blue-200 px-4 py-2 text-black"
          onClick={handleClick}
      >{genre}</button>
    </div>
  )
}

export default GenreFilter
