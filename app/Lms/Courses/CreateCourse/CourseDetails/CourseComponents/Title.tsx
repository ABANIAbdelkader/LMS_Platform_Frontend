"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { Pencil, PenIcon } from "lucide-react";
import { useState } from "react";
import { funcString } from "../[CourseId]/page";
const Title = ({title,func}:{title:string, func:funcString} ) => {
    if(!title){
        title="";
    }
const [_title,settitle]=useState<string>(title);
const [isEditing, setEditing]=useState(false);
    return ( 
<div className="w-125 bg-slate-200 p-2 mt-6  transition duration-1000 font-medium rounded-sm">
<div className="flex justify-between items-center">
<p>Title</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className="h-2 ">
    {  isEditing?"Cansel":
    <div className="flex">
       <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit title
    </div>

}
</Button>
</div>
{!isEditing&&(
    <p className="text-sm font-light">{title}</p>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
setEditing(false);
     func(_title||"");
e.preventDefault();
    }}>
<Input value={_title} onChange={(e)=>{settitle(e.target.value)}} placeholder="e.g:building web app"></Input>
<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div> );
}
 
export default Title;