import { ChevronRight } from "lucide-react"

interface PuzzleTypes{
    name : string,
    caption : string ,
    src : string
}
export function Puzzle(props:PuzzleTypes){
    return (
        <div style={{display:"flex" , gap:"1vw" , alignItems:"center" , justifyContent:"center"}}>
            <img src={props.src} style={{width:"4vw"}}/>
            <div>
                <div style={{fontWeight:"600" , fontSize:"14px"}}>{props.name}</div>
                <div style={{fontWeight:"400" , fontSize:"12px" , color:"#666666"}}>{props.caption}</div>
            </div>
            <ChevronRight/>
        </div>
    )
}