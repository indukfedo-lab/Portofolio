"use client";

import { useRive } from "@rive-app/react-canvas";

function MyAnimation() {
  const { RiveComponent } = useRive({
    src: "/tiny_robot.riv",
    autoplay: true,
  });

  return (
    <div className="robot-track">
      <div className="robot">
        <RiveComponent />
      </div>
    </div>
  );
}

export default MyAnimation;
