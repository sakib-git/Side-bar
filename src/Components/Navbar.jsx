import React, { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);
   const [active, setActive] = useState("Home");
  return (
    <div>
      <div className="bg-white shadow p-3">
        <div className="flex justify-between items-center max-w-[1400px] mx-auto ">
          <h1 className="text-2xl font-bold">logo</h1>
          <div className="flex items-center gap-4 font-semibold max-md:hidden">
            <a onClick={() => setActive('Home')} className={` p-2 rounded-md ${active === 'Home' ? 'bg-[#4574f5] text-white ' : ''}`} href="#">Home</a> 

            <a onClick={() => setActive('products')} className={`p-2 rounded-md ${active === 'products' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Products</a>

             <a onClick={() => setActive('service')} className={`p-2 rounded-md ${active === 'service' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Service</a> 

             <a onClick={() => setActive('contact')} className={`p-2 rounded-md ${active === 'contact' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Contact</a>
              <a onClick={() => setActive('about')} className={`p-2 rounded-md ${active === 'about' ? 'bg-[#4574f5] text-white' : ''}`} href="#">About</a>
          </div>

          <h2 className="text-2xl font-medium max-md:hidden">Login</h2>
          <button onClick={() => setOpen(true)} className="md:hidden text-2xl">☰</button>
        </div>
      </div>
 {
  open && <div onClick={() =>setOpen(false)} className='fixed inset-0 bg-black/40 md:hidden'>

  </div>
 }
      <div className={` fixed top-0 left-0 h-full w-64 bg-white shadow-lg p-5 md:hidden ${open ? "translate-x-0" : "-translate-x-full"} `}>
       <div className='flex justify-between items-center'>
         <h1 className='text-2xl font-bold'>Menu</h1>
         <button className='text-2xl' onClick={() => setOpen(false)}>X</button>
       </div>
         <div className="flex flex-col gap-4 text-lg font-medium mt-6 ">
              <a onClick={() => setActive('Home')} className={` p-2 rounded-md ${active === 'Home' ? 'bg-[#4574f5] text-white ' : ''}`} href="#">Home</a> 

            <a onClick={() => setActive('products')} className={`p-2 rounded-md ${active === 'products' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Products</a>

             <a onClick={() => setActive('service')} className={`p-2 rounded-md ${active === 'service' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Service</a> 

             <a onClick={() => setActive('contact')} className={`p-2 rounded-md ${active === 'contact' ? 'bg-[#4574f5] text-white' : ''}`} href="#">Contact</a>
              <a onClick={() => setActive('about')} className={`p-2 rounded-md ${active === 'about' ? 'bg-[#4574f5] text-white' : ''}`} href="#">About</a>
               <hr className="my-3" />

          <a href="#" className="text-blue-600">Login</a>
          </div>
      </div>
    </div>
  );
};

export default Navbar;
