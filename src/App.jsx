
import { useState } from 'react'
import './App.css'

function App() {
  const [selected, setSelected] = useState(null);
  const [submited,setSubmited] = useState(false);
  const numbers = [1, 2, 3, 4, 5];
  const handleClick=()=>{
    if(selected){
      console.log(selected)
      setSubmited(true)
    }
    else console.log("nananaan")
  }
  return (
    <div className="bg-radial-[at_50%_0%] from-neutral-3 to-neutral-4   p-10 rounded-2xl w-130 mobile:max-w-[375px] desktop:max-w-[1440px] mx-auto flex-col space-y-5 ">
      {!submited && (<><div > <img className="bg-neutral-3 rounded-4xl p-5 " src="../images/icon-star.svg"></img></div>
      <h1 className="text-neutral-1 text-4xl">How did we do?</h1>
      <p className="text-neutral-2 text-xl">Please let us know how we did with your suport request. All feedback is appreciated to help us improve our offering!</p>
      <div className="flex justify-between">
        {numbers.map((num) => (
          <div
            key={num}
            onClick={() => setSelected(num)}
            className={`
              rounded-4xl h-15 w-15 grid place-items-center 
              font-bold text-2xl cursor-pointer
              transition-colors
              ${selected === num 
                  ? "bg-primary-1 text-white"   
                  : "bg-neutral-3 text-neutral-2 hover:bg-neutral-1"}
            `}
          >
            {num}
          </div>
        ))}
      </div>
      <div className="bg-primary-1 rounded-4xl grid place-items-center  p-2 text-neutral-4 hover:bg-white cursor-pointer" onClick={()=>handleClick()}>SUBMIT</div>
</>)}
  {submited && (<div className='grid place-items-center space-y-10 '>
    <img src='../images/illustration-thank-you.svg'/> 
    <div className='text-primary-1 rounded-2xl bg-neutral-3 p-1 pl-5 pr-5  '>You selected {selected} out of 5</div>
    <div className='text-neutral-1 text-4xl font-bold'>Thank you!</div>
    <div className='text-neutral-2 text-lg p-1 text-center'>We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!</div>
    
  </div>)}
  </div>

  )
}

export default App
