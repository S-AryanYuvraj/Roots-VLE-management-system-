"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Use the images added by the user
const images = [
  "/models/hi.jpeg",
  "/models/farm.jpeg",
  "/models/images.jpeg"
];

const scenes = [
  {
    title: "A Farmer's Struggle",
    text: "In a remote village, a farmer faces barren fields and uncertainty. His dreams seem distant, and hope is fading...",
    color: "text-gray-900"
  },
  {
    title: "A Ray of Hope",
    text: "Reaching Roots Foundation reaches out—offering support, technology, and a new beginning. The field starts to change...",
    color: "text-green-700"
  },
  {
    title: "Transformation",
    text: "With new tools and knowledge, the farmer's land flourishes. He smiles, empowered and ready to help others.",
    color: "text-green-800"
  },
  {
    title: "A Thriving Community",
    text: "The farmer inspires others. Together, they build a brighter future for their village. <br/><span class='font-bold text-green-700'>This is the power of support and technology.</span>",
    color: "text-green-900"
  }
];

function StatCounter({ end, label, trigger }) {
  const [value, setValue] = useState(0);
  const ref = useRef();
  const animated = useRef(false);

  useEffect(() => {
    if (trigger && !animated.current) {
      animated.current = true;
      gsap.to(ref.current, {
        innerText: end,
        duration: 2,
        snap: { innerText: 1 },
        ease: "power1.out",
        onUpdate: function () {
          setValue(Math.floor(ref.current.innerText));
        }
      });
    }
  }, [end, trigger]);

  return (
    <div className="flex flex-col items-center">
      <span ref={ref} className="text-3xl md:text-4xl font-bold text-green-600">
        {value.toLocaleString()}+
      </span>
      <span className="text-gray-600 mt-1">{label}</span>
    </div>
  );
}

export default function LandingPage() {
  const sceneRefs = [useRef(), useRef(), useRef(), useRef()];
  const ctaRef = useRef();
  const [bgIndex, setBgIndex] = useState(0);
  const statsRef = useRef();
  const [statsInView, setStatsInView] = useState(false);

  // Carousel logic (fade effect)
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // GSAP text animation
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 1.2, ease: "power2.inOut" } });
    sceneRefs.forEach((ref, i) => {
      tl.to(ref.current, { opacity: 1, y: 0 }, i === 0 ? 0 : "+=0.2")
        .to(ref.current, { opacity: 0, y: -50, delay: 1.5 }, "+=1.5");
    });
    tl.to(sceneRefs[3].current, { opacity: 1, y: 0 }, "+=0.2");
    tl.fromTo(ctaRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, "+=0.5");
  }, []);

  // Intersection Observer for stats section
  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Fading background images */}
      <div className="absolute inset-0 z-0">
        {["/models/hi.jpeg", "/models/farm.jpeg", "/models/images.jpeg"].map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className={`object-cover w-full h-full absolute inset-0 transition-opacity duration-1000 ${i === bgIndex ? "opacity-100" : "opacity-0"}`}
            style={{ zIndex: 1 }}
          />
        ))}
        <div className="absolute inset-0 bg-white bg-opacity-20 backdrop-blur-sm" style={{ zIndex: 2 }} />
      </div>
      {/* Story Scenes */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        {scenes.map((scene, i) => (
          <section
            key={i}
            ref={sceneRefs[i]}
            style={{ opacity: i === 0 ? 1 : 0, transform: "translateY(40px)", transition: "all 0.8s" }}
            className="absolute top-1/4 w-full flex flex-col items-center"
          >
            <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 text-center ${scene.color}`}>{scene.title}</h1>
            <p className="text-lg md:text-2xl text-gray-700 max-w-2xl text-center" dangerouslySetInnerHTML={{ __html: scene.text }} />
          </section>
        ))}
        {/* CTA */}
        <a
          ref={ctaRef}
          href="/auth"
          className="mt-8 px-8 py-4 bg-green-600 text-white text-xl rounded-lg shadow-lg hover:bg-green-700 transition font-semibold"
          style={{ opacity: 0, pointerEvents: "auto" }}
        >
          Get Started &rarr;
        </a>
      </div>
      {/* Stats Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full py-12 bg-transparent flex flex-col items-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-green-600">24+</span>
              <span className="text-gray-600 mt-1">Villages Served</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-green-600">18+</span>
              <span className="text-gray-600 mt-1">Active VLEs</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-green-600">1,247+</span>
              <span className="text-gray-600 mt-1">Farmers Impacted</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-green-600">45+</span>
              <span className="text-gray-600 mt-1">Machines Deployed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 