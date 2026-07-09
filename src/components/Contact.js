import React from "react";
import { SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
export default function Contact() {
   


  return (
    <section id="contact" className="relative">
      <div className="container px-5 py-10 mx-auto flex sm:flex-nowrap flex-wrap">
        <div className="lg:w-2/3 md:w-1/2 bg-gray-900 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
          <iframe
            width="100%"
            height="100%"
            title="map"
            className="absolute inset-0"
           
            style={{ filter: "opacity(0.7)" }}
            src="https://www.google.com/maps/embed/v1/place?q=pune,+Maharashtra,+India&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
          />
          <div className="bg-gray-900 relative flex flex-wrap py-6 rounded shadow-md">
            <div className="lg:w-1/2 px-6">
              <h2 className="title-font font-semibold text-white tracking-widest text-xs">
                ADDRESS
              </h2>
              <p className="mt-1">
                Pune <br />
                Maharashtra,425107
              </p>
            </div>
            <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
              <h2 className="title-font font-semibold text-white tracking-widest text-xs">
                EMAIL
              </h2>
              <a className="text-indigo-400 leading-relaxed">
               yashkoli5432@gmail.com
              </a>
              
             
            </div>
          </div>
        </div>
        <div
         
          className="lg:w-1/3 md:w-1/2 flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0 h-[450px]">
          <h2 className="text-white sm:text-4xl text-3xl mb-1 font-medium title-font">
            Hire Me
          </h2>
          <p className="leading-relaxed mb-5">
            Fell free to contact me I will reply ASAP.
          </p>
         <div className="flex gap-4 justify-center pt-[2vh] md:justify-start">
         <a href="https://leetcode.com/yashkoli02/" ><SiLeetcode className="size-9 " /></a>
         <a href="https://www.linkedin.com/in/yash-koli-172591224/" > <FaLinkedin className="size-9"/></a>
         <a href="https://twitter.com/YashK_02" ><FaXTwitter className="size-9 " /></a>
         <a href="https://github.com/YashKoli02" ><FaGithub className="size-9 " /></a>

         </div>
          
        </div>
      </div>
    </section>
  );
}