import React from "react";
import TextEffect from "../text-effect/TextEffect";
import img1 from "../../assets/images/pic-1.png";
import SocialMedia from "../social-media/SocialMedia";

function Banner() {
  return (
    <div className="w-full text-white bg-[#171D32] px-6 lg:px-24">
      <div className=" flex justify-between md:mx-10  pt-10">
        <div className="lg:w-2/3 my-5 text-center sm:text-center md:text-left">
          <h1 className="text-4xl md:text-7xl font-bold font-kaushan text-[#FF014F]">
            <TextEffect texts={["Hi I'm Sonjoy"]} />
          </h1>
          <h3 className=" text-3xl mt-5 text-[#00ABF1] font-semibold">
            <TextEffect texts={["FrontEnd Developer!"]} />
          </h3>
          <p className="mt-4 text-base text-gray-300 max-w-xl">
            I'm Sonjoy, a Front-End Web Developer passionate about crafting
            visually appealing, responsive, and user-friendly websites and
            applications.
          </p>
          {/* <button
            type="button"
            className=" border-none outline-none mt-10 border mb-2 bg-[#00ABF1] rounded-3xl text-white text-base hover:opacity-85 duration-300 py-1.5 px-6 hover:scale-105 transition-all font-inter "
          >
            <a
              href={process.env.PUBLIC_URL + "/resume.pdf"}
              download="YourName_Resume.pdf"
            >
              Resume
            </a>
          </button> */}
          <a
            href={process.env.PUBLIC_URL + "/resume.pdf"}
            className="border-none outline-none mt-6 inline-block border mb-2 bg-[#00ABF1] rounded-3xl text-white text-base hover:opacity-85 duration-300 py-1.5 px-6 hover:scale-105 transition-all font-inter"
            download="YourName_Resume.pdf"
          >
            Resume
          </a>
          <div className="">
            <SocialMedia />
          </div>
        </div>
        <div className=" md:w-2/4">
          <img
            src={img1}
            alt="images"
            className="object-cover w-[600px] h-[440px]  hidden md:block opacity-70"
          />
        </div>
      </div>
    </div>
  );
}

export default Banner;
