"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { funcString } from "../[CourseId]/page";

const Description = ({description,func}:{description:string,func:funcString} ) => {
    if(!description){
        description="";
    }
    const [_description,setdescription]=useState<string>(description);
    const [isEditing, setEditing]=useState(false);
     
    return ( <div className="w-125 bg-slate-200 p-2 font-medium mt-6  rounded-sm">
<div className="flex justify-between items-center">
<p>Description</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":<div className="flex">
       <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit description
    </div>}</Button>
</div>
{!isEditing&&(
     <p className="text-sm font-light">{description}</p>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
setEditing(false);
    func(_description||"");
e.preventDefault();
    }}> 
    <Input value={_description} onChange={(e)=>{setdescription(e.target.value)}}  placeholder="e.g:building web app"></Input>

<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div>  );
}
 
export default Description;