export const Cta = () => {
  return (
    <>
      <section className=" hidden  md:block   bg-orange-400 w-full py-15 px-10 bg-secondary/90 text-white   ">
        <div className=" flex gap-1 items-center  font-bold">
          {/* underline line */}
          <div className="w-10  border-b-4 border-gray-white "></div>
          <p>LET'S WORK TOGETHER</p>
        </div>

        <div className=" flex justify-between   items-center ">
          <div className=" block ">
            <h2 className="text-3xl font-semibold py-3 ">
              Let's Build a Smarter, Safer and More Connected Business.
            </h2>
            <p className="max-w-200 text-lg">
              Whether you need a new IT infrastructure, an upgrade to your
              existing systems or an integrated security solution, Sega
              Technologies is ready to help. Speak with our team to discuss your
              requirements and explore the right technology solution for your
              organization.
            </p>
          </div>
          <a href="/Contact">
            <button className=" bg-white text-orange-400 font-semibold px-5 py-3 rounded-full">
              Get Started
            </button>
          </a>
        </div>
      </section>

      {/* MOBILE VIEW */}
      <section className="block  md:hidden   justify-between  bg-orange-400  items-center w-full py-5 px-20 bg-secondary/90 text-white   text-center ">
        <h2 className="text-lg font-semibold pb-1.5 ">
          We Provide Full Spectrum Tech Services
        </h2>
        <p className="text-[0.7rem] pb-1.5">
          Let's Build a Smarter, Safer and More Connected Business.
        </p>
        <a href="/Contact">
          <button className="text-[0.8rem] bg-white text-orange-400 font-semibold px-4 py-2 rounded-full">
            Get Started
          </button>
        </a>
      </section>
    </>
  );
};
