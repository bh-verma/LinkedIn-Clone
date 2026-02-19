import { Dot } from "lucide-react"
interface NewTypes{
    time:number,
    reads:number,
    headline:string
}
function News(props:NewTypes){
    return (
        <div style={{display:"flex" , fontFamily:"system-ui", fontWeight:"600", fontSize:"14px" , flexDirection:"column" , gap:"0.5vh"}}>
            <div>{props.headline}</div>
            <div style={{display:"flex",fontSize:"12px", fontWeight:"400", color:"#666666"}}>
                <div>{props.time}h ago</div>
                <div><Dot size={15}/></div>
                <div>{props.reads} readers</div>
            </div>
        </div>
    )
}
export {
    News
}