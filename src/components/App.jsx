import React,{useState} from "react";
import {noteAddToList,handleDelete,handleUpdateafterEdit,handleTogglePresent} from './handles.jsx';
const App=()=>{
   const [noteTitle,setnoteTitle]=useState('')
   const [noteList,setnoteList]=useState([])
   const [editMood,seteditMood]=useState(false)
   const [editAvleMood,seteditAvleMood]=useState(null)
   
     const handlerChange=(e)=>{
      setnoteTitle(e.target.value)
   }
    const handleSubmit=(e)=>{
    e.preventDefault()
    if(noteTitle.trim()===''){
        return alert("Give proper input value!!")
    }


    editMood? handleUpdateafterEdit(noteList, setnoteList, editAvleMood, noteTitle, seteditMood, seteditAvleMood)
    :noteAddToList(noteList, noteTitle, setnoteList)
     
     setnoteTitle('')
   }

     const handleEdit=(list)=>{
    seteditMood(true)
    seteditAvleMood(list)
    setnoteTitle(list.title)

   }
    return(
        <div className="Container">
          <form onSubmit={handleSubmit}>
            <h2>Add Your Task Here.</h2> <br />
            <div className="Input-box">
            <input type="text" 
              placeholder="Enter Your Task Here!!"
              value={noteTitle}
              onChange={handlerChange}

            />
            <button type="submit">{editMood? "Update Note":"Add Note"}</button>
          </div>

          <div className="Note-list">
            {noteList.map(list=>(
                <li key={list.id}>
                    <span>{list.title}</span>
                    <small>{list.date}</small>
                    {/* <small>{list.time}</small> sudhu time dekhaite chaile */}
                    <button type="button" onClick={()=>handleEdit(list)}>Edit</button>
                    <button type="button" onClick={()=>handleDelete(noteList, setnoteList,list.id)}>Delet</button>
                    <input type="checkbox"
                    checked={list.present}
                    onChange={()=>handleTogglePresent(noteList, setnoteList,list.id)}
                    
                    />
                </li>
            ))}
          </div>
          </form>
        </div>
    )
}
export default App