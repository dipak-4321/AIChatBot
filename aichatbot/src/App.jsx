import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const App = () => {
  const [userMsg, setUserMsg] = useState('')
  const submitFun = (e)=> {
    e.preventDefault()

  }
  return (
    <div className=' bg-slate-900 flex justify-center' >
      
      <div className='min-h-screen bg-white w-9/12 relative '>
      <img className='h-10/12 w-full ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmyoZo6PuF_cqEbiMkr3kSJNkRKWzPImnIVld-wuU8jA&s=10" alt="" />
      <div className='absolute top-0 w-full h-full'>
      <div className='text-center my-4 font-bold text-3xl'>
        🤖
        AI CHATBOT
      </div>
      <div>
        <div className='flex justify-start'>
          <div className='bg-green-400 w-fit px-4 py-2 rounded mx-2 my-1'>
            hello baby I love you?
          </div>
        </div>
               <div className='flex justify-end'>
          <div className='bg-purple-400 w-fit px-4 py-2 rounded mx-2 my-1'>
            Love you too baby
          </div>
        </div>
      </div>
      </div>
       
      <footer className='bg-fuchsia-500 w-full absolute bottom-0 px-4 py-8 rounded'>

        <form className='flex gap-2 items-center ' onSubmit={submitFun} action="">
        <input type="text" required placeholder='write your message'
         className='rounded outline-0 px-4 py-1 h-14 bg-white w-full '
         value={userMsg}
         onChange={(e)=>setUserMsg(e.target.value)}
        />
         <button 
         className='bg-blue-500 border-none hover:bg-green-500 active:scale-105 h-15 w-15 p-2 rounded-full flex items-center justify-center'>
          <ArrowRight size={56} color="#ffffff" strokeWidth={0.75} />
          </button>
          </form>
        
      </footer>
      </div>
    </div>
  )
}

export default App