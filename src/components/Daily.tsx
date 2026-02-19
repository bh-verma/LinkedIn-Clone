import { imags } from "@/utils/image"
import { News } from "./News"
import { Puzzle } from "./Puzzle"
import { ChevronDown } from "lucide-react";

function Daily(){
    return (
    <div style={{backgroundColor:"white", margin:"2vh" , display:"flex", flexDirection:"column", padding:"2vh", borderRadius:"10px", gap:"1vh" }}>
            <div style={{display:"flex", justifyContent:"space-between"}}>
                <div style={{fontFamily:"system-ui" , fontSize:"20px" , fontWeight:"600"}}>LinkedIn News</div>
                <div>
                    <svg fill="currentColor" width="1vw" height="3vh" ><path d="M12 2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2m-3 8v2H7.5A1.5 1.5 0 0 1 6 10.5a1.6 1.6 0 0 1 .1-.5l1.08-3h2.13l-1.09 3zm0-3.75A1.25 1.25 0 1 1 10.25 5 1.25 1.25 0 0 1 9 6.25"></path></svg>
                </div>
            </div>
            <div>
                <div style={{ display:"flex", flexDirection:"column" , gap:"0.5vh"}}>
                    <div style={{fontWeight:"600" , color:"#666666"}}>Top stories</div>
                    <News headline="Veer the Cat Negotiates Salary in Treats" time={7} reads={2790}/>
                    <News headline="Zara Improves Team Morale by Existing" time={10} reads={100}/>
                    <News headline="Zara the Dog Values Snacks Over Stock Options" time={2} reads={8374}/>
                    <News headline="Veer the Cat Declines Agenda, Sits on Laptop" time={6} reads={2933}/>
                    <News headline="Zara the Dog Chooses Walks Over Hustle" time={11} reads={1812}/>
                </div>
            </div>
            <button style={{backgroundColor:"white", border:"none", display:"flex", alignItems:"center" , color:"#404040"}}>
                <div style={{fontWeight:"600", fontFamily:"system-ui" , fontSize:"14px"}}>Show more</div>
                <ChevronDown/>
            </button>
            <div style={{ display:"flex", flexDirection:"column" , gap:"1vh"}}>
                <div  style={{fontWeight:"600" , color:"#666666"}}>Today's puzzles</div>
                <Puzzle name="Zip - a quick brain teaser" caption="Solve in 60s or less!" src={imags.puzzle}/>
            </div>
        </div>
    )
}

export default Daily;