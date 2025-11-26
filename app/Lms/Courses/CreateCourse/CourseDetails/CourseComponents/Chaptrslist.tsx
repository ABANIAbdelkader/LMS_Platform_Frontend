"use client"

import { Button } from "@/components/ui/button";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import axios from "axios";
import {  GripVertical, Pencil } from "lucide-react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export interface CustomChapter{
    id: number;
    name: string;
   ordernumber: number;
   isFree:boolean;
   isPublished:boolean;
}
 const reorder = (list: CustomChapter[], startIndex: number, endIndex: number): CustomChapter[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  const finalResult = result.map((chapter, index) => {
        // Create a new object for each chapter to maintain immutability
        // Set the ordernumber based on the chapter's new position (index + 1)
        return {
            ...chapter,
            ordernumber: index + 1,
        };
    });
  return finalResult;
};
const ChaptersList = ({courseId}:{courseId:string}) => {
    const [chapters, setChapters] = useState<CustomChapter[]>([]);
const [count,setcount]=useState(3);
    useEffect(() => {
        axios.get(`https://localhost:7069/api/Chapter/GetCustumlist?CourseId=${courseId}`)
        .then(response => {
            setChapters(response.data);
            
        })
        .catch(error => {
            console.error('Error fetching chapters:', error);
        });
    }, []);

   useEffect(() => {
    if(count<=3&&count!=0){
        setcount(count-1);
        
        return ;
    }
 
 axios.put('https://localhost:7069/api/Chapter/UpdateRange', chapters)
  .then(response => {
    console.log('Chapters order updated successfully');
  })
  .catch(error => {
    console.error('Error updating chapters order:', error);
  });
   },[chapters]);
    function handleDragEnd(result: DropResult) {
 const { source, destination } = result;
 if (!destination) {
    return;
  }
   if (
    destination.droppableId === source.droppableId &&
    destination.index === source.index
  ) {
    return;
  }
  const reorderedChapters = reorder(
      chapters,
      source.index,
      destination.index
    );
    setChapters(reorderedChapters);
    }
    const publishedClassName=""
    return (  
        <DragDropContext onDragEnd={handleDragEnd} >
            <Droppable droppableId="chapters" >
                {(provided) => (
                    <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                      className="transition duration-1000 rounded"
                       >  
                       {chapters.map((chapter, index) => {
                        return (
                        <Draggable key={chapter.id} draggableId={String(chapter.id)} index={index}>
                            {(provided) => (
                                <div
                                    ref={provided.innerRef}
                                   
                                  {...provided.draggableProps}

                                 className={`mb-2 p-1 ${chapter.isPublished ? 'bg-blue-200  text-blue-800 ' : 'bg-gray-300  text-gray-800'}  border rounded  text-gray-600 flex items-center justify-between font-bold cursor-move`}
                                >
                                   <div className="flex items-center">
                                     <div {...provided.dragHandleProps} className={`${chapter.isPublished ? 'hover:bg-blue-200 ' : 'hover:bg-gray-400'} h-full p-1 rounded-sm transition duration-100`}  >
                                        <GripVertical size={14}  />
                                    </div>
                                 <p className="ml-3 font-normal">{chapter.name}</p >
                                   </div>
                                 <div className="flex items-center">
                                  {chapter.isFree&&( <Button className="w-10  h-4 mr-2">Free</Button>
                               )

                                  }
                                  {chapter.isPublished&&(
                                    <Button className="w-23 bg-blue-500  h-4">Published</Button>
                                  )||(
<Button className="w-16   h-4">Draft</Button>
                                  )

                                  }
                                  <Pencil className="h-3 mt-0.5 mr-2 w-4 text-gray-600" onClick={()=>{
                                    redirect(`/Courses/CreateCourse/CourseDetails/${courseId}/ChapterDetails/${chapter.id}`);
                                  }}></Pencil>

                                 </div>
                                       </div>
                            )}
                        </Draggable>
                       )
                       })}

                   <span className="font-normal text-gray-500 ml-2 mt-4">Drag and drop to reorder chapters</span>
                             
                    </div>
                )}
            </Droppable>
        </DragDropContext>
     );
}
 
export default ChaptersList;