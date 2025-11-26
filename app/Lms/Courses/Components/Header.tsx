import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";

const Header = () => {
    return (  <div className="w-full flex  justify-between mb-3">
     <input placeholder="Filter Courses.." className="w-2/5 md:p-2 rounded-sm border-1"></input>
      <Button variant={"link"} onClick={()=>{redirect("/Courses/CreateCourse")}} color="blue" className="bg-blue-500 h-6  rounded-full text-white ">+ New course</Button>
    </div> );
}
 
export default Header;