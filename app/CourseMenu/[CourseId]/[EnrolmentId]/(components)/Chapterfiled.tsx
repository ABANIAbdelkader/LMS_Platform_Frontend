'use client'
import { CustomChapter } from "@/app/Lms/Courses/CreateCourse/CourseDetails/CourseComponents/Chaptrslist";
import { CircleCheckBig, CirclePlay } from "lucide-react";
import {  useRouter } from "next/navigation";

const Chapterfield = ({c,CourseId,EnrolmentId,Completed,IsLocked}:{c:CustomChapter,EnrolmentId:string,CourseId:string,Completed:boolean,IsLocked:boolean}) => {
     const router = useRouter();

  const handleClick = () => {
    const params = new URLSearchParams({
      IsLocked: IsLocked.toString(),
      Completed: Completed.toString()
    });

    router.push(`/CourseMenu/${CourseId}/${EnrolmentId}/Chapter/${c.id}?${params.toString()}`);
  };

   return (  <div   onClick={handleClick} className={`flex ${Completed?" text-green-400":"text-blue-400"}  items-center mt-4 ml-3 mb-2 space-x-2` }>
           {Completed&&<CircleCheckBig /> ||<CirclePlay />}
    <p > {c.name
        }</p>
        </div> );
}
 
export default Chapterfield;