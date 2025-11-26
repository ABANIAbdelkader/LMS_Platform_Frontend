'use client'
import { useEffect, useState } from "react";
import { Course } from "../../Courses/page"
import screenshot from '../../public/Screenshot (22).png'
import { BookOpen } from "lucide-react";
import { Progress } from "@/components/Progress";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
 export interface CoursewithScore{
  course:Course,
  score:number,
  enrollmentId:number
}
export type Category = {
  id: number;
  name: string;
  icon: string; // Using a string to represent the icon source (e.g., path, symbol, or emoji)
  // You might want a 'slug' for routing if these link to pages
  // slug: string;
};

// The array of all categories based on the image provided
export const categories: Category[] = [
  {
    id: 1,
    name: "Accounting",
    icon: "⚠️", // Using an emoji as a placeholder for the icon
  },
  {
    id: 2,
    name: "Computer Science",
    icon: "💻", // Using an emoji as a placeholder for the icon
  },
  {
    id: 3,
    name: "Engineering",
    icon: "⚙️", // Using an emoji as a placeholder for the icon
  },
  {
    id: 4,
    name: "Filming",
    icon: "🎬", // Using an emoji as a placeholder for the icon
  },
  {
    id: 5,
    name: "Fitness",
    icon: "💪", // Using an emoji as a placeholder for the icon
  },
  {
    id: 6,
    name: "Music",
    icon: "🎶", // Using an emoji as a placeholder for the icon
  },
  {
    id: 7,
    name: "Photography",
    icon: "📸", // Using an emoji as a placeholder for the icon
  },
];
export default function Browse() {
const [courses,setcourses]=useState<CoursewithScore[]>([]);
useEffect(()=>{
  axios.get("https://localhost:7069/api/Course?StudentId=1").then((res)=>{
    setcourses(res.data);
  })
},[])
const router =useRouter();

  const handleClick = (enrollmentId:number,id:number,chaptersNumber:number) => {
    const params = new URLSearchParams({
      chaptersNumber: chaptersNumber.toString()
    });

    router.push(`/CourseMenu/${id}/${enrollmentId}/Chapter/15?${params.toString()}`);
  };
  return (<div className="mr-6">
  
      <div className="w-full h-full  ml-4  ">
        <div className="flex  justify-start mt-2 mb-3  items-center ">
         {categories.map((category) => (
          <div key={category.id} className="flex border-1 h-6 p-3 mr-2 rounded-full justify-center items-center">
            <div className="mb-1 mr-0.5">{category.icon}</div>
            <span className="">{category.name}</span>
          </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4  gap-3">
          {courses.map((coursewithscore) => (
            <div key={coursewithscore.course.id} className="border-1 border-gray-200 w-full rounded-lg p-2 ">
              <img src={"https://localhost:7069/"+coursewithscore.course.imageUrl} className="w-full sm:h-32 h-50  rounded" />
<Link href={``}>

<p className="text-lg  font-semibold " >{coursewithscore.course.title}</p>
            
</Link>
                <p className="text-gray-500 mb-2 ">{coursewithscore.course.catigory}</p>
             <div className="flex justify-start items-center">
              <div className="p-1 bg-blue-100 rounded-full mr-2"><BookOpen size={16} className="text-blue-600" /></div>
              <p className="text-gray-400"> {coursewithscore.course.chpatersNumber} Chapters</p>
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
    
    </div>
  </div>)
}
  