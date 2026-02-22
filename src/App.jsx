import React, { useState } from 'react'



const App = () => {


  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]

    if(title && details != '' ) {
      copyTask.push({title,details})

      setTask(copyTask)
    }

    

    setTitle('')
    setDetails('')
    
  }

  // Delete Notes 

  const deleteNotes = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  

  return (
    <div className='bg-black w-full min-h-screen flex flex-col lg:flex-row'>
      <form
      onSubmit={(e) => {
        submitHandler(e)
      }} 
      className='w-full lg:w-1/2 h-full p-6 lg:p-10 flex flex-col justify-center items-center gap-6 text-white '>


        <h1 className='text-3xl font-bold my-10'>React Notes App</h1>
        <input
        onChange={(e) => {
          setTitle(e.target.value)
        }}
        className='w-full h-20 p-5 m-5 bg-gray-700 rounded-lg outline-none'
        type="text" placeholder='Enter Notes Heading' value={title} />



        <textarea
        onChange={(e) => {
          setDetails(e.target.value)
        }}
        className='w-full h-32 p-5 m-5 bg-gray-700 rounded-lg outline-none' 
        placeholder='Enter Notes Details' value={details}></textarea>



        <button
        className='bg-blue-700 rounded-xl w-[50%] p-5 m-5 active:scale-95 font-bold cursor-pointer whitespace-nowrap'
        >Add Notes</button>


      </form>

      <div className='w-full lg:w-1/2 p-6 lg:p-10 border-t-2 lg:border-l-2 border-white '
      >
        <h1 className='text-2xl text-white font-bold mb-5'>Recents Notes</h1>
        <div className='flex flex-wrap h-full overflow-auto gap-8'>
          {task.map(function(elem, idx){

            return <div key={idx} className='flex flex-col justify-between h-60 w-full sm:w-[45%] lg:w-[30%] rounded-xl p-5 bg-white text-black'>

              <div>
                <h2 className='leading-tight text-lg font-bold'>{elem.title}</h2>
                <p className='mt-2 leading-tight text-sm font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <button 
              onClick={() => {
                deleteNotes(idx)
              }}
              className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-1 rounded text-md font-bold'>Delete</button>
            </div>

          })}
        </div>
        
      </div>
    </div>
  )
}

export default App;