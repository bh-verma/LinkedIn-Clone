import { Search } from "lucide-react";
interface searchBoxTypes{
  placeholder : string
}
function SearchBox(props: searchBoxTypes){
  return (
    <div style={{  width:"270px" , display:"flex" , border:"solid 1px" , borderRadius:"37px" , padding:"1px"}}>
        <Search style={{height:"1.7vh" , paddingTop:"0.7vh"}}/>
        <input placeholder={props.placeholder} type="text" style={{border:"none" }} />
    </div>
  )
}
export {
    SearchBox
}