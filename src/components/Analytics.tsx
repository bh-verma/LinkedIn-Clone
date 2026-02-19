import { useState } from "react";

interface AnalyticsType{
    title:string,
    caption?:string,
    analytics:number
}

function Impressions(props:AnalyticsType){
    return (
        <div style={{fontFamily:"system-ui" , fontSize:"12px" , fontWeight:"600" , display:"flex" , justifyContent:"space-between" }}>
            <div>
                <div>{props.title}</div>
                <div style={{fontWeight:"400" , color:"#666666"}}>{props.caption}</div>
            </div>
            <div style={{color:"#0966C2"}}>{props.analytics}</div>
        </div>
    )
}

function Analytics(){
    const [count,setCount]=useState(0);

    return (
        <div style={{backgroundColor:"white" , borderRadius:"10px" , display:"flex" , flexDirection:"column", padding:"1vw" , gap:"1vh"}}>
            {/* analytics={count} */}
            <Impressions title="Profile viewers" analytics={20}/> 
            <Impressions title="Connections" caption="Grow your network" analytics={105}/> 
        </div>
    )
}
export default Analytics