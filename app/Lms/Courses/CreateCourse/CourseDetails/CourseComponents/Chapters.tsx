"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { CirclePlus, Pencil } from "lucide-react";
import { useState } from "react";
import ChaptersList from "./Chaptrslist";
import axios from "axios";

const Chapters = ({courseId}:{courseId:string}) => {
     const [isAdding, setAdding]=useState(false);
     const [chapername,setchaptername]=useState<string>("");
     function AddChaptertoBackend(){

        axios.post(`https://localhost:7069/api/Chapter/Post?ChapterName=${chapername}&CourseId=${courseId}`).then(res=>{});
     }
    return ( <div className="w-full ml-1 bg-slate-200 p-2 font-medium md:w-11/12 mb-5 mt-6  rounded-sm">
<div className="flex justify-between mb-3 items-center">
<p>Chapters</p>
<Button variant={"ghost"} onClick={()=>{setAdding(!isAdding)}} className="hover:bg-slate-200 h-2 ">{isAdding?"Cansel":<div className="flex">
     {!isAdding&&(
        <div className="flex">
            <CirclePlus className="h-4 w-4 mr-1 mt-0.5" />
Add Chapter
        </div>
     )||(<div className="flex">
         <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Cansel
     </div>
        
     )
     } 
    </div>}</Button>
</div>
{isAdding&&(<div>
    <form className="flex flex-col" onSubmit={(e)=>{
AddChaptertoBackend();
  setAdding(false);
   setchaptername("");
e.preventDefault();
    }}> 
    <Input value={chapername} required onChange={(e)=>{setchaptername(e.target.value)}}  placeholder="e.g:building web app"></Input>

<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>


</div>)||(
<ChaptersList  courseId={courseId}></ChaptersList>
)}

</div>  );
}
 
export default Chapters;