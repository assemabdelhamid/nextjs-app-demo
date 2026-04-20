import { resolve } from "styled-jsx/css"

export default async function PostDetail({x}){
    


    await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve()
        },2000)
    })

    
        let response = await fetch(`https://dummyjson.com/posts/${x}` , 
            {
              next:{
                revalidate: 120
              }
            }
           )
            let posts = await response.json()
        
             
    return(
        <div>
            <div className="bg-amber-200 m-2 text-black p-4 rounded-2xl ">
                <h1>{posts.title}</h1>
                <hr />
                <p>{posts.body}</p>
            </div>
        </div>
    )
}