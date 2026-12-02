import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const API_KEY = 'myapikey'
const MODEL = "gemini-3.5-flash-lite"; // or check available models in AI Studio
const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

import axios from 'axios';

const App = () => {
  const [userMsg, setUserMsg] = useState('')
  const [chat, setChat] = useState([])
  

  
  const submitFun = async (e)=> {
    try {
     e.preventDefault()
      setChat((prev)=>[
        ...prev,
        {
        sender : "me",
        message : userMsg,
        createdAt :new Date()
        }


      ])
     
     
      const payload = {
      contents: [
         {
          parts: [
          {
          text: `Answer this in short ${userMsg.trim()}`
        }
      ]
    }
  ]
}
    
    const options = {
      headers: {
        "X-goog-api-key": API_KEY
      }
    }
    const {data} = await axios.post(url,payload,options)
    
    console.log(data.candidates[0].content.parts[0].text)
         
      setChat((prev)=>[
        ...prev,
        {
        sender : "ai",
        message : data.candidates[0].content.parts[0].text,
        createdAt :new Date()
        }


      ])
     

    setUserMsg('')
  }
    catch {


    }

  }
  return (
    <div className=' bg-slate-900 flex justify-center min-h-screen ' >
      
      <div className='min-h-screen  w-9/12 relative '>
        <img className='h-10/12 w-full pb-4 ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmyoZo6PuF_cqEbiMkr3kSJNkRKWzPImnIVld-wuU8jA&s=10" alt="" />
        <div className='absolute top-0 w-full h-full'>
          <div className='text-center my-4 font-bold text-3xl'>
           🤖
           AI CHATBOT
          </div>
          <div>
            {chat.map((item,idx)=>(
                <div key={idx}>
                  {item.sender ===  "me" &&
                    <div className='flex justify-start'>
                      <div className='bg-green-400 w-fit px-4 py-2 rounded mx-2 my-1'>
                        {item.message}
                  

                      </div>
                    </div>
                  }
                  { item.sender === "ai" &&
                    <div className='flex justify-end'>
                      <div className='bg-purple-400 w-fit px-4 py-2 rounded mx-2 my-1'>
                       {item.message}
                      </div>
                    </div>
                  }       

                  </div>
            ))}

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