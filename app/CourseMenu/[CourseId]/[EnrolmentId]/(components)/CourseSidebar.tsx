

import { CustomChapter } from "@/app/Lms/Courses/CreateCourse/CourseDetails/CourseComponents/Chaptrslist";
import { Progress } from "@/components/Progress";


import { CirclePlay } from "lucide-react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import Chapterfield from "./Chapterfiled";

const  CourseSidebar =async ({CourseId,Enrolmentid: EnrolmentId,Score=50,completedChapterList}:{CourseId:string,Enrolmentid:string,Score:number|undefined,completedChapterList:string}) => {
   
     
 const Responce= await  fetch(`https://localhost:7069/api/Chapter/GetCustumlist?CourseId=${CourseId}`).then(res=>{return res});

const Chapters:CustomChapter[]=await Responce?.json() as CustomChapter[];
    
   return ( <div className="w-4/12 h-full">
<div className="h-35 flex flex-col justify-between items-center border-b-1"> 
             
             <p className="font-bold flex justify-center  text-lg ">
                {"yoou ga"}
            </p>
            <div className="w-full text-blue-400">
                <div className="w-9/10 ml-5 ">
                    <Progress value={50} className="bg-white border-1  [&>div]:bg-blue-300 border-gray-200"></Progress>
                 <p className="flex justify-start mb-4 mt-1 w-full">{Score}% Completed</p>
                </div>

            </div>
            </div>
           <div className="h-9/12 overflow-visible mt-2 overflow-y-scroll">
            {Chapters?.map((c)=>{
    return(
        <Chapterfield key={c.id} c={c} CourseId={CourseId} IsLocked={false}
         EnrolmentId={EnrolmentId} Completed={completedChapterList.includes(`/${c.id}/`)}></Chapterfield>
   )})}
           </div>

    </div> );
}
 
export default CourseSidebar;