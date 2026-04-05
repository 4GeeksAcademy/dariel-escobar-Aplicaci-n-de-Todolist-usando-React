    import { useState } from "react";

     export const Todolist =()=>{
  //Creamos estados para actualizar las tareas y la lista  
        const [homework, sethomework]= useState ("")
        const [list, setlist] = useState ([])
        //Esta funcion escucha el cambio dentro del input 
        const add=(e)=>{
            sethomework(e.target.value)
        }
        //Esta funcion escucha la tecla enter y agrega la tarea a la lista 
        const addtothelist=(e)=>{
         //Verifica si la tecla es ENTER
            if(e.key==="Enter"){
                //Esto valida que no se envie una tarea vacia 
                if(homework.trim() !=="")
                setlist([...list,homework])
            //Esto limpia el formulario 
                sethomework("")
            }
        }
        //el filtro es que lo que muestra todos los indices que existen excepto el que le estoy haciendo click 
        const deleteTask = (paramIndex) =>{
            let element = list.filter((iten, index)=>index!= paramIndex); setlist(element);
        }
        return (
            <>

                <h1> To do list</h1>
                <div className="input-group flex-nowrap">
                 <input type="text" className="form-control" placeholder="add homework" aria-label="Username" aria-describedby="addon-wrapping" value={homework} onChange={add} onKeyDown={addtothelist}/>
                </div>
                
                <ul>
                    {list.map((item, index)=>(
                      <li key ={index}> {item} <span onClick={() => deleteTask(index)}>X</span></li>
                    ))}
                    
                </ul>

                <span>{list.length} item left</span>
            </>
        )
    }