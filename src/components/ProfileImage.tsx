import { ChevronDown } from "lucide-react";

interface profileImageType{
  title: string,
  src:string 
}
function ProfileImage(props : profileImageType){
  return (
    <div className="topBarElement" style={{display:"flex", flexDirection:"column" , alignItems:"center" , cursor:"pointer"}}>
      <img src={props.src} title={props.title} style={{width:"2.5vw" , height:"4.5vh", borderRadius:"50%", objectFit:"cover"}}/>
      <div style={{fontSize:"12px" , fontWeight:"400"}}>{props.title} <ChevronDown size={14}/></div>
    </div>
  )
}

export {
    ProfileImage
}