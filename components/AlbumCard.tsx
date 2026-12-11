"using client"
import Image from "next/image"; 
interface AlbumCardProp {
    title: string;
    artist: string;
    genre: string;
    image: string; 
}

const AlbumCard = ({ title, artist, genre, image}: AlbumCardProp) => {
    return (
        <li className="flex flex-col items-center gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3" >
           <Image 
                      src={image}
                      alt="The best Digimon ever."
                      width={96}
                      height={96} 
                      className="h-20 w-20 rounded-sm"
                      />
            <span className="font-bold text-zinc-900">{title}</span>
            <div className="flex gap-4">
            <span className="  text-base text-zinc-900">{artist}</span>
            <span className=" rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{genre}</span>
            </div>
        </li>

    )
}

export default AlbumCard
