import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(1);
  const [mainImg, setmainImg] = useState(
    "https://assets.asaxiy.uz/product/items/desktop/1ff0b81eb285900bfb6e1b54d68f96dd2025100623104698112gDmWuJYyks.png"
  );
  return (
    <>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        -
      </button>
      <span>{count}</span>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        +
      </button>

      <hr />

      <img width={"230px"} src={mainImg} alt="" />
      <div className="imgs">
        <img
          onClick={() => {
            setmainImg(
              "https://assets.asaxiy.uz/product/items/desktop/d3f88a57321e1b7e3f0e05a17cd651a92025100623104620360ZoMW7iGL0D.png"
            );
          }}
          width={"100px"}
          src="https://assets.asaxiy.uz/product/items/desktop/d3f88a57321e1b7e3f0e05a17cd651a92025100623104620360ZoMW7iGL0D.png"
          alt=""
        />
        <img
          onClick={() => {
            setmainImg(
              "https://assets.asaxiy.uz/product/items/desktop/09dc6752a05d1186cc7888642dd0c3ca2025081016104421345OJQoxvLDpO.jpg"
            );
          }}
          width={"100px"}
          src="https://assets.asaxiy.uz/product/items/desktop/09dc6752a05d1186cc7888642dd0c3ca2025081016104421345OJQoxvLDpO.jpg"
          alt=""
        />
      </div>
    </>
  );
}

export default App;
