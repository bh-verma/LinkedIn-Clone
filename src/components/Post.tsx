import { useEffect, useState } from "react";
import { IPosts, Posts } from "./Posts"; // IPosts has a err whyy??
import axios from "axios";

const min=0;
const max=100;

function Post(){
    const [post,setPost]= useState<IPosts[]>([]);
    const [currentPosts,setCurrentPost]= useState(1);

    let newPosts : IPosts[] =[];

    useEffect(()=>{
        async function fetchPosts(){
            let responseContent : string [] =[];

            for(let i=currentPosts;i<currentPosts+10;i++){
                let response=await axios.get(`https://jsonplaceholder.typicode.com/todos/${i}`);
                responseContent.push(response.data.title);
            }

            let responseImg =await axios.get(`https://randomuser.me/api/?inc=name,picture,email&results=${currentPosts+10}`);

            // console.log(responseImg.data.results[0].picture);

            newPosts = responseContent.map((content,i)=>{
                let p ={
                    authorSrc:responseImg.data.results[i].picture.medium,
                    author:responseImg.data.results[i].name.first,
                    authorBio:responseImg.data.results[i].email,
                    comments:Math.floor(Math.random()*(max-min+1)+min),
                    connectionType:Math.floor(Math.random()*(3-2+1)+2),
                    content:content,
                    contentSrc:`https://picsum.photos/559/314?random=${i+1}`,
                    likeCount:Math.floor(Math.random()*(max-min+1)+min),
                    premium:(Math.random()>=0.5),
                    reposts:Math.floor((Math.random()*(max-min+1)+min)),
                    suggested:(Math.random()>=0.5),
                    time:`${Math.floor(Math.random()*(23-1+1)+1)}h`
                }
                return (p);
        })
        }
        fetchPosts().then(()=>{setPost(newPosts);});

    },[currentPosts])

    return(<div style={{display:"flex", flexDirection:"column", gap:"1vh"}}>  
        {
        post.map((p,i)=>
                <Posts key={i}
                    author={p.author}
                    authorBio={p.authorBio} 
                    authorSrc={p.authorSrc}
                    comments={p.comments}
                    connectionType={p.connectionType}
                    content={p.content}
                    contentSrc={p.contentSrc}
                    likeCount={p.likeCount}
                    premium={p.premium}
                    reposts={p.reposts}
                    suggested={p.suggested}
                    time={p.time}
                />

        )}  
        </div>)
}

export default Post;