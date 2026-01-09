import React from "react";
import Copy from './components/Copy';
const page = () => {
  return (
    <main className="relative isolate ">
      {/* NAV */}
      <header className="fixed mix-blend-difference top-0 left-0 w-full z-50">
        <div className="flex items-center justify-between p-4">
          <h1 className="mix-blend-difference font-bold uppercase text-white">
            Wandile
          </h1>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="48"
            viewBox="0 -960 960 960"
            width="48"
            className="mix-blend-difference fill-white"
          >
            <path d="M464.62-160v-304.62H160v-30.76h304.62V-800h30.76v304.62H800v30.76H495.38V-160h-30.76Z" />
          </svg>
        </div>
      </header>

      {/* HERO */}
      <section className="min-h-screen bg-black text-white pt-24">
        <div className="px-4">
          <h1 className="font-bold text-[100px] flex flex-wrap leading-none lg:text-[190px]">
            FACE TO
            <span className="w-full text-right">FACE</span>
          </h1>
        </div>

        <div className="text-[1.8vw] leading-none tracking-tight font-bold px-4">
          <p>Only.</p>
          <p>From Me To You.</p>
          <p>Always Responsive</p>
        </div>

        <div className="text-[1.8vw] mt-6 leading-none tracking-tight font-bold px-4">
         <Copy> <p>
            Navigating your digital transformation <br />
            through bespoke creative solutions, <br />
            providing a personal touch.
          </p></Copy>
        </div>

        <div className="text-[1.8vw] mt-6 leading-none tracking-tight font-bold px-4">
          <p>Helping with:</p>
          <div className="mt-6">
            <p className="font-medium">
              Development, System Design, and <br />
              Database Design
            </p>
          </div>
        </div>
      </section>

      {/* WHITE SECTION */}
      <section className="min-h-screen bg-white text-black relative w-full h-full flex justify-center items-center overflow-hidden">
        <Copy>
          <h1 className='text-[3rem] tracking-tight leading-none w-full text-[#f30100] lg:text-[6rem] lg:w-[75%]'> Framed in shadows, every shot holds its own deliberate tension.</h1>
        </Copy>
      </section>
    </main>
  );
};

export default page;
