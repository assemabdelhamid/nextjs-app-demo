import { resolve } from "styled-jsx/css"
import PostDetail from "../component/postDetails"
import { Suspense } from "react"
import Loading from "./loading"


export default async function PostId(props){
    let a = await props.params
    let x = await a.postId


   
        
             
    return(
        <div>
            <h1 className="px-4">Post Details</h1>
            <Suspense fallback={<Loading></Loading>}>
            <PostDetail x={x}></PostDetail>
            </Suspense>
        </div>
    )
}