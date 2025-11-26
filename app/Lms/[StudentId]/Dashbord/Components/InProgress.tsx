import { Clock8 } from "lucide-react";

const InProgress = ({ coursesnumber }:{ coursesnumber:number    }) => {
    return (
        <div className="flex items-center rounded-sm justify-start w-full border-1 border-slate-100 mb-5">
            <div className="p-1 bg-blue-100 rounded-full ml-2 mr-3">
                 <Clock8 className="text-blue-600" />
            </div>
           <div>
            <p className="text-lg font-semibold">In Progress</p>
            <p className="text-gray-500">{coursesnumber} Courses</p>
           </div>
        </div>
        );
}
 
export default InProgress;