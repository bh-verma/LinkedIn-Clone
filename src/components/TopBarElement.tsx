import type { LucideIcon } from "lucide-react"

interface elementTypes{
  notificationCount : number,
  Icon : LucideIcon,
  title : string,
  size : number
}
function TopBarElement({Icon , title , notificationCount , size} : elementTypes ){
  return (
    <div className="topBarElement" > 
        {/* notification circle */}
      <div style={{borderRadius:"1000px" , fontSize:"13px" , fontWeight:"bold", color:"white" , backgroundColor:"#CB112D" , width:"40%" ,  textAlign:"center" , visibility:(notificationCount > 0 ? "visible":"hidden") }}>
        {notificationCount}
      </div>

      {/* icon */}
      <div style={{display:"flex", flexDirection:"column" , alignItems:"center" , justifyContent:"center" , cursor:"pointer"}}>
        <Icon size={size} /> 
       <div style={{fontSize:"12px" , fontWeight:"400"}}>{title}</div>
      </div>
    </div>
  )
}
export {
    TopBarElement
}