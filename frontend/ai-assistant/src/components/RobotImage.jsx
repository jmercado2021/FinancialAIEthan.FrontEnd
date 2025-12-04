import React from "react";

export default function RobotImage({ size = 80 }) {
  return (
    <div style={{ marginRight: "10px" }}>
      <img
        src="/robot.png"
        alt="Robot IA"
        width={size}
        height={size}
        style={{ borderRadius: "50%" }}
      />
    </div>
  );
}