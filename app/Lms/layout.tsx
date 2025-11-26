"use client"
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ClerkProvider, SignedIn, SignedOut, SignIn, UserButton } from "@clerk/nextjs";
import {route } from "./(components)/Sidebar"
import ListOutlinedIcon from '@mui/icons-material/ListOutlined';
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Sidebar from "./(components)/Sidebar";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Toaster } from "@/components/ui/toast";
import analitics from '../../public/analitics.svg';
import dashbord from '../../public/dashbord.svg';
import courses from '../../public/courses.svg';
import browse from '../../public/browse.svg';
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [page, setpage] = useState("Dashbord");
  const [routes, setroutes] = useState<route[]>([{ id: 1, icon: dashbord, body: "Dashbord", href: "/Dashbord" }, { id: 2, icon: browse, body: "Browse", href: "/Browse" }]);
  const [StudentActive, setStudentActive] = useState<boolean>(true);
  const router= useRouter();
  function handelbuttonclick(){
    if(StudentActive){
      router.push("/Courses/CreateCourse");
     
      setStudentActive(false);
      setpage("Courses")
setroutes([{ id: 1, icon: courses, body: "Courses", href: "/Courses/CreateCourse" }, { id: 2, icon: analitics, body: "Analitics", href: "/Analitics" }])
    }else{ 
       router.push("/Dashbord");
      setpage("Dashbord")
      setStudentActive(true)
setroutes([{ id: 1, icon: dashbord, body: "Dashbord", href: "/Dashbord" }, { id: 2, icon: browse, body: "Browse", href: "/Browse" }])

    }
  }
  return (
    
   
   



      <div className={` flex antialiased h-full `} >



        <div  className="w-2/12 h-full mb-0 hidden sm:flex">
          <Sidebar page={page} routes={routes} setpage={setpage}></Sidebar>
        </div>
        <div className={`w-full h-full `}>
          <div className='h-7 border-b-2   flex items-center justify-between md:h-11 w-full'>


            <div className={`bg-amber-600  w-0 `}>
              <div className=" sm:hidden">

                <Sheet  >
                  <SheetTrigger asChild>
                    <button><ListOutlinedIcon /></button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-2/6 ">

                    <Sidebar page={page} routes={routes} setpage={setpage}></Sidebar>



                    <SheetTitle className="hidden"> </SheetTitle>

                  </SheetContent>
                </Sheet>
              </div>
            </div>
            <div className="" >

              <button className=" border-2 rounded-xl pl-4 pb-0.5 pr-3 h-6  border-t-blue-200 border-white  border-b-blue-200   text-cyan-950 " style={{ backgroundColor: "white", fontSize: "2px" }} onClick={() => { handelbuttonclick() }}>{StudentActive ? "student" : "teacher"} mode</button>
            </div>
          </div>


           
        
          <div className="w-full h-11/12 overflow-x-hidden   overflow-y-scroll" >
          <div className="flex justify-center  w-10/12 ml-9">
<Toaster />
          </div  >
          
            {children}
          </div>

           
        </div>


      </div>



  );
}
