'use client'
import Section from "../../../CourseComponents/Section";
import Access from "../ChapterComponets/Access";
import Description from "../ChapterComponets/Description";
import Header from "../../../CourseComponents/Header";
import Video from "../ChapterComponets/Video"; 
import video from "@/public/video.svg"
import bluedashbord from "@/public/blueDashbord.svg";
import eye from "@/public/eye.svg"
import { ArrowLeft} from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import axios from "axios";
import ChapterName from "../ChapterComponets/Title";
import { redirect } from "next/navigation";
export interface Chapter{
    id: number;
    name: string;
    description: string;
    courseId: number;
    videoUrl: string;
    ordernumber:number;
    completedFields:number
    isFree:boolean;
    isPublished:boolean;
}
interface ChapterDto{
    
    name: string;
    description: string;
    courseId: number;
    videoFile: File|undefined;
    ordernumber:number;
    completedFields:number
    isFree:boolean;
    isPublished:boolean;
}
const ChapterDetails = ({params}:{params: Promise<{ChapterId:string}>}) => {
    
const [chapter,setchapter]=useState<Chapter>({id:0,name:"",description:"",courseId:0,videoUrl:"",isFree:false,isPublished:false,completedFields:1,ordernumber:0});
const [videofile,setvideofile]=useState<File>();
const _params=React.use(params);
const chapterId=_params.ChapterId;
useEffect(()=>{
axios.get(`https://localhost:7069/api/Chapter/${chapterId}`).then(async (response)=>{
    console.log(response.data);
   await setchapter(response.data);
})
},[]);
//SaveChanges and update the database
async function SaveChanges(updatedChapter:Chapter,videoFile:File|null){
const LocalChapterdto={
      name:updatedChapter.name,
    description:updatedChapter.description,
    courseId:updatedChapter.courseId,
    videoFile:videoFile,
    ordernumber:updatedChapter.ordernumber,
    completedFields:updatedChapter.completedFields,
    isFree:updatedChapter.isFree,
    isPublished:updatedChapter.isPublished,
}
 const formData = new FormData();
  
    for (const key in LocalChapterdto) {
        const value = LocalChapterdto[key as keyof ChapterDto];

  // 1. Special handling for the 'image' (File) property
  if (key === 'videoFile' && value instanceof File) {
    formData.append('VideoFile', value); // Appends the file data
    
  } else if (value !== undefined && value !== null) {
    // 2. THIS IS WHERE THE OTHER FIELDS ARE APPENDED
    // If it's NOT the 'image' field, it falls here:
    formData.append(key, String(value)); 
  }
}

await  axios.put(`https://localhost:7069/api/Chapter/${chapterId}`,formData,{
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }).then((responce)=>{
})
axios.get(`https://localhost:7069/api/Chapter/${chapterId}`).then(async (response)=>{
    console.log(response.data);
   await setchapter(response.data);
})
}
//Name Attribute
function handelNameInput(Name:string){
    if(Name){
        const updatedChapter={...chapter,name:Name}
setchapter(updatedChapter);
SaveChanges(updatedChapter,null);
    }
}
//Description Attribute

function handelDescriptionInput(Description:string){
    if(Description){
     const updatedChapter={...chapter,description:Description}
setchapter(updatedChapter);
SaveChanges(updatedChapter,null);
    }
}
//VideoUrl Attribute
function handelVideoFileInput(VideoFile:File|undefined){
    if(VideoFile){
        alert(VideoFile)
    SaveChanges(chapter,VideoFile);
    }
}
//Is Free Or Not Atribute
function handelIsFreeCheckInput(_IsFree:boolean){
   
     const updatedChapter={...chapter,isFree:_IsFree}
setchapter(updatedChapter);
SaveChanges(updatedChapter,null);
    
}
//Publish Chapter
function handelPublishBtnClick(_isPublished:boolean){
   
     const updatedChapter={...chapter,isPublished:_isPublished}
setchapter(updatedChapter);
SaveChanges(updatedChapter,null);
    
}

    return (  <div className="w-full pl-3 h-full ">
        <Button variant={"ghost"} className="flex  h-4 mt-2 hover:bg-white w-40  mb-3 text-sm text-gray-500 " onClick={()=>{redirect(`/Courses/CreateCourse/CourseDetails/${chapter.courseId}`)} }>
            <div><ArrowLeft size={11}  className="mt-1"/> </div> <span className="mr-2 ">Back to course setup</span>
        </Button>
        <Header completedfields={chapter.completedFields} title={"Chapter creation"} redirecturl={`/Courses/CreateCourse/CourseDetails/${chapter.courseId}`} DeleteUrl={`https://localhost:7069/api/Chapter/${chapter.id}`}  allfields={3} handelPublishBtnClick={handelPublishBtnClick} IsPublished={chapter.isPublished}></Header>
       <div className=" sm:flex mt-10 ">
                <div className="sm:w-1/2 w-full ">
               <Section Body="Curstomize your Chapter" iconPath={bluedashbord}></Section>
               <ChapterName Name={chapter.name} handelinputfunc={handelNameInput}></ChapterName>
               <Description _description={chapter.description} handelinputfunc={handelDescriptionInput}></Description>
                <Section Body="Access Settings" iconPath={eye}></Section>
              <Access IsFree={chapter.isFree} handelIsFreeCheckInput={handelIsFreeCheckInput}></Access>
            
        </div>
         <div className="sm:w-1/2 w-full ">
 <Section Body="Add a video" iconPath={video}></Section>

<Video url={chapter.videoUrl} handelinputfunc={handelVideoFileInput}></Video>
        </div>
        </div>
       

    </div> );
}
 
export default ChapterDetails;