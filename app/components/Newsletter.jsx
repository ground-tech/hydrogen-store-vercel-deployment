

import { IoArrowForwardOutline } from "react-icons/io5"
function Newsletter() {
   
    const submitHandler = (e) =>{
       e.preventDefault();
    }
  return (
     <form onSubmit={submitHandler} action="" className="text-white w-full">
        <div className="flex flex-col gap-3">
          <div className="flex flex-row gap-2">
            <input 
        type="email" name="" id="input" placeholder="Enter your email address"
        className="bg-jet text-white border transition border-transparent appearance-none
        p-3 px-6 focus:ring-transparent focus:border-spanish-gray placeholder:text-spanish-gray
        text-lg rounded-full w-full"
         />
        <button type="submit"
        className="flex justify-center gap-2 items-center rounded-3xl uppercase text-sm text-center font-ppbold hover:roll-activate focus:roll-activate disabled:text-current/50 group whitespace-nowrap bg-white text-black w-auto py-3 px-6 xs:py-4 xs:px-8"
        >
        <span className="block roll">Subscribe</span>
        <IoArrowForwardOutline />
        </button>
          </div>
          <p className="text-sm text-gray-web">By subscribing you agree to the Manors Privacy Policy and Terms of Serivce apply.</p>
        </div>
       </form>
        
  )
}

export default Newsletter