import { LuCctv, LuHouse, LuSatelliteDish, LuRouter } from "react-icons/lu";

export const ServiceMb = () => {
  const images_ = [
    {
      src: <LuHouse />,
      name: "Home Automation",
      description: "Smart control for home and building",
    },
    {
      src: <LuSatelliteDish />,
      name: "VSAT Solutions",
      description: "Reliable satallite connectivity & installation",
    },
    {
      src: <LuRouter />,
      name: "Wireless Network Solutions",
      description: "Secured wireless and networking setup",
    },
    {
      src: <LuCctv />,
      name: "IP Cameras",
      description: "Professional CCTV setup and support",
    },
  ];

  return (
    <div className="px-5 py-10 max-w-250">
      {/* Mobile View */}
      <div className="md:hidden">
        <h2 className="text-2xl font-bold mb-6">Our Services</h2>

        <div className="grid grid-cols-2 gap-4 px-2">
          {images_.map((image, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-center"
            >
              <div className="bg-white shadow-2xl w-full min-h-30 py-4 rounded-lg flex flex-col items-center justify-center gap-3">
                <div className="text-3xl text-black ">{image.src}</div>

                <h3 className="text-xs font-bold text-gray-800">
                  {image.name}
                </h3>

                <p className="text-[0.55rem] font-light text-gray-800">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
