'use client'
import { Button } from "@/components/ui/button";
import { Typography } from "@mui/material";
import axios from "axios";
import { Trash } from "lucide-react";
import { redirect } from "next/navigation";
import { useState } from "react";

const Header = ({completedfields,redirecturl,
    allfields,
    title,handelPublishBtnClick
    ,IsPublished,
    DeleteUrl
}:{completedfields:number,
    redirecturl:string,
    allfields:number,
    title:string
    ,handelPublishBtnClick:(ispublished:boolean)=>void,
    IsPublished:boolean,
DeleteUrl:string}) => {
    const [isPublished,setisPublished]=useState(IsPublished);
    return ( <div className="flex justify-between  items-center w-full mt-3 mb-7">
                <div>
                    <h1 className="text-2xl font-medium" style={{ marginTop: "4px" }}>{title}</h1>
                    <span style={{ fontSize: "0.2rem" }} >{`Completed all fields (${completedfields}/${allfields})`} </span>

                </div>
                <div className="flex mr-1">
                     <Button disabled={completedfields < allfields} onClick={()=>{setisPublished(!isPublished);handelPublishBtnClick(!isPublished)}} variant={"ghost"}>
                   { isPublished?"Publish":IsPublished?"Publish":"Unpublish"}

                </Button>
                <Button className="h-7 w-8 mt-1 mr-8" onClick={()=>{axios.delete(DeleteUrl).then(()=>{redirect(redirecturl)});}} >
                    <Trash />
                </Button>
                </div>
               
            </div> );
}
 
export default Header;