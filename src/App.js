
import './App.css';
import { useState } from 'react';

const App = () =>{
         

    const[title ,setTitle] = useState('')
    const[detail,setDetail] = useState('')

    const[task ,settask] =useState([])


    const submitHandler = (e) => {

      e.preventDefault()
      

      const copyTask =[...task]

      copyTask.push({title ,detail})

       settask(copyTask)

       setTitle('')
       setDetail('')

   }
  
      const deleteNote =(idx)=>{
        const copytask = [...task]

        copytask.splice(idx,1)

        settask(copytask)
      }
 
   

  return (
    
      
      <div  className='box'> 

      <form  onSubmit={submitHandler}
       className='from'
       >

           <h1  className='h1'> Add Notes </h1>

         
           <input   
           type='text' 
           placeholder='enter notes here '

           value={title}
           onChange={(e)=>{
               setTitle(e.target.value)
             }}
             className='input'/>

           <textarea  
           type ='text' 
           placeholder='white here...'
           value={detail}
           onChange={(e)=>{
             setDetail(e.target.value)
           }}
           className='textarea'
           />

           <button type='submit' className='addbutton'> Add   </button>

      </form>

       <div >
        <h1> Recent notes </h1>

         <div  className='task'>
            {task.map(function(elem,idx){

               return <div  key={idx}>
               <div className='note'>
                 
                 <h3>{elem.title}</h3>
                 <p>{ elem.detail}</p>
               </div>
               <button  onClick={ ()=>{
                 deleteNote(idx)
               }}
               className='delete'> Delete</button>
               </div>
               
              
            })}
         </div>
       </div>
    </div>
  );
}

export default App;




