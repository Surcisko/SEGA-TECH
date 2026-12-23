import { IoStar } from "react-icons/io5";
import { LuCircleCheck, LuShoppingCart } from "react-icons/lu";

export const PreviewProduct = () => {
  return (
    <div className="pb-10 ">
      {/* Desxtop View */}
      <div className="hidden md:block">
        <div className="pt-15 pb-15">
          <h2 className="text-center whitespace-nowrap text-[25px]">
            FEATURED PRODUCT
          </h2>

          {/* underline line */}
          <div className="w-40 mx-auto border-b-2 border-gray-300 p-1"></div>
        </div>

        <div className=" flex w-full max-w-2xl flex-col items-center gap-y-20">
          <img
            src="/unv-cam.jpg"
            alt="UNV IP Camera"
            className="w-80 max-w-md h-80 border border-gray-300 p-3"
          />

          <button className="w-fit bg-gray-500 py-3 px-15 text-center text-white hover:bg-gray-400 hover:scale-105 transition-all duration-200 ease-in-out cursor-pointer">
            More Details
          </button>
        </div>
      </div>

      {/* Mobile View  */}
      <div className="md:hidden">
        <div
          className=" flex  items-center justify-items-start px-10
        pb-4 max-w-xl gap-15"
        >
          {/* underline line */}
          <div className="w-15  border-b-5 border-orange-400 "></div>
          <h2 className="text-center whitespace-nowrap text-2xl">
            Featured Product
          </h2>
        </div>

        <div className="px-10 ">
          <div className=" flex  gap-10 max-w-2xl  items-center gap-y-20 bg-white shadow-2xl px-8 py-2 rounded-2xl">
            <img
              src="/unv-cam.jpg"
              alt="UNV IP Camera"
              className="w-25 max-w-md h-25 "
            />
            <div className="gap-x-1">
              <h2 className="text-md font-semibold">UNV Dome CCTV Camera</h2>
              <div className="flex justify-start items-center gap-1 text-[0.6rem] text-orange-300">
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStar />
                <p className="text-black px-1">4.9 (128 reviews)</p>
              </div>
              <p className="font-bold text-md text-orange-400 pb-1">#85,000</p>

              <div className="flex items-center justify-start gap-2">
                <button className="w-fit bg-orange-400  py-1 px-11 text-[0.7rem]  text-white rounded-md hover:bg-gray-400 hover:scale-105 transition-all duration-200 ease-in-out cursor-pointer">
                  <div className="flex  gap-3">
                    <p>+</p>
                    <p>Add to Cart</p>
                  </div>
                </button>
                <LuShoppingCart />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden px-10 pt-10">
        <h2 className=" text-center font-bold">Why Choose Us</h2>
        <div className=" flex justify-between pt-3">
          <div className="gap-1">
            <div className="flex justify-center items-center gap-1 text-nowrap">
              <LuCircleCheck className="text-white text-xl bg-green-500 rounded-full" />
              <h4 className="text-[0.55rem] font-bold">
                24/7 Technical Support
              </h4>
            </div>
            <p className="text-[0.5rem] text-center">
              Always available for you
            </p>
          </div>

          <div>
            <div className="flex justify-center items-center gap-1 text-nowrap">
              <LuCircleCheck className="text-white text-xl bg-green-500 rounded-full" />
              <h4 className="text-[0.55rem] font-bold ">
                Trusted by 100+ Clients
              </h4>
            </div>
            <p className="text-[0.5rem] text-center">
              Proven results & reliability
            </p>
          </div>

          <div>
            <div className="flex justify-center items-center gap-1 text-nowrap">
              <LuCircleCheck className="text-white text-xl bg-green-500 rounded-full" />
              <h4 className="text-[0.55rem] font-bold">
                Certified Technicians
              </h4>
            </div>
            <p className="text-[0.5rem] text-center">
              Experienced & Professional team
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
