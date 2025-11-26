"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { useState } from "react";

const Description = ({_description,handelinputfunc}:{_description:string,handelinputfunc:(input:string)=>void} ) => {
    const [description,setdescription]=useState(_description);
    const [isEditing, setEditing]=useState(false);
     
    return ( <div className="w-11/12 bg-slate-200 p-2 pb-4 mt-4 mb-6 rounded-sm">
<div className="flex justify-between items-center">
<p>Chapter description</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":"Edit"}</Button>
</div>
{!isEditing&&(
    <div className=" text-gray-500 mt-2 ml-2">
        {description!=""?description:_description==""?"There is no description":_description}
        </div>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
        handelinputfunc(description)
setEditing(false);
    
e.preventDefault();
    }}>
<Input required value={description} onChange={(e)=>{setdescription(e.target.value)}} placeholder="e.g:building web app"></Input>
<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div>  );
}
 
export default Description;