interface TopBarPromotionsTypes{
    title : string,
    svg : HTMLElement & SVGElement
}
function TopBarPromotions({svg , title}:TopBarPromotionsTypes){
    return (
        <div style={{display:"flex", flexDirection:"column", alignItems:"center" , fontSize:"12px" , fontWeight:"400" , paddingTop:"0.7vh"}}>
            <div>
                {svg}
            </div>
            <div>
                {title}
            </div>
        </div>
    )
}
export default TopBarPromotions