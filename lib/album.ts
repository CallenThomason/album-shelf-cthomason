import { albums, Genres } from "@/albums";
import { Album } from "@/types/album";

export const getAlbums = (): Album[] => {
    return albums; 
}

export const getGenres = (): string[] => {
    return Genres; 
}