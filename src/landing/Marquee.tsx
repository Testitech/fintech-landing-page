import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Marquee() {
  return (
    <>
      <div className="flex items-center gap-3 text-white"></div>
    </>
  );
}
