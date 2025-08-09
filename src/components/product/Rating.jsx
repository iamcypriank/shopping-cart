import { StarHalf , Star ,StarOff } from "lucide-react";

export default function Rating({ rate }){
    const rating= [];
    for(let i=0;i<5;i++){
        if(i<=rate){
            rating.push(<Star key={i} className="h-3 w-3 fill-amber-400 stroke-amber-400 "   />)
        }else{
            rating.push(<Star key={i}  className="h-3 w-3 stroke-amber-400 " />)
        }
    }
    return rating
}