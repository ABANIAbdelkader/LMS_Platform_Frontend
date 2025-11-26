"use client"

import { useEffect, useState } from "react"
import axios from 'axios';
import { error } from "console";
import Table from "./Components/Table";
import { Button } from "@/components/ui/button";
import Header from "./Components/Header";
 export interface Course{
  id:number,

  userId:number,
  title:string,
  description:string,
  imageUrl:string,
  catigory:string,
  resourcesUrl:string,
  price :number,
  completedfileds:number,
  isPublished:boolean,
  chpatersNumber:number

}
export interface CustomCourse{
id:number,
title:string,
price :number,
 isPublished:boolean
}
export default function Courses() {
  const [data, setdata]=useState<CustomCourse[]>([]);
useEffect(()=>{

// eslint-disable-next-line @typescript-eslint/no-unused-expressions
axios.get("https://localhost:7069/api/Course/GetAll").then (res=>{setdata(res.data)}).catch(error=>console.log(error))
},[])
  return (<div className="m-4">
   <Header></Header>
    <Table data={data}></Table>
   
  </div>)}