import { Typography } from "@mui/material";
import Image, { StaticImageData } from "next/image";

const Section  = ({Body,iconPath}:{Body:string,iconPath:string|StaticImageData}) => {
    return ( 
          <div className="flex w-full ml-1 mb-2">
            <div className ="bg-sky-100 p-1.5 mr-1 rounded-full">
 <Image  src={iconPath} alt="section" width={20} height={20} />
                   
            </div>
                        <h2 className="text-xl" style={{ marginTop: "4px" }}> {Body} </h2>

                    </div>
     );
}
 
export default Section ;