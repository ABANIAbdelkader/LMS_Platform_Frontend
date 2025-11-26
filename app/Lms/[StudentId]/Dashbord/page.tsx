'use client'
import { useEffect, useState } from "react"
import { json } from "stream/consumers"
import Compleated from "./Components/CompleatedCourses"
import { CoursewithScore } from "../Browse/page"
import { Progress } from "@/components/Progress"
import { BookOpen } from "lucide-react"
import InProgress from "./Components/InProgress"
import axios from "axios"

export default function Dashbord() {
  const [courses,setcourses]=useState<CoursewithScore[]>([]);
  useEffect(()=>{
    axios.get("https://localhost:7069/api/Enrolment?StudentId=6").then((res)=>{setcourses(res.data)})
  },[]);
  return (<div className="p-5">
   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
    <div className="grid-cols-2">
   <InProgress coursesnumber={3}></InProgress>
    </div>
 
   
    <div className="grid-cols-2">
   <Compleated Coursesnumber={2}></Compleated> 
   </div>
    </div> 
<div className="grid sm:grid-cols-2 lg:grid-cols-4  gap-3">
          {courses.map((coursewithscore) => (
            <div key={coursewithscore.course.id} className="border-1 border-gray-200 w-full rounded-lg p-2 ">
               <img src={"https://localhost:7069/"+coursewithscore.course.imageUrl} className="w-full sm:h-32 h-50  rounded" />
               <p className="text-lg  font-semibold ">{coursewithscore.course.title}</p>
               <p className="text-gray-500 mb-2 ">{coursewithscore.course.catigory}</p>
               <div className="flex justify-start items-center">
               <div className="p-1 bg-blue-100 rounded-full mr-2"><BookOpen size={16} className="text-blue-600" /></div>
               <p className="text-gray-400"> 2 Chapters</p>
            </div>
                 {coursewithscore.score!=-1&&(
                  <div 
  // Dynamically set the text color for the score text
  className={
    coursewithscore.score === 100
      ? 'text-green-300' // Green text for 100%
      : 'text-blue-400'  // Blue text otherwise
  }
>
    <Progress
        value={coursewithscore.score}
        className={`
            bg-white 
            border-1 
            border-gray-100 
            mt-3 
            ${
               
                coursewithscore.score === 100
                    ? '[&>div]:bg-green-300' 
                    : '[&>div]:bg-blue-500'  
            }
        `}
    />
    <p className="font-normal mt-1">
        {coursewithscore.score}% Complete
    </p>
</div>
                   )||(
                  <p className="text-gray-800 font-medium mt-4">${coursewithscore.course.price+".00"}</p>
                  )

                 }
               </div>
          ))}
        </div>
    
    
  </div>)}
  