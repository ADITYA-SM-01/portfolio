import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import Button from "./Button";

const navItems = ["About", "Projects", "Skills", "Contact"];

const NavBar = () => {
  // State for toggling audio and visual indicator
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  // Refs for audio and navigation container
  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Toggle audio and visual indicator
  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  // Manage audio playback
  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      // Topmost position: show navbar without floating-nav
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      // Scrolling down: hide navbar and apply floating-nav
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      // Scrolling up: show navbar with floating-nav
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <div
      ref={navContainerRef}
      className={clsx(
        "fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6",
        currentScrollY === 0 ? "text-white" : ""
      )}
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          {/* Logo and Product button */}
          <div className="flex items-center gap-3 md:gap-7">
            <img 
              src="/img/logo.png" 
              alt="logo" 
              className={clsx(
                "w-10 md:w-16 transition-all duration-300",
                currentScrollY === 0 && "drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
              )} 
            />

            <Button
              id="resume-button"
              title="Resume"
              rightIcon={<TiLocationArrow />}
              containerClass={clsx(
                "md:flex hidden items-center justify-center gap-1 text-base font-bold",
                currentScrollY === 0 
                  ? "bg-white/20 backdrop-blur-sm text-white border border-white/30" 
                  : "bg-blue-50"
              )}
            />
          </div>

          {/* Navigation Links and Audio Button */}
          <div className="flex h-full items-center gap-2 md:gap-0">
            {/* Mobile Navigation - Horizontal scroll */}
            <div className="flex md:hidden gap-2 overflow-x-auto scrollbar-hide max-w-[50vw]">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="whitespace-nowrap font-general text-xs font-bold transition-colors duration-300 text-white"
                  style={{
                    textShadow: '0 1px 3px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className={clsx(
                    "nav-hover-btn",
                    currentScrollY === 0 && "!text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                  )}
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={toggleAudioIndicator}
              className={clsx(
                "ml-2 md:ml-10 flex items-center space-x-0.5 transition-all duration-300",
                currentScrollY === 0 && "drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
              )}
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                loop
              />
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", {
                    active: isIndicatorActive,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;
