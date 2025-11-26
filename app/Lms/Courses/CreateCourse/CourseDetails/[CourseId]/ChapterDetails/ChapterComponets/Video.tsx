"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { FileVideoCamera, HardDriveUpload, ImageUp } from "lucide-react";
import { useState } from "react";

const Video = ({url,handelinputfunc}:{url:string,handelinputfunc:(input:File|undefined)=>void}) => {
   const [isEditing, setEditing]=useState(false);
     const [videoFile,setvideoFile]=useState<File>();
    return ( <div className="w-11/12 bg-slate-200 p-2  mt-6    rounded-sm">
<div className="flex justify-between items-center">
<p>Chapter video</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":"Edit"}</Button>
</div>
{!isEditing&&((url && url!="")&&(
    
        <div className="h-65 rounded-sm  flex justify-center items-center  bg-slate-100 mt-4 w-full">
            <video className="h-full w-120 rounded-b-sm" controls >
                <source src={"https://localhost:7069/"+url} className="h-full w-full"/>
            </video>
        </div>
   
   
)||(  <div className="h-65 rounded-sm flex justify-center items-center  bg-slate-100 mt-4 w-full">
<FileVideoCamera className="h-10 w-10 text-slate-500" />
    </div>))||(
   <form onSubmit={(e)=>{
  handelinputfunc(videoFile);
  setEditing(false);
       e.preventDefault();
       
   }} className="h-65 rounded-sm flex flex-col justify-center items-center  bg-slate-100 mt-4 w-full">
   <input type="file" id="file"  hidden required placeholder="image"  onChange={(e)=>{setvideoFile(e.target.files?.[0] || undefined)}} className="w-2/3  ml-3 mt-15" />
    <label className="w-2/3  flex flex-col items-center justify-center ml-3 mt-15" htmlFor="file">
   <HardDriveUpload size={30} className="text-slate-500" />
    <span className="w-full h-10  flex flex-col justify-center mr-1 items-center cursor-pointer">
      
        <span className="ml-1 font-light text-blue-300">choose an image</span>
    </span>
    </label>
   <Button variant="default" type="submit" className="w-1/6 ml-4  h-7 mb-1  p-0 ">Upload</Button>
   </form>

)

}
</div>  );
}
 
export default Video;