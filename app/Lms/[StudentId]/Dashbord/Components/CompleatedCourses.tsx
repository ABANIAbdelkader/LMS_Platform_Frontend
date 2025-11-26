import { CircleCheckBig } from "lucide-react";

const Compleated = ({Coursesnumber}:{Coursesnumber:number}) => {
    return ( 
       <div className="flex rounded-sm items-center w-full justify-start w border-1 border-slate-100 w mb-5">
            <div className="p-1 bg-green-100 ml-3 rounded-full mr-3">
                <CircleCheckBig className="text-green-600" />
            </div>
           <div>
            <p className="text-lg font-semibold">Completed</p>
            <p className="text-gray-500">{Coursesnumber} Courses</p>
           </div>
        </div>
     );
}
 
export default Compleated;