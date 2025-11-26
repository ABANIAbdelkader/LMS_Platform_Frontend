"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { funcString } from "../[CourseId]/page";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
const Catigory = ({catigory,func}:{catigory:string , func:funcString}) => {
  if(!catigory){
    catigory="";
  }
    
        const [isEditing, setEditing]=useState(false);
         const [_catigroy , setcatigory ]=useState<string>(catigory);

        const categories = [
  { value: 'accounting', label: 'Accounting' },
  { value: 'computer-science', label: 'Computer Science' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'filming', label: 'Filming' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'music', label: 'Music' },
  { value: 'photography', label: 'Photography' },
];
        return ( <div className="w-125 bg-slate-200 p-2 font-medium  mt-4 rounded-sm">
    <div className="flex justify-between items-center">
    <p>Catigory</p>
    <Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":<div className="flex">
       <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit Catigory
    </div>}</Button>
    </div>
    {!isEditing&&(
         <p className="text-sm font-light">{catigory}</p>
    )||(
        <form className="flex flex-col" onSubmit={(e)=>{
    setEditing(false);
        func(_catigroy||"");
    e.preventDefault();
        }}>
   
   <Select value={_catigroy} onValueChange={setcatigory}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Category" />
  </SelectTrigger>
  <SelectContent>
    {categories.map((category) => (
      <SelectItem key={category.value} value={category.value}>
        {category.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
    <div>
        
    
    <Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
    </div>
        </form>
        
    
    )
    
    }
    </div>  ); 
    }
 
export default Catigory;