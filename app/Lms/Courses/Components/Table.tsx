import { Pencil } from "lucide-react";
import { Course, CustomCourse } from "../page";
import { redirect } from "next/navigation";

const Table = ({data}:{data:CustomCourse[]}) => {
  console.log(data);
    return (
        <table className=" w-full mt-8 ">
      <thead  className="border-1 rounded-t-md pt-2 border-gray-100" >
         <tr>
        <th className="text-start text-slate-300 pl-3 font-normal p-2 mb-4"   >Title ↑↓</th>
        <th className="text-start text-slate-300 pl-1 font-normal"   >Price ↑↓</th>
        <th className="text-start text-slate-300 pl-3 font-normal"   >Status ↑↓</th>
        <th></th>
      </tr>
      </thead>
     <tbody>
      {data.map(item=>{
        
    return (
    <tr key={item.id} className="border-1 ml-2 p-6 border-gray-100 hover:bg-slate-100 ">
      <td className="p-3">
{item.title}
      </td>
      <td>
$ {item.price}.00
      </td>
      <td className="" >
{<div className={`h-6 w-25 p-0.5 pl-2 pr-1.5 font-normal flex items-center justify-center rounded-full ${item.isPublished?'bg-blue-400':"bg-gray-500"} text-white`} >
  <p className="mb-4  h-3"> {item.isPublished?"publish":"unpublished"}</p></div>}
      </td>
      <td>
        <div className="mb-1 flex" onClick={()=>{redirect(`/Courses/CreateCourse/CourseDetails/${item.id}`)}}>...<Pencil size={15} ></Pencil></div>
      </td>
    </tr>);
   })}
     </tbody>
      
    </table>
      );
}
 
export default Table;