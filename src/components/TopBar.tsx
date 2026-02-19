import { useState } from "react";

//componets
import { SearchBox } from "./SearchBox.tsx";
import { TopBarElement } from "./TopBarElement.tsx";
import { ProfileImage } from "./ProfileImage.tsx";
import TopBarPromotions from "./TopBarPromotions.tsx";

//images
import { imags } from "../utils/image.ts";

//icons
import { House , Users , BriefcaseBusiness , MessageCircleMore , Bell, Grid3X3 } from "lucide-react";


function TopBar(){
    const [count,setCount]=useState(0);

    function notification(){
        //there will be diff functions and variables for all button separately
    }

  return (
    <div style={{display:"flex", justifyContent:"space-between" , paddingRight:"15vw" , paddingLeft:"15vw" , backgroundColor:"white" , alignItems:"center"}}>
      {/* left */}
      <div style={{display:"flex" , gap:"1vw"}}>
         <img src={imags.LinkedInLogo} style={{width:"2vw" , cursor:"pointer"}}/>
         <SearchBox placeholder="Search"/>
      </div>

      {/* right */}
      <div style={{display:"flex" , alignItems:"center" , gap:"1vw" , fontFamily:"system-ui" , fontSize:"12px" , color:"#666666" , cursor:"pointer"}}>
        <TopBarElement title="Home" notificationCount={count} Icon={House} size={20}/>
        <TopBarElement title="My Network" notificationCount={55} Icon={Users} size={20}/>
        <TopBarElement title="Jobs" notificationCount={count} Icon={BriefcaseBusiness}size={20} />
        <TopBarElement title="Messaging" notificationCount={14} Icon={MessageCircleMore}size={20} />
        <TopBarElement title="Notifications" notificationCount={count} Icon={Bell} size={20}/>

        <ProfileImage title="Me" src={imags.zara} />

        <div style={{height:"7vh" , borderLeft:"1px solid #E8E8E8" , width:"0.1vw"}}></div>

        <TopBarElement title="For Businesses" notificationCount={0} Icon={Grid3X3} size={20} />

        <TopBarPromotions title="Try Premium For ₹0" svg= {<svg style={{width:"24", height:"24"}} ><path fill="#e7a33e" d="M20.01 20.01c.63-.63.99-1.48.99-2.38V6.38C21 4.51 19.49 3 17.62 3H6.38c-.9 0-1.75.36-2.38.99l16.02 16.02z"></path><path fill="#c37d16" d="M3.99 3.99C3.36 4.62 3 5.48 3 6.38v11.25c0 1.87 1.51 3.38 3.38 3.38h11.25c.9 0 1.75-.36 2.38-.99z"></path></svg>}/>

      </div>
    </div>
  )
}

export {
    TopBar
}