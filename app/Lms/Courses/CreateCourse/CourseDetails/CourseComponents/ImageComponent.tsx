"use client"
import { Button } from "@/components/ui/button";

import { Input } from "@mui/material";
import { Pencil,Image, CirclePlus, Upload, ImageUp } from "lucide-react";
import { useState } from "react";
import { funcNumber } from "../[CourseId]/page";

const ImageComponent = ({url ,func }: {url: string,func:(file:File)=>void} ) => {
    
   const [isEditing, setEditing]=useState(false);
     const [image,setimage]=useState<File|null>(null);

    return ( <div className="w-125 bg-slate-200 p-2 font-medium mt-6  rounded-sm">
<div className="flex justify-between items-center">
<p>Image</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className="hover:bg-slate-200 h-2 ">{isEditing?"Cansel":<div className="flex">
     {(url==""||!url)&&(
        <div className="flex">
            <CirclePlus className="h-4 w-4 mr-1 mt-0.5" />
Add image
        </div>
     )||(<div className="flex">
         <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit Image
     </div>
        
     )
     } 
    </div>}</Button>
</div>
{!isEditing&&(
    <div className="w-full  h-70 mt-2  bg-slate-300 flex justify-center rounded-sm items-center">
        {(url&&url!="")&&(
        <img src={"https://localhost:7069/"+url} alt="Course Image" className="object-cover w-full h-70 rounded-sm"/>
        )||(
            <Image className="h-10 w-10 text-slate-500" />
        )
        }
    </div>
)||(
   <form onSubmit={(e)=>{
       e.preventDefault();
       if(image){
          func(image);
          setEditing(false);
       }
   }} className="w-full  h-45 mt-2  bg-slate-100 flex flex-col justify-between rounded-sm items-center">
   <input type="file" id="file"  hidden required placeholder="image"  onChange={(e)=>setimage(e.target.files?.[0] || null)} className="w-2/3  ml-3 mt-15" />
    <label className="w-2/3  flex flex-col items-center justify-center ml-3 mt-15" htmlFor="file">
    <ImageUp size={24}/>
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
 
export default ImageComponent;