"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { FileChartColumn, Pencil } from "lucide-react";

const Atashments = () => {
     const [isEditing, setEditing]=useState(false);
     
    return ( <div className="w-full ml-1 bg-slate-200 p-2 font-medium mt-6  md:w-11/12 rounded-sm">
<div className="flex justify-between items-center">
<p>Atashments</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":<div className="flex">
       <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit Atashment
    </div>}</Button>
</div>
{!isEditing&&(
    <div className="w-full  h-45 mt-2  bg-slate-300 flex justify-center rounded-sm items-center">
  <FileChartColumn className="h-10 w-10 text-slate-500"/>
  </div>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
setEditing(false);
    
e.preventDefault();
    }}>
<Input placeholder="e.g:building web app"></Input>
<div>
    

<Button  variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div>  );
}
 
export default Atashments;