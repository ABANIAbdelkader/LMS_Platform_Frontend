'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { useState } from "react";

const Access = ({IsFree,handelIsFreeCheckInput}:{IsFree:boolean,handelIsFreeCheckInput:(IsFree:boolean)=>void} ) => {
  console.log("===================isFree==========",IsFree);
     const [isEditing, setEditing]=useState(false);
     const [isFree, setIsFree]=useState(IsFree);
     
    return ( <div className="w-11/12 bg-slate-200 p-2 pb-4 mt-4 rounded-sm">
<div className="flex justify-between items-center">
<p>Free Priview Chapter</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":"Edit"}</Button>
</div>
{!isEditing&&(
    <div className="text-gray-500 mt-2">This chapter is {IsFree?"":"not"} free for priview </div>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
setEditing(false);

    handelIsFreeCheckInput(isFree);
e.preventDefault();
    }}>
        <div className="flex items-center mb-3 mt-2">

<input type="checkbox" checked={isFree} onChange={(e)=>{
    setIsFree(e.target.checked);}} className="ml-2"/> <span className="font-normal  text-gray-400 ml-6">Check this to make chapter free for priview </span>
        </div>
<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div>  );
}
 
export default Access;