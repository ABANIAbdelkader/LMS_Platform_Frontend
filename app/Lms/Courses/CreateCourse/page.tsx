"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import axios from "axios";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";


const NewCourse = () => {
    const router =useRouter
    const [coursetitle,setcoursetitle]=useState("");
    function handeltitlesubmit(title:string){
        axios.post(`https://localhost:7069/api/Course/Post?CourseName=${title}`).then(
            (res)=>{toast.error("hi",{style:{backgroundColor:"white",color:"red"}});
            redirect(`/Courses/CreateCourse/CourseDetails/${res.data}`)
    });
    }
    return ( <div className="flex justify-center items-center h-full">
        <div className="border-t-2 border-b-2 border-blue-400 p-2 pt-4 w-10/12 bg-slate-50 pb-4 rounded-3xl">
         <h1>Name your course</h1>
        <p >whate you want to name your course? don&apos;t worry you can change this later</p>
        <form action="" className="flex flex-col" onSubmit={(e)=>{
      
      handeltitlesubmit(coursetitle);
            e.preventDefault();
        }}>
            <p>Course title</p>
            <Input onChange={(e)=>{setcoursetitle(e.target.value)}} className="w-2/3" value={coursetitle} placeholder="e.g.Buliding a react app" ></Input>
            <div className="mt-3 w-2/6 flex justify-between"> 
                <Button variant={"ghost"} className="border-2">Cansel</Button>
                <Button variant={"outline"}  className="bg-slate-300 text-black" type="submit">Continue</Button>
               
            </div>
        </form>
        </div>
        

    </div> );
}
 
export default NewCourse;