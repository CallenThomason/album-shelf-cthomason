"use client"
import { getAlbums, getGenres } from "@/lib/album"
import { Album } from "@/types/album";
import { useState } from "react"
import AlbumCard from "./AlbumCard";
import GenreFilter from "./GenreFilter";


const AlbumList = () => {
  const [albumList, setAlbumList] = useState<Album[]>(getAlbums);
  const [genreList, setGenreList] = useState<string[]>(getGenres);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState<string>("All");


  let filtered: Album[] = [];
  if (filter != "All") {
    filtered = albumList.filter((album) =>
      album.genre == filter
    );
  }


  return (
    <div>
      <div className="flex gap-2 justify-center pt-3 pb-4">
        {
          genreList.map((genre) => (
            <GenreFilter key={genre} genre={genre} setFilter={setFilter} active={filter == genre} />
          ))
        }
      </div>
      {
        filter == "All" ? (
           <p className="flex justify-center text-zinc-400 italic">{albumList.length} albums showing out of {albumList.length}</p>
        ) :
        <p className="flex justify-center text-zinc-400 italic">{filtered.length} albums showing out of {albumList.length}</p>
      }

      {
        filter == "All" ?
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
