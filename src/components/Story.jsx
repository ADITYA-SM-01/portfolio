import gsap from "gsap";
import { useRef, useState } from "react";

import Button from "./Button";
import AnimatedTitle from "./AnimatedTitle";

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "C/C++", level: 80 },
      { name: "Java", level: 75 },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "TensorFlow", level: 85 },
      { name: "PyTorch", level: 80 },
      { name: "OpenCV", level: 85 },
      { name: "NLP", level: 75 },
    ],
  },
  {
    title: "IoT & Hardware",
    skills: [
      { name: "Arduino", level: 90 },
      { name: "Raspberry Pi", level: 85 },
      { name: "ESP32/ESP8266", level: 80 },
      { name: "Circuit Design", level: 85 },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
];

const SkillBar = ({ name, level }) => (
  <div className="mb-4">
    <div className="mb-2 flex justify-between">
      <span className="font-general text-sm text-violet-100">{name}</span>
      <span className="font-general text-xs text-violet-300">{level}%</span>
    </div>
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 backdrop-blur-sm">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 transition-all duration-1000 ease-out"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const FloatingImage = () => {
  const frameRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const xPos = clientX - rect.left;
    const yPos = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((yPos - centerY) / centerY) * -10;
    const rotateY = ((xPos - centerX) / centerX) * 10;

    gsap.to(element, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 500,
      ease: "power1.inOut",
    });
  };

  const handleMouseLeave = () => {
    const element = frameRef.current;

    if (element) {
      gsap.to(element, {
        duration: 0.3,
        rotateX: 0,
        rotateY: 0,
        ease: "power1.inOut",
      });
    }
  };

  return (
    <div id="skills" className="min-h-dvh w-screen bg-black text-blue-50 py-20">
      <div className="flex size-full flex-col items-center">
        <p className="font-general text-sm uppercase md:text-[10px] text-violet-300">
          Technical Expertise
        </p>

        <div className="relative w-full px-5 md:px-10">
          <AnimatedTitle
            title="skills & <br /> capabilit<b>i</b>es"
            containerClass="mt-5 text-center"
          />

          {/* Skills Grid */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
            {skillCategories.map((category, index) => (
              <BentoTilt
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-indigo-900/40 p-6 backdrop-blur-sm border border-violet-500/20 transition-all duration-300 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/20"
              >
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 via-purple-600/0 to-indigo-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
                
                <h3 className="relative mb-6 font-zentry text-xl font-bold text-white">
                  {category.title}
                </h3>
                
                <div className="relative">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar key={skillIndex} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </BentoTilt>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 flex flex-col items-center justify-center gap-8 md:flex-row max-w-6xl mx-auto">
            <BentoTilt className="flex-1 rounded-2xl bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-indigo-900/40 p-8 backdrop-blur-sm border border-violet-500/20">
              <h4 className="mb-4 font-zentry text-2xl font-bold text-white">
                Core Competencies
              </h4>
              <ul className="space-y-3 font-circular-web text-violet-100">
                <li className="flex items-start">
                  <span className="mr-2 text-yellow-300">▸</span>
                  AI-IoT Integration & Smart Systems Development
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-yellow-300">▸</span>
                  Control Systems & Automation Engineering
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-yellow-300">▸</span>
                  Full-Stack Web Development & Cloud Technologies
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-yellow-300">▸</span>
                  Machine Learning & Computer Vision Applications
                </li>
              </ul>
            </BentoTilt>

            <BentoTilt className="flex-1 rounded-2xl bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-indigo-900/40 p-8 backdrop-blur-sm border border-violet-500/20">
              <h4 className="mb-4 font-zentry text-2xl font-bold text-white">
                Education
              </h4>
              <p className="mb-4 font-circular-web text-violet-100">
                <strong className="text-white">B.E. Electrical & Electronics Engineering</strong>
                <br />
                Sri Krishna College of Engineering and Technology
                <br />
                Coimbatore, Tamil Nadu
                <br />
                <span className="text-violet-300">Graduation: 2027</span>
              </p>
              <Button
                id="resume-btn"
                title="Download Resume"
                containerClass="mt-4"
              />
            </BentoTilt>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingImage;
