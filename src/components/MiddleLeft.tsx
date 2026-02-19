import { imags } from "@/utils/image"
import { MiniProfle } from "./MiniProfile"
import { ShieldCheck } from "lucide-react"
import { PremiumAdd } from "./PremiumAdd"
import Analytics from "./Analytics"
import AllLinks from "./Links"

function MiddleLeft(){

    return (
        <div style={{margin:"2vh" , display:"flex" , flexDirection:"column", gap:"2vh" , cursor:"pointer" , borderRadius:"10px"}}>
            <MiniProfle bgsrc={imags.Wallpaper} username="Zara" Icon={ShieldCheck} description="Indie Dog (2yr) | Snacks • Walks • Office Dog" src={imags.zara} location="New Delhi, Delhi" businessName="Zara's business" businessImageSrc={imags.business} />
            <PremiumAdd caption="Access exclusive tools & insights" headline="Don't miss: Premium for ₹0"/>
            <Analytics/>
            <AllLinks/>
        </div>
    )
}

export default MiddleLeft