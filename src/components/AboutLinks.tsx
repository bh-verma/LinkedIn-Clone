import { imags } from "@/utils/image";
import { ChevronDown , Linkedin } from "lucide-react";

function AboutLinks(){
    return (
        <div style={{width:"22vw" , margin:"2vh" , display:"flex", flexDirection:"column", gap:"1vh"}}>
            <div style={{color:"#787775", fontFamily:"system-ui", fontWeight:"400", fontSize:"12px", display:"flex", flexDirection:"column", gap:"0.5vh"}}>
                <div style={{display:"flex", justifyContent:"space-evenly"}}>
                    <div>About</div>
                    <div>Accessibility</div>
                    <div>Help Center</div>
                </div>
                <div style={{display:"flex", justifyContent:"space-evenly"}}>
                    <div>Privacy & Terms <ChevronDown size={15}/></div>
                    <div>Ad Choices</div>
                    <div>Advertising</div>
                </div>
                <div style={{display:"flex", justifyContent:"space-evenly"}}>
                    <div>Business Services <ChevronDown size={15}/></div>
                    <div>Get the LinkedIn app</div>
                </div>
                <div style={{display:"flex", justifyContent:"space-evenly"}}>More</div>
            </div>
            <div style={{ fontFamily:"system-ui", fontWeight:"400", fontSize:"12px", display:"flex", gap:"1vw", justifyContent:"center"}}>
                <div style={{color:"#0966C2", fontWeight:"600"}}>LinkedIn <Linkedin size={13}/></div>
                <div>LinkedIn Corporation &copy; 2026</div>
            </div>
        </div>
    )
}
export default AboutLinks;