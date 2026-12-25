import { useEffect } from "react";
import { startSmoothScroll } from "@/lib/smooth-scroll";

const SmoothScroll = () => {
  useEffect(() => startSmoothScroll(), []);
  return null;
};

export default SmoothScroll;
