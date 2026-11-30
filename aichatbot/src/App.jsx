import { ArrowRight } from 'lucide-react';

const App = () => {
  return (
    <div className=' bg-slate-900 flex justify-center' >
      <div className='min-h-screen bg-white w-9/12 relative '>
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
       
      <footer className='bg-fuchsia-500 w-full absolute bottom-0 px-4 py-8 rounded'>
        <div className='flex gap-2 ' >
        <input type="text" required placeholder='write your message'
         className='rounded  px-4 py-2 bg-white w-full '/>
         <button className='bg-green-400 hover:bg-green-500 active:scale-105 h-18 w-18 p-2 rounded-full flex items-center justify-center'><ArrowRight size={56} color="#ffffff" strokeWidth={0.75} /></button>
        </div>
      </footer>
      </div>
    </div>
  )
}

export default App