"use client"
import { getAlbums, getGenres } from "@/lib/album"
import { Album } from "@/types/album";
import { MouseEventHandler, useState } from "react"
import AlbumCard from "./AlbumCard";
import GenreFilter from "./GenreFilter";


const AlbumList = () => {
  const [albumList, setAlbumList] = useState<Album[]>(getAlbums);
  const [genreList, setGenreList] = useState<string[]>(getGenres);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState<string>("all");
  

  let filtered = albumList; 
  if (filter != "All") {
     filtered = albumList.filter((album) =>
      album.genre == filter
    );
  }
  else{
    filtered = albumList; 
  }


  return (
    <div>
      <div className="flex gap-2 justify-center pt-3 pb-4">
        {
          genreList.map((genre) => (
            <GenreFilter key={genre} genre={genre} setFilter={setFilter} />
          ))
        }
      </div>
      {
        filter == "all" ?
          (<ul className="grid grid-cols-3 gap-2">
            {
              albumList.map((album) => (
                <AlbumCard key={album.title} title={album.title} artist={album.artist} genre={album.genre} image={album.image} ></AlbumCard>
              ))


            }
          </ul>) :
          (
            <ul className="grid grid-cols-3 gap-2">
              {
                filtered.map((album) => (
                  <AlbumCard key={album.title} title={album.title} artist={album.artist} genre={album.genre} image={album.image} ></AlbumCard>
                ))


              }
            </ul>
          )
      }
    </div>
  )
}

export default AlbumList  
