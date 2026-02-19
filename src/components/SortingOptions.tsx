import { ChevronDown } from "lucide-react";

function Option(){
    return (
        <div style={{fontWeight:"600"}}>Top <ChevronDown size={10}/> </div>
    )
}
function SortingOptions(){
    return (
        <div style={{display:"flex", width:"38vw", color:"#626160", justifyContent:"space-between",alignItems:"center", fontFamily:"system-ui", fontSize:"12px"}}>
                <div style={{width:"31vw", height:"0.1vh",borderTop:"0.5px solid #626160" }}></div>
                <div style={{display:"flex", gap:"0.5vw"}}>
                    <div>Sort by: </div>
                    <Option/>
                </div>
        </div>
    )
}
export default SortingOptions;