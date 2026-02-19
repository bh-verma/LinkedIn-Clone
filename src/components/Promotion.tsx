interface PromotionTypes{
    title:string,
    description:string,
    caption:string,
    src:string,
    bgsrc:string,
    connection1src:string,
    connection2src:string,
    connectionText:string 
}
function Promotion(props : PromotionTypes){
    return (
        <div style={{width:"22vw", position:"relative"}}>
            <div style={{position:"relative"}}>
                <img src={props.bgsrc} style={{width:"22vw" , height:"7vh", objectFit:"cover" }} />
                <div style={{position:"absolute", backgroundColor:"#F6F7F9", borderRadius:"10px" , top:"1vh", left:"15vw", color:"#626364", fontFamily:"system-ui", fontWeight:"600", fontSize:"12px", padding:"0.5vh"}}>Promoted...</div>
            </div>
            <img src={props.src} style={{width:"6vw", height:"10vh" , objectFit:"cover", position:"absolute" , left:"1vw" , top:"1.5vh", borderRadius:"10px", boxShadow:"1px 1px 5px rgba(0, 0, 0, 0.5)"}}/>
            <div style={{backgroundColor:"white" , fontFamily:"system-ui" ,fontWeight:"400", fontSize:"14px", padding:"2vh", paddingTop:"5vh", display:"flex", flexDirection:"column", gap:"0.5vh"}}>
                <div style={{fontWeight:"600",}}>{props.title}</div>
                <div>{props.description}</div>
                <div style={{fontSize:"12px"}}>{props.caption}</div>
                <div style={{display:"flex", alignItems:"center"}}>
                    <div style={{position:"relative", marginBottom:"3vh"}}>
                        <img src={props.connection1src} style={{position:"absolute", width:"2vw", height:"3vh", borderRadius:"50%"}}/>
                        <img src={props.connection2src} style={{position:"absolute", width:"2vw", height:"3vh", borderRadius:"50%", left:"1vw"}}/>
                    </div>
                    <div style={{paddingLeft:"3vw", color:"#666666",fontFamily:"system-ui" ,fontWeight:"400", fontSize:"12px"}}>{props.connectionText}</div>
                </div>
                <button className="followPromotion" style={{color:"#0966C2", borderRadius:"10px", padding:"1vh", fontFamily:"system-ui", fontWeight:"600px", border:"1px solid #0966C2"}}>Follow</button>
            </div>
        </div>
    )
}
export default Promotion;