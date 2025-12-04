import React from "react";
import robotImg from "../assets/robot.png";
import "./OptionSelector.css";

export default function OptionSelector({ onSelect }) {
  return (
    <div className="option-container">
      <h2 className="title">
        Hi! I'm Byron, your financial IA assistant.  
        What do you want to learn today?
      </h2>

      <div className="content">
        <img src={robotImg} alt="Robot" className="robot" />

        <div className="options">
          <div className="bubble" onClick={() => onSelect("concepts")}>
            Financial Concepts
          </div>

          <div className="bubble" onClick={() => onSelect("companies")}>
            Company Statement
          </div>

          <div className="bubble" onClick={() => onSelect("budget")}>
            Financial Budget
          </div>
        </div>
      </div>
    </div>
  );
}
