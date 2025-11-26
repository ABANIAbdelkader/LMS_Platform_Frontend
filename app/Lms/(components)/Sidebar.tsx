import { Icon, dividerClasses } from "@mui/material";
import dashbord from '../../public/dashbord.svg'
import courses from '../../public/courses.svg'
import browse from '../../public/browse.svg'
import analitics from '../../public/analitics.svg'
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from 'lucide-react';
import Image from "next/image";
export interface route {
  id:number
  icon:string,
  body:string,
  href:string
}
export default function Sidebar({page,setpage,routes}:{page:string,setpage:Dispatch<SetStateAction<string>>,routes:route[]}){
    return(<div className={` flex sm:flex   bg-white/30 border-slate-200 flex-col backdrop-opacity-0 w-full border-r-2 h-full`} style={{opacity:"1"}} >
            <img src="\logoipsum-347.png" className=' w-9/12 bg-white backdrop-blur-xl mt-2 ml-3' style={{opacity:"1"}}/>
            <div className="mt-8">

{routes.map((route)=>{
  return (<Link key={route.id} href={route.href}>
     <Button onClick={() => { setpage(route.body) }} style={{ backgroundColor:  "#12baf755",borderRight:page==route.body?"4px solid blue":"", width: "100%", marginTop: "10PX", borderRadius: "0" }}>
           <Image src={route.icon} alt={route.body} />   { route.body}
              </Button>

              </Link>);
})}
              
              
             
             

            </div>
          </div>
         );
}