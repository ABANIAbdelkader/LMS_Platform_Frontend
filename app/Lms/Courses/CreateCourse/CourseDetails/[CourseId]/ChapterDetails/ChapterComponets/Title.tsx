'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { useState } from "react";


const ChapterName = ({Name,handelinputfunc}:{Name:string,handelinputfunc:(input:string)=>void} ) => {
    
const [name,setname]=useState<string>(Name);

const [isEditing, setEditing]=useState(false);
    return ( 
<div className="w-11/12 bg-slate-200 p-2 pb-4 mt-6 transition duration-1000  rounded-sm">
<div className="flex justify-between items-center">
<p>Chapter title</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":"Edit"}</Button>
</div>
{!isEditing&&(
    
    <div className="text-gray-500 mt-2">{
       name!=""?name: Name==""?"There in no name":Name
    }</div>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
handelinputfunc(name);
        setEditing(false);
    
e.preventDefault();
    }}>
<Input  required value={name} onChange={(e)=>{setname(e.target.value)}} placeholder="e.g:building web app"></Input>
<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div> );
}
 
export default ChapterName;