import {type LucideIcon } from "lucide-react"

interface MiniProfileTypes{
    bgsrc:string,
    username:string,
    Icon:LucideIcon,
    description:string,
    src:string,
    location:string,
    businessImageSrc:string,
    businessName:string

}
function MiniProfle(props:MiniProfileTypes){
    return (<div style={{position:"relative" , width:"14.5vw" }}>
        <img src={props.bgsrc} style={{ display:"block", width:"14.5vw", height:"10vh" ,borderTopRightRadius:"10px" , borderTopLeftRadius:"10px", objectFit:"cover"}}/>
        <img src={props.src} style={{borderRadius:"50%" , height:"10vh" , width:"5.5vw" , position:"absolute" , top:"6vh", left:"1vw" , objectFit:"cover"}}/>
        <div style={{ display:"flex", flexDirection:"column",backgroundColor:"white" , paddingTop:"7vh" , borderBottomLeftRadius:"10px" , borderBottomRightRadius:"10px", gap:"1vh"}}>
            <div style={{ display:"flex" , justifyContent:"left" , paddingLeft:"1vw" }} >
                <div style={{fontWeight:"600", fontSize:"20px" }}>{props.username} </div>
                <props.Icon size={18}/>
            </div>
            <div style={{paddingLeft:"1vw" , fontWeight:"400" , fontSize:"12px"}}>{props.description}</div>
            <div style={{paddingLeft:"1vw" , color:"#666666" , fontWeight:"400" , fontSize:"12px"}}>{props.location}</div>
            <div style={{paddingLeft:"0.8vw" , display:"flex" , alignItems:"center" ,paddingBottom:"1vh"}}>
                <img src={props.businessImageSrc} style={{  height:"5vh"}}/>
                <div style={{fontSize:"12px", fontWeight:"600"}}>{props.businessName}</div>
            </div>
        </div>
    </div>)
}
export {
    MiniProfle
}