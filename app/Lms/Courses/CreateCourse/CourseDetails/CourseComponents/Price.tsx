"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@mui/material";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { funcNumber } from "../[CourseId]/page";

const Price = ({price,func}:{price:number|undefined,func:funcNumber}) => {
    const [isEditing, setEditing]=useState(false);
    const [_price, setprice]=useState(price);
     
    return ( <div className="w-full ml-1 md:w-11/12 font-medium bg-slate-200 p-2 mb-1 mt-6 rounded-sm">
<div className="flex justify-between items-center">
<p>Price</p>
<Button variant={"ghost"} onClick={()=>{setEditing(!isEditing)}} className=" h-2 ">{isEditing?"Cansel":<div className="flex">
       <Pencil className="h-3 mt-0.5 mr-1 w-4"></Pencil>
Edit price
    </div>}</Button>
</div>
{!isEditing&&(
     <p className="text-sm font-light">{price} $</p>
)||(
    <form className="flex flex-col" onSubmit={(e)=>{
setEditing(false);
    func(_price||0);
e.preventDefault();
    }}>
<Input value={_price} onChange={(e)=>{setprice(Number(e.target.value))}} type="number" placeholder="e.g:building web app"></Input>
<div>
    

<Button variant="default"  className="w-1/6  h-7 mt-1 p-0 ml-1">save</Button>
</div>
    </form>
    

)

}
</div>  );
}
 
export default Price;