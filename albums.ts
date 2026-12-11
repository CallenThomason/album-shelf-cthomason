import { Album } from "./types/album"

export const albums: Album[] = [
    {title: "Back in Black", artist: "AC/DC", genre: "Rock", image: "/Bib.jpg" },
     {title: "Born in the U.S.A", artist: "Bruce Springsteen", genre: "Rock", image: "/Bruce-Springsteen.webp" },
      {title: "Master of Puppets", artist: "Metallica", genre: "Metal", image: "/Metallica.jpg" },
       {title: "Paranoid", artist: "Black Sabbath", genre: "Metal", image: "/para.webp" },
        {title: "Led Zepplin IV", artist: "Led Zeppelin", genre: "Rock", image: "/led.jpg"},
         {title: "Operation: Doomsday", artist: "MF DOOM", genre: "Hip-hop", image:"/doom.jpg" },
          {title: "Raising Hell", artist: "Run-DMC", genre: "Hip-hop", image: "/R.jpg" },
           {title: "Heart Shaped Box", artist: "Nirvana", genre: "Rock", image: "/heart.jpg" },
            {title: "Dr. Feelgood", artist: "Motley Crew", genre: "Metal", image: "/dr.jpg" },
             {title: "Licensed to ill", artist: "Beastie Boys", genre: "Hip Hop", image: "/beast.jpg" },
]

export const Genres: string[] = [
    "Rock", "Metal", "Hip-hop", "All"
]