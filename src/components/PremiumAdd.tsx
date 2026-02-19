interface PremiumAddTypes{
    caption : string,
    headline : string
}
function PremiumAdd(props: PremiumAddTypes){
    return (
        <div style={{backgroundColor:"white" , borderRadius:"10px" , display:"flex" , paddingLeft:"1vw" , flexDirection:"column" , padding:"1vh" , gap:"1vh"}}>
            <div style={{fontSize:"12px" , fontWeight:"400" , color:"#666666" , width:"10vw"}}>{props.caption}</div>
            <div style={{display:"flex"}}>
                <div>
                    <svg width="1vw" height="2vh"><path fill="#e7a33e" d="M13.34 13.34c.42-.42.66-.99.66-1.59v-7.5C14 3.01 12.99 2 11.75 2h-7.5c-.6 0-1.17.24-1.59.66z"></path><path fill="#c37d16" d="M2.66 2.66c-.42.42-.66.99-.66 1.59v7.5C2 12.99 3.01 14 4.25 14h7.5c.6 0 1.17-.24 1.59-.66z"></path></svg>
                </div>
                <div className="premiumAdd" style={{fontSize:"12px", fontWeight:"600" , marginLeft:"0.6vw" }} >{props.headline}</div>
            </div>
        </div>
    )
}
export {
    PremiumAdd
}