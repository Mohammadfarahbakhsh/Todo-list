import React, { useContext, useState } from 'react';
import { listContext } from './context';
import TaskItems from './TaskItems';

const TopForm = ()=>{
    const [Form,setForm]=useState("")
    const {List,setList}=useContext(listContext)
    const FormHandel=(event)=>{
        setForm(event.target.value)
    }
    const submit=(event)=>{
        event.preventDefault()
            if(!Form.trim()){
                return(
                    alert("چیزی وارد کن!!!")
                )
                            }
                    setList([...List,{id:Math.random(),title:Form,done:false}])
                    setForm("")    
        }
    return(
        <>
            <h4 className="text-center text-info text_shdow">Todo-list</h4>
            <form onSubmit={submit} value={Form} >
                <div className="form-group d-flex">
                    <input type="text" className="form-control" onChange={FormHandel} value={Form} />
                    <button type="submit" className="btn btn-success me-1">ثبت</button>
                    
                </div>
            </form>
        </>
    )
}

export default TopForm;