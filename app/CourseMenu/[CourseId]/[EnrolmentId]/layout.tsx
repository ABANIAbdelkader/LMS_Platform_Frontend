process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import React, { ReactNode, useEffect } from "react";



import { CirclePlay, FireExtinguisher, LogOut, MoveLeft, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, Container } from "@mui/material";

import CourseSidebar from "./(components)/CourseSidebar";
interface Enrolmenttype{
    id:number,
    studentId:number,
    courseId:number,
    score:number,
    completedChapterList:string
}
const CourseLayout =async ({children,params}:{children:React.ReactNode,params:Promise<{CourseId:string,EnrolmentId:string }> }) => {
   


const Params=await params;

    const Response = await fetch("https://localhost:7069/api/Enrolment/3", {
  method: "GET",
});

   const Enrolment=await Response.json() as Enrolmenttype;
  return (
        <div className="flex h-full   w-full">
             <CourseSidebar completedChapterList={Enrolment.completedChapterList} Enrolmentid={Params.EnrolmentId} CourseId={Params.CourseId} Score={Enrolment?.score}></CourseSidebar>
                 <div className="w-9/12"> 
                    
                    
             <div className="h-15 w-full flex justify-end items-center mr-3 border-1 border-slate-200">
                    <Button variant={"ghost"} className="hover:bg-gray-400 rounded-full transition duration-700 mr-2"><LogOut /> Exit</Button>
                    <Avatar className="mr-3">A</Avatar>
                </div > 
                 <div className="w-full h-9/10 border-0 focus:border-white " >
             
               
    {children
    }
        </div>
                    </div> 
        </div>
    );
}
 
export default CourseLayout;