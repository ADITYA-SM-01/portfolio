import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import VideoPreview from "./VideoPreview";
import Model3D from "./Model3D";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const [textGradient, setTextGradient] = useState({
    main: "linear-gradient(to right, #ffffff, #ffffff)",
    bottom: "linear-gradient(to right, #ffffff, #ffffff)",
  });

  const totalVideos = 4;
  const nextVdRef = useRef(null);
  const mainTextRef = useRef(null);
  const bottomTextRef = useRef(null);

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  useEffect(() => {
    if (loadedVideos === totalVideos - 1) {
      setLoading(false);
    }
  }, [loadedVideos]);

  const handleMiniVdClick = () => {
    setHasClicked(true);

    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current.play(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const getVideoSrc = (index) => `videos/hero-${index}.mp4`;

  const handleTextMouseMove = (e, textRef, type) => {
    if (!textRef.current) return;

    const rect = textRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Create golden spotlight gradient centered on cursor, with white as base
    const gradient = `radial-gradient(circle 120px at ${x}px ${y}px, 
      #fbbf24 0%, 
      #f59e0b 25%, 
      #d97706 40%, 
      #ffffff 60%)`;

    setTextGradient((prev) => ({
      ...prev,
      [type]: gradient,
    }));
  };

  const handleTextMouseLeave = (type) => {
    setTextGradient((prev) => ({
      ...prev,
      [type]: "linear-gradient(to right, #ffffff, #ffffff)",
    }));
  };

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden select-none">
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <video
                  ref={nextVdRef}
                  src={getVideoSrc((currentIndex % totalVideos) + 1)}
                  loop
                  muted
                  id="current-video"
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoLoad}
                />
              </div>
            </VideoPreview>
          </div>

          <video
            ref={nextVdRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
          <video
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <h1 
          ref={bottomTextRef}
          onMouseMove={(e) => handleTextMouseMove(e, bottomTextRef, "bottom")}
          onMouseLeave={() => handleTextMouseLeave("bottom")}
          className="special-font hero-heading absolute bottom-32 right-5 z-50 cursor-pointer transition-all duration-100 sm:bottom-16 md:bottom-5"
          style={{
            backgroundImage: textGradient.bottom,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 2px 10px rgba(0, 0, 0, 0.8))",
          }}
        >
          INNOVATOR
        </h1>

        {/* 3D Model - positioned above INNOVATOR text */}
        <Model3D />

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 
              ref={mainTextRef}
              onMouseMove={(e) => handleTextMouseMove(e, mainTextRef, "main")}
              onMouseLeave={() => handleTextMouseLeave("main")}
              className="special-font hero-heading cursor-pointer transition-all duration-100"
              style={{
                backgroundImage: textGradient.main,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 2px 10px rgba(0, 0, 0, 0.8))",
              }}
            >
              AD<b>I</b>TYA SM
            </h1>

            <p className="mb-5 max-w-64 font-robert-regular text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              EEE Engineer <br /> Building Intelligent Systems
            </p>

            <a href="#projects">
              <Button
                id="view-work"
                title="Explore Projects"
                leftIcon={<TiLocationArrow />}
                containerClass="bg-yellow-300 flex-center gap-1"
              />
            </a>
          </div>
        </div>
      </div>

      <h1 
        className="special-font hero-heading absolute bottom-32 right-5 text-black drop-shadow-[0_2px_10px_rgba(255,255,255,0.5)] pointer-events-none sm:bottom-16 md:bottom-5"
      >
        INNOVATOR
      </h1>
    </div>
  );
};

export default Hero;
