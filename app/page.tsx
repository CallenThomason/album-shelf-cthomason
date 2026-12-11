import AlbumList from "@/components/AlbumList";


export default function Home() {
  return (
   <main>
    <h1 className="flex justify-center font-extrabold text-4xl">Cal's Favorite Album Shelf</h1>
    <AlbumList /> 
   </main>
  );
}
