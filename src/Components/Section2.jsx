import { ArrowRight } from "lucide-react";
import React from "react";

const Section2 = () => {
  return (
    <div className="bg-[#262520] min-h-screen w-full px-16 py-20">
      
      <div className="grid grid-cols-2 grid-rows-2 gap-12">

       
        <div className="rounded-3xl overflow-hidden h-[40vh]">
          <img
            src="https://thumbs.dreamstime.com/b/composite-image-disposable-coffee-cup-parcel-bag-against-defocused-sunlight-emitting-window-96274978.jpg"
            className="w-full h-full object-cover"
            alt="Coffee packaging"
          />
        </div>

        
        <div className="flex flex-col justify-center text-orange-200 space-y-4">
          <h1 className="text-4xl font-semibold">
            Handmade Just For You
          </h1>
          <p className="text-base max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Cumque fugit voluptas suscipit quisquam recusandae voluptates!
          </p>
          <button className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-orange-200 hover:text-black transition w-fit">
            View our menu <ArrowRight size={18} />
          </button>
        </div>

        <div className="flex flex-col justify-center text-orange-200 space-y-4">
          <h1 className="text-4xl font-semibold">
            Made In Brussels
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Ipsa, quasi! Asperiores et incidunt delectus itaque quos aperiam.
          </p>
          <button className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-orange-200 hover:text-black transition w-fit">
            Learn more <ArrowRight size={18} />
          </button>
        </div>

       
        <div className="rounded-3xl overflow-hidden h-[40vh]">
          <img
            src="https://housing.com/news/wp-content/uploads/2022/11/cafe-design-compressed-1.jpg"
            className="w-full h-full object-cover"
            alt="Cafe interior"
          />
        </div>

      </div>
    </div>
  );
};

export default Section2;