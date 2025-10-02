import { useContext } from "react";
import { FoodContext } from "../contexts/FoodContext";

export function useFood(){
    const context = useContext(FoodContext)

    if(!context){
        throw new Error('Outside the scope of the Food Provider')
    }

    return context
}