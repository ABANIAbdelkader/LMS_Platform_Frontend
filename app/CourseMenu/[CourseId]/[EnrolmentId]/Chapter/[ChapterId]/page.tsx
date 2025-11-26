'use client'
import { Chapter } from "@/app/Lms/Courses/CreateCourse/CourseDetails/[CourseId]/ChapterDetails/[ChapterId]/page";
import { Button } from "@/components/ui/button";
import { Avatar } from "@mui/material";
import axios from "axios";
import { LogOut, XCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import ReactPlayer from "react-player";

const ShowChapter = ({params}:{params:Promise<{EnrolmentId:string, ChapterId:string}>}) => {
    const _params=React.use(params);

    const ChapterId=_params.ChapterId;
      const searchParams = useSearchParams();
  const isLocked = searchParams.get("IsLocked") === "true";
  const IsCompleted = searchParams.get("Completed") === "true";

    const [Chapter,setChapter]=useState<Chapter>();
    const [VideoEnded,setVideoEnded]=useState(IsCompleted);

    useEffect(()=>{
      if(!isLocked){
        axios.get(`https://localhost:7069/api/Chapter/${ChapterId}`).then(res=>setChapter(res.data))
  }  },[]);
  
   
    return (
                <div className="h-full focus:border-0 border-0 flex justify-center  overflow-y-scroll">
                    <div className=" w-7/10 ">
                      <div className="w-full h-4/6">
                        <ReactPlayer
          src="https://localhost:7069/videos/05ccfe3e-9c3f-479a-8669-02dcf999b631.mp4"
        height="100%"
        width={"100%"}
          className="h-4/5 w-full"
          controls
          onEnded={
           
            ()=>{
              
              if(IsCompleted){
              return; 
            }
              setVideoEnded(true);
              //increase user progress here
              axios.put(`https://localhost:7069/api/Enrolment/IncreaseScore?EnrollmentId=${_params.EnrolmentId}&ChapterId=${_params.ChapterId}&value=${1}`).then(res=>{});
            }
          } 
        />
                        </div> 
                      
                         <div className="flex justify-between border-b-1  mt-12">
                            <p className="font-bold text-lg">{Chapter?.name}</p>
                            {VideoEnded && <Button variant={"ghost"} className="bg-green-400 rounded-full transition duration-700 mr-2">
                              Completed
                              </Button>
                              || <Button variant={"ghost"} className=" rounded-full transition duration-700 mr-2">
                                <XCircle /> Not Completed
                              </Button>
                            }
                        </div>
                        <div className="mt-8">
                            <p className="font-medium">Objective:</p>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium itaque in, error molestiae odit ducimus, reprehenderit perspiciatis iste repellendus vitae architecto esse blanditiis sequi ullam placeat delectus sed beatae natus Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet accusamus iusto hic nisi, veniam nostrum rerum earum fuga, iste ut illo architecto nam sequi officia fugit quibusdam doloremque dolor inventore.</p>
                        </div>
                    </div>
                </div>
              
            );
}
 
export default ShowChapter;