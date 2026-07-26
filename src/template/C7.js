import React from 'react';
import './C7.css';
import forvideo from "../timComp/forvideo.png";
import { FaPlay } from "react-icons/fa";

export default function C7() {
  return (
    <div className="c7">

      <div className="info">
        <p>Видео о нашей работе</p>

        <span>
          Просто посмотрите, как мы работаем
        </span>
      </div>
      
      <div className="video">
        <img src={forvideo} alt="video" />

        <button>
          <span className="fcc">
            <FaPlay />
          </span>

          Смотреть видео
        </button>
      </div>

    </div>
  );
}