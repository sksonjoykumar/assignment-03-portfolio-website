import React from "react";
import SocialMedia from "../../components/social-media/SocialMedia";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

function Contact() {
  // onSubmit function
  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target; // Get the form element
    const formData = new FormData(form);

    formData.append("access_key", "47a51157-b6da-4653-8851-bd8e8dad0d11");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      toast.success("Successfully Submitted!");
      form.reset(); // Reset the form fields after successful submission
    }
  };

  return (
    <div
      id="contact"
      className="px-6 md:px-28 bg-[#171D32] border-b border-[#00adf155] text-white"
    >
      <div className="pt-10">
        <div className="xl:mx-20">
          <motion.h1
            className="text-center text-white font-inter font-semibold text-3xl "
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Contact With <span className="text-[#00ABF1]">Me</span>
          </motion.h1>

          <div className="grid  md:gap-10 grid-cols-1 md:grid-cols-2 my-10 justify-around">
            <motion.div
              className="left max-w-md mt-4 order-2 md:order-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <div className="mt-4">
                <h1 className=" text-3xl lg:text-[2.7rem] font-kaushan bg-gradient-to-r from-[#FF014F] to-[#00ABF1] inline-block text-transparent bg-clip-text">
                  Let's talk
                </h1>
                <p className="mt-4 text-gray-300 text-base leading-2 ">
                  I'm currently available to take on new project, so feel free
                  to send a message about anything that you want me to work on.
                  You can contact anytime.
                </p>
              </div>

              <div className="mt-4 border-b pb-8 border-gray-500">
                <div className="-mb-2">
                  <p className="text-md">
                    Mobile:{' '}
                    <span className="text-sm text-gray-200">
                      +8801301-910885 or +8801750-044283
                    </span>
                  </p>
                  <p className="text-md">
                    E-mail:{' '}
                    <span className="text-sm text-gray-200">
                      sksonjoykumar@gmail.com
                    </span>
                  </p>
                </div>
                <SocialMedia />
              </div>

              <div className="mt-2">
                <p className="text-sm text-gray-300 font-inter">
                  ©Copyright 2024 sonjoy kumar. All rights reserved
                </p>
              </div>
            </motion.div>
            <motion.div
              className="right order-1 md:order-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <form onSubmit={onSubmit}>
                {/* Name */}
                <label
                  className="text-base text-gray-200 font-inter"
                  htmlFor="name"
                >
                  Your Name
                </label>
                <br />
                <input
                  className="my-1.5 px-2 py-2 w-full focus:outline-none rounded-md bg-transparent text-white text-base border border-[#00adf1c4]"
                  type="text"
                  name="name"
                  id=""
                  placeholder="Enter your name"
                />
                {/* Email */}
                <label
                  className="text-base text-gray-200 font-inter inline-block mt-2"
                  htmlFor="name"
                >
                  Your Email
                </label>
                <br />
                <input
                  className="my-1.5 px-2 py-2 w-full focus:outline-none rounded-md bg-transparent text-white text-base border border-[#00adf1c4]"
                  type="email"
                  name="name"
                  id=""
                  placeholder="Enter your email"
                />
                {/* Message */}
                <label
                  className="text-sm text-gray-200 font-inter inline-block mt-2"
                  htmlFor="message"
                >
                  Write your message here
                </label>
                <br />
                <textarea
                  name="message"
                  id=""
                  cols="10"
                  rows="5"
                  placeholder="Enter your message"
                  className="my-1.5 px-2.5 py-2 w-full focus:outline-none rounded-md bg-transparent text-white text-base border border-[#00adf1c4] resize-none"
                ></textarea>

                <button
                  type="submit"
                  className=" px-8 py-1.5 focus:outline-none rounded-md text-white text-base bg-[#00adf1c8] hover:bg-[#00ABF1] transition-all duration-300"
                >
                  Submit
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
