import { APITester } from "./APITester.tsx";
import "./index.css";

//componenets
import { TopBar } from "./components/TopBar.tsx";
import { MiddleMiddle } from "./components/MiddleMiddle.tsx";
import  MiddleLeft  from "./components/MiddleLeft.tsx";
import { MiddleRight } from "./components/MiddleRight.tsx";


export function App() {
  return (
    <div style={{fontFamily:"system-ui" }}>
      <TopBar/>
      <div style={{display:"flex" , justifyContent:"center", alignItems:"center"}}>
        <div style={{display:"flex" , justifyContent:"space-evenly"}}>
          <MiddleLeft/>
          <MiddleMiddle/>
          <MiddleRight/>
        </div>
      </div>
    </div>
  );
}

export default App;
