import { motion } from "framer-motion";
import { toast } from "react-toastify";
import SocialMedia from "../social-media/SocialMedia";

function Contact() {
  // onSubmit function
  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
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
      className="border-b border-[#00adf155] bg-white px-6 text-gray-900 dark:bg-[#171D32] dark:text-white md:px-28"
    >
      <div className="pt-10">
        <div className="xl:mx-20">
          <motion.h1
            className="text-center font-inter text-3xl font-semibold text-[#00ABF1] dark:text-white"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Contact With{" "}
            <span className="text-gray-900 dark:text-[#00ABF1]">Me</span>
          </motion.h1>

          <div className="my-10 grid grid-cols-1 justify-around md:grid-cols-2 md:gap-10">
            <motion.div
              className="left order-2 mt-4 max-w-md md:order-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <div className="mt-4">
                <h1 className="inline-block bg-gradient-to-r from-[#FF014F] to-[#00ABF1] bg-clip-text font-kaushan text-3xl text-transparent lg:text-[2.7rem]">
                  Let's talk
                </h1>
                <p className="leading-2 mt-4 text-base text-gray-600 dark:text-gray-300">
                  I'm currently available to take on new project, so feel free
                  to send a message about anything that you want me to work on.
                  You can contact anytime.
                </p>
              </div>

              <div className="mt-4 border-b border-gray-500 pb-8">
                <div className="-mb-2">
                  <p className="text-md">
                    Mobile:{" "}
                    <span className="text-sm text-gray-800 dark:text-gray-300">
                      +8801301-910885 or +8801750-044283
                    </span>
                  </p>
                  <p className="text-md">
                    E-mail:{" "}
                    <span className="text-sm text-gray-800 dark:text-gray-300">
                      sksonjoykumar@gmail.com
                    </span>
                  </p>
                </div>
                <SocialMedia />
              </div>

              <div className="mt-2">
                <p className="font-inter text-sm text-gray-600 dark:text-gray-300">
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
                  className="font-inter text-base text-gray-600 dark:text-gray-300"
                  htmlFor="name"
                >
                  Your Name
                </label>
                <br />
                <input
                  className="my-1.5 w-full rounded-md border border-[#00adf1c4] bg-transparent px-2 py-2 text-base text-gray-600 focus:outline-none dark:text-gray-300"
                  type="text"
                  name="name"
                  id=""
                  placeholder="Enter your name"
                />
                {/* Email */}
                <label
                  className="mt-2 inline-block font-inter text-base text-gray-600 dark:text-gray-300"
                  htmlFor="name"
                >
                  Your Email
                </label>
                <br />
                <input
                  className="my-1.5 w-full rounded-md border border-[#00adf1c4] bg-transparent px-2 py-2 text-base text-gray-600 focus:outline-none dark:text-gray-300"
                  type="email"
                  name="name"
                  id=""
                  placeholder="Enter your email"
                />
                {/* Message */}
                <label
                  className="mt-2 inline-block font-inter text-sm text-gray-600 dark:text-gray-300"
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
                  className="my-1.5 w-full resize-none rounded-md border border-[#00adf1c4] bg-transparent px-2.5 py-2 text-base text-gray-600 focus:outline-none dark:text-gray-300"
                ></textarea>

                <button
                  type="submit"
                  className="rounded-md bg-[#00adf1c8] px-8 py-1.5 text-base text-white transition-all duration-300 hover:bg-[#00ABF1] focus:outline-none"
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
