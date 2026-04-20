import Image from "next/image";
import Link from "next/link";

export default async function Home() {
   let response = await fetch("https://dummyjson.com/posts" , 
    {
      next:{
        revalidate: 120
      }
    }
   )
    let posts = await response.json()
    let post = posts.posts.map((e)=>{

     return (
       <div key={e.id} className="bg-amber-200 m-2 text-black p-4 rounded-2xl ">
        <Link href={`/${e.id}`}  >
        <h1 className="hover:text-indigo-700">{e.title}</h1>
        </Link>
        <p>{e.body}</p>
      </div>
     )
    })
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black px-50">
      {post}
    </div>
  );
}
