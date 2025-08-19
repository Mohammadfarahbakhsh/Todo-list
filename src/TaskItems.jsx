import React, { useContext } from 'react';
import { listContext } from './context';
const TaskItems = ()=>{
    

    const {List,setList} =useContext(listContext)


    const tik=(id)=>{
        const index=List.findIndex(c=>c.id===id)
        let newList=[...List]
        newList[index].done=!newList[index].done
        setList(newList)
    }
   

    const del=(id)=>{
        let dele=List.filter(c=>c.id!==id)
        setList(dele)
    }
    const edit=(id,text)=>{
        let newList=List.map(c=>c.id===id?{...c,title:text}:c)
        setList(newList)
    }
    if(List.length){
        
        return(
            <ul className="list-group m-0 p-0 mt-2">
                
            {
                List.map((c)=>{
                return(
                <li className={`list-group-item d-flex justify-content-between {/* ${c.done ? "list-group-item-success": "list-group-item-danger"} */}`}>
                {c.title}
                <span>
                    <button onClick={() => {const newText = prompt("متن جدید رو وارد کن:", c.title);if (newText) edit(c.id, newText);}}  className='border border-start-0 bg-info rounded-3 text-white bg_hover_shadow '>edit</button>
                    {c.done?(<i onClick={()=>tik(c.id)} className="me-3 pointer fas fa-check text-success transition_200 text_hover_shadow">
                    
                    </i>):(<i onClick={()=>tik(c.id)} className="me-3 pointer fas fa-times text-warning transition_200 text_hover_shadow"></i>)}
                    
                    <i onClick={()=>del(c.id)} className="me-3 pointer fas fa-trash text-danger transition_200 text_hover_shadow"></i>
                </span>
            </li>)
                })
            }
        </ul> 
        )
    }
    else{
        return (
          <h4 className='text-center text-danger mt-4'>هیچ کاری ثبت نشده است ...!</h4> 
    )
    }
    
}

export default TaskItems;