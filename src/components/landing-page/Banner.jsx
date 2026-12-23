import { useState, useEffect } from "react";

const images = ["/banner1.jpg", "/banner2.jpg", "/banner3.jpg", "/banner4.jpg"];

const images_ = [
  { src: "/lan.png", name: "LAN Solutions" },
  { src: "/ip-cam.png", name: "IP Cameras" },
  { src: "/access-ctrl.png", name: "Access Control" },
  { src: "/home-auto.png", name: "Home Automation" },
  { src: "/vsat.png", name: "VSAT Solutions" },
  { src: "/wireless-net-solns.png", name: "Wireless Network Solutions" },
  { src: "/web-services.png", name: "Web Services" },
  { src: "/elect-doc-mngt-system.png", name: "Electronic Document Management" },
];

export const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // const nextSlide = () => {
  //   setCurrentIndex((prev) => (prev + 1) % images.length);
  // };

  // const prevSlide = () => {
  //   setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  // };

  const nextService = () => {
    setServiceIndex((prev) => (prev >= images_.length - 4 ? 0 : prev + 1));
  };

  const prevService = () => {
    setServiceIndex((prev) => (prev <= 0 ? images_.length - 4 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setServiceIndex((prev) => (prev >= images_.length - 4 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <div className="relative w-full mx-auto pt-17 md:pt-11 md:pb-0">
        {/* Banner Slide */}
        <div className="relative w-full px-10 md:px-0">
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="w-full h-[250px] md:h-[500px] lg:h-[685px] object-cover rounded-2xl md:rounded-none "
          />

          {/* <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-4 py-2 rounded-full hover:bg-black/80"
          aria-label="Previous banner"
        >
          ❮
        </button> */}

          {/* <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white px-4 py-2 rounded-full hover:bg-black/80"
          aria-label="Next banner"
        >
          ❯
        </button> */}

          {/* Banner dots */}
          {/* <div className="absolute -4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full ${
                currentIndex === index ? "bg-orange-400" : "bg-white/70"
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div> */}
        </div>

        {/* DESKTOP &TABLET VIEW */}
        {/* Services Scrollz */}

        <div className="hidden md:block absolute bottom-0 left-0 w-full z-10 bg-white/70 max-w-8xl">
          {/* md: SCREEN SHOW */}
          <div
            className="hidden md:flex transition-transform duration-700 ease-in-out w-full  "
            style={{
              transform: `translateX(-${serviceIndex * 25}%)`,
            }}
          >
            {images_.map((image, index) => (
              <div
                key={index}
                className="w-1/3 lg:w-1/4 flex-shrink-0 px-3 py-4 text-center flex flex-col items-center justify-center"
              >
                <img
                  src={image.src}
                  alt={image.name}
                  className="w-30 h-30 md:w-50 md:h-50 object-cover rounded-full mx-auto"
                />

                <h3 className="mt-2 text-xs md:text-sm font-semibold text-gray-800 ">
                  {image.name}
                </h3>
              </div>
            ))}
          </div>
          <button
            onClick={prevService}
            className="hidden md:absolute left-1 top-1/2 -translate-y-1/2 bg-black/60 text-white px-2 py-1 rounded-full hover:bg-black"
            aria-label="Previous services"
          >
            ❮
          </button>
          <button
            onClick={nextService}
            className="hidden md:absolute right-1 top-1/2 -translate-y-1/2 bg-black/60 text-white px-2 py-1 rounded-full hover:bg-black"
            aria-label="Next services"
          >
            ❯
          </button>
        </div>
      </div>
      <div className="hidden md:block">
        <div className="pt-15">
          <h2 className="text-center whitespace-nowrap text-3xl">
            Welcome To Sega Technologies
          </h2>

          <div className="w-40 mx-auto border-b-2 border-gray-300 p-1"></div>
        </div>

        <p className="text-center px-2 md:px-40 lg:px-70 xl:px-100 2xl:px-125  py-6">
          SEGA TECHNOLOGIES provides full spectrum IT services. We are
          Information technology managers with proven expertise in hardware
          supply/installation, software procurement and installation, upgrades
          and configuration. We supply, install and maintain a wide range of
          superior performance communication solutions that are suitable for
          multi-platform site applications.
        </p>

        <button className="w-fit block mx-auto bg-orange-400 py-3 px-10 text-center text-white hover:bg-gray-500 hover:scale-105 transition-all duration-200 ease-in-out cursor-pointer">
          Read More
        </button>

        {/* Mobile Overlapping Text Box */}
        <div
          className="absolute md:hidden z-20
    left-1/2 bottom-8 -translate-x-1/2 translate-y-1/2
    w-[60%] bg-white py-3 rounded-xl shadow-2xl text-center  "
        >
          <h2 className="text-[0.7rem] font-bold">
            Reliable IT & Communication Solutions
          </h2>

          <p className="text-[0.55rem] text-gray-600 pt-1 pb-2">
            Reliable IT, CCTV, automation & connectivity for businesses
          </p>

          <a href="/Contact">
            <button
              className=" text-white bg-orange-400
        hover:bg-orange-500 font-semibold px-4 py-0.5 rounded-md text-[0.9rem]"
            >
              Get Started
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};
