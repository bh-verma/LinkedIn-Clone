import { imags } from "@/utils/image";
import { StartPost } from "./StartPost";
import { Posts } from "./Posts";
import SortingOptions from "./SortingOptions";
import Post from "./Post";

function MiddleMiddle(){
    return(
        <div style={{ display:"flex", flexDirection:"column", margin:"2vh", gap:"1vh"}}>
             <StartPost src={imags.zara} placeholder="Start a post"/>
             <SortingOptions/>
             <Posts 
                authorSrc={imags.veerpfp}
                author="Veer"
                authorBio="Indie Orange Kitten (6mo) | Snacks • Naps • Mild Destruction"
                time="3h"
                content={`Zara and Veer Are Running the Office Now :
                        Zara clocks in early and immediately improves the vibe.
                        Veer logs in by sitting on the laptop.
                        Zara believes snacks are earned.
                        Veer believes snacks are a human right.
                        Zara schedules walk breaks.
                        Veer cancels them by attacking shoelaces.
                        Zara tries to be professional.
                        Veer bites the mouse. (Not the USB one.)
                        Somehow, work gets done.
                        Mostly because Zara is patient and Veer is small.
                        Team culture is thriving.
                        Productivity is… negotiable. 🐶🐱✨`}
                contentSrc={imags.petNews}
                connectionType={3}
                suggested={true}
                premium={true}
                likeCount={5}
                comments={7}
                reposts={5}
            />
            <Post/>
        </div>
    )
}
export {
    MiddleMiddle
}