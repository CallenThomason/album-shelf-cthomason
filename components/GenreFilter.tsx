

interface GenreFilterProp{
    genre: string;
     setFilter: (value: string) => void;
     active: boolean; 
    
}
const GenreFilter = ({genre, setFilter, active}: GenreFilterProp) => {
 
 
  
 
  const handleClick = ():void => {
    setFilter(genre); 
  //  changeBackground(); 
   
  }
 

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
