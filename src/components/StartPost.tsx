import type { LucideIcon } from "lucide-react"
import { SquarePlay , Image , NotebookText } from "lucide-react"
interface StartPostTypes{
    src: string,
    placeholder: string
}

interface OptionTypes{
    icon:LucideIcon , 
    title:string ,
    color:`#${string}`
}
function Options({icon : Icon , title , color}:OptionTypes){
 return <div style={{display:"flex"}}>
    <Icon style={{color}}/>
    <div style={{fontWeight:"600" , color:"#404040", fontSize:"16px"}}>{title}</div>
 </div>
}

function StartPost(props : StartPostTypes){
    return(
        <div>
            <div style={{display:"flex" ,flexDirection:"column", width:"38vw" , paddingTop:"1vh" , paddingBottom:"2vh" , backgroundColor:"white" , alignItems:"center" , justifyContent:"center", gap:"2vh" , borderRadius:"8px"}}>
                <div style={{ display:"flex", justifyContent:"center", alignItems:"center" , gap:"0.5vw"}}>
                    <img src={props.src} style={{height:"7vh" , width:"4vw" , objectFit:"cover", borderRadius:"50%"}}/>
                    <button style={{height:"5vh" , width:"30vw" , borderRadius:"47px" , border:" solid 1px" , fontSize:"16px"  , fontWeight:"600" , backgroundColor:"white", color:"#191919" , paddingLeft:"1vw", textAlign:"left" }}>{props.placeholder}</button>
                </div>
                <div style={{display:"flex", justifyContent:"space-between", width:"32vw"}}>
                    <Options title="Video" icon={SquarePlay} color="#45712E"/>
                    <Options title="Photo" icon={Image} color="#0966C2"/>
                    <Options title="Write Article" icon={NotebookText} color="#B2401F"/>
                </div>
            </div>
        </div>
    )
}
export {
    StartPost
}