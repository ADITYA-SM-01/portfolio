import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-12 mt-36 flex flex-col items-center gap-5 px-5 md:mb-20">
        <p className="font-general text-sm uppercase md:text-[10px]">
          About Me
        </p>

        <AnimatedTitle
          title="Merging hardw<b>a</b>re, <br /> software & creat<b>i</b>vity"
          containerClass="mt-5 !text-black text-center mb-8"
        />

        <div className="max-w-2xl md:max-w-4xl text-center px-5 mb-8 md:mb-12">
          <p className="font-semibold font-circular-web text-lg">
            Innovative Electrical & Electronics Engineer passionate about intelligent systems
          </p>
          <p className="text-gray-500 mt-3 font-circular-web text-base">
            I am an innovative and forward-thinking Engineer driven by a passion for invention, research, and technological advancement. With a strong foundation in Electrical and Electronics Engineering, I combine scientific precision with creative problem-solving to design intelligent systems that bridge the gap between hardware and software. My expertise spans embedded systems, control engineering, and modern computing technologies, allowing me to craft solutions that are both efficient and future-ready. I constantly explore new ideas, experiment with emerging technologies, and strive to engineer designs that push boundaries and redefine what’s possible.</p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
