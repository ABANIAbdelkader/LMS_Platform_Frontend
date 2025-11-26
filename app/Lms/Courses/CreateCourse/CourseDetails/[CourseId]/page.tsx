'use client'
import Title from "../CourseComponents/Title";
import Description from "../CourseComponents/Description";

import Catigory from "../CourseComponents/Catigory";
import Price from "../CourseComponents/Price";
import Atashments from "../CourseComponents/Atashment";
import Chapters from "../CourseComponents/Chapters";
import Section from "../CourseComponents/Section";
import Header from "../CourseComponents/Header";
import bluedashbord from "../../../../../public/blueDashbord.svg";
import file from "../../../../../public/file.svg";
import checklist from "../../../../../public/checklist.svg";
import dolor from "../../../../../public/dolor.svg";
import React, { useEffect, useState } from "react";
import  { Course } from "../../../page";
import axios from "axios";
import ImageComponent from "../CourseComponents/ImageComponent";
 type CourseDto={
    
  id:number,

  userId:number,
  title?:string,
  description?:string,
  image?    :File,
  catigory?:string,
  resourcesUrl?:string,
  price?:number,
  isPublished:boolean

}
export type funcString=(prop:string)=>void
export type funcNumber=(prop:number)=>void
const CourseDetails =  ({params}:{ params: Promise<{ CourseId: string }> }) => {
    
const [course,setcourse]=useState<Course>()
const [courseDto, setcourseDto ]=useState<CourseDto>();
const _params=React.use(params);
const courseId= _params.CourseId;
useEffect(()=>{
axios.get(`https://localhost:7069/api/Course/${courseId}`).then((responce)=>{
    setcourse(responce.data);
   }).catch((res)=> { //alert("not found")
});
},[]);
//Save the cahnges in the backend function
 async function  SaveChanges(course:Course,file:File|null=null){
    const localCourseData = {
        id: course?.id || undefined,
        userId: course?.userId || 0,
         title: course?.title || "",
        description: course?.description || "",
        image: file, 
        catigory: course?.catigory || "",
        resourcesUrl: course?.resourcesUrl || "",
        price: course?.price || 0,
         isPublished: course?.isPublished || false
    };
    
    const formData = new FormData();
  
    for (const key in localCourseData) {
        const value = localCourseData[key as keyof CourseDto];

  // 1. Special handling for the 'image' (File) property
  if (key === 'image' && value instanceof File) {
    formData.append('Image', value); // Appends the file data
    
  } else if (value !== undefined && value !== null) {
    // 2. THIS IS WHERE THE OTHER FIELDS ARE APPENDED
    // If it's NOT the 'image' field, it falls here:
    formData.append(key, String(value)); 
  }
}

  await  axios.put( `https://localhost:7069/api/Course/${courseId}`,formData,{
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }).then((responce)=>{
}

); 
 await axios.get(`https://localhost:7069/api/Course/${courseId}`).then((responce)=>{
    setcourse(responce.data);
  }).catch((res)=> {// alert("not found")
});
}
//Atributes Functions Section

//Title
function handeltitleinput(title:string){
    if(course){
        const updatedCourse = {...course, title: title}; 
        setcourse(updatedCourse); 
        SaveChanges(updatedCourse);
    }
   

}
//Description
function handeldescriptioninput(description:string){
    if(course){
        const updatedCourse = {...course, description: description};
        setcourse(updatedCourse); 
        SaveChanges(updatedCourse);
    }
}
//Price
function handelpriceinput(price:number){
    if(course){
        const updatedCourse = {...course, price: price};
        setcourse(updatedCourse); 
        SaveChanges(updatedCourse);
    }
    }

//Catigory
function handelCatigoryinput(Catigory:string){
    if(course){
        const updatedCourse = {...course, catigory: Catigory};
        setcourse(updatedCourse); SaveChanges(updatedCourse);
    }
    }

//file
function handelImageInput(file:File){
    if(file&&course){
        
        if(courseDto){
            const updatedCourse = {...courseDto, file: file};
       
         setcourseDto(updatedCourse);
        
        }
        
         SaveChanges(course,file);
    }
}
//Publishing the course
function handelPublishBtnClick(_IsPublish:boolean){
    if(course){
        const updatedCourse = {...course, IsPublish: _IsPublish};
        setcourse(updatedCourse);
         SaveChanges(updatedCourse);
    }
    }



if(!course){
    return <div>loading ...</div>
}
    return (

        <div className="w-full pl-1 h-full ml-4 ">
            <Header completedfields={course.completedfileds} title={"Course Setup"} allfields={6} IsPublished={course.isPublished} handelPublishBtnClick={handelPublishBtnClick}  redirecturl={`/Courses`} DeleteUrl={`https://localhost:7069/api/Course/${course.id}`}></Header>

            <div className=" sm:flex">
                <div className="sm:w-1/2  w-full ">
                    <Section Body="Customize your course" iconPath={bluedashbord}></Section>
                    <Title title={course.title} func={handeltitleinput} />
                    <Description description={course.description} func={handeldescriptioninput} />
                    <ImageComponent url={course.imageUrl} func={handelImageInput}></ImageComponent>
                    <Catigory catigory={course.catigory} func={handelCatigoryinput}></Catigory>

                </div>

                <div className="sm:w-1/2 w-full ml-6">

                    <Section Body="Course Chapters" iconPath={checklist}></Section>
                    <Chapters courseId={courseId}></Chapters>



                    <Section Body="Sell your course" iconPath={dolor}></Section>
                    <Price price={course?.price} func={handelpriceinput}></Price>


                    <Section Body="Resources & Attashments" iconPath={file}></Section>
                    <Atashments></Atashments>
                </div>
            </div>
            <div className="h-4"></div>

        </div>



    );
}

export default CourseDetails;