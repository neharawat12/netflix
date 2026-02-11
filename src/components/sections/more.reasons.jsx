import React from "react";
import "../../style/modules/more.reasons.css";

const data = [
  {
    title: "Enjoy on your TV",
    desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    
  },
  {
    title: "Download your shows to watch offline",
    desc: "Save your favourites easily and always have something to watch.",
   
  },
  {
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    
  },
  {
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
  
  },
];

const MoreReasons = () => {
  return (
    <div className="more-section">
      <h2>More reasons to join</h2>

      <div className="card-container">
        {data.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="icon">{item.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

console.log( MoreReasons)

export default MoreReasons;
