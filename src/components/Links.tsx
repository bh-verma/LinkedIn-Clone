import { BookMarked, Calendar, Newspaper, Users,type LucideIcon } from "lucide-react"

interface LinksTypes{
    title:string,
    Icon:LucideIcon
}
function Links({title, Icon}:LinksTypes){
    return (
        <div style={{display:"flex", gap:"1vw" }}>
            <Icon size={14}/>
            <div>{title}</div>
        </div>
    )
}

function AllLinks(){
    return (
        <div style={{backgroundColor:"white" , fontWeight:"600", borderRadius:"10px", fontSize:"12px" , fontFamily:"system-ui", padding:"1vw" ,display:"flex", flexDirection:"column", gap:"2vh"}}>
            <Links title="Saved items" Icon={BookMarked}/>
            <Links title="Groups" Icon={Users}/>
            <Links Icon={Newspaper} title="Newsletter"/>
            <Links Icon={Calendar} title="Events"/>
        </div>
    )
}
export default AllLinks