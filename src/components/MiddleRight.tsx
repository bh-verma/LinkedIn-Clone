import { imags } from "@/utils/image"
import AboutLinks from "./AboutLinks"
import Daily from "./Daily"
import Promotion from "./Promotion"


function MiddleRight(){
    return (
        <div style={{width:"25vw", display:"flex" , flexDirection:"column" , alignItems:"center"}}>
            <Daily/>
            <Promotion bgsrc={imags.defalutWallpaper} title="Pet Bank of India" description="Zara, grow your career by following Pet Bank of India" caption="Stay informed on industry news and trends" src={imags.petbank} connection1src={imags.UserImage} connection2src={imags.UserImage} connectionText="Veer & 15 other connections also follow"/> 
            <AboutLinks/>
        </div>
    )
}
export{
    MiddleRight
}