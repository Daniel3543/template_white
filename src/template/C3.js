import React from 'react'
import './C3.css';
import work from '../timComp/worknotebooke.png';
import { LiaLaptopCodeSolid } from "react-icons/lia";

export default function C3() {
  const stat = new Array(5).fill(null);

  return (
    <div className='c3 fcc'>
      <div className="carcas sb">
        <div className="info fcs">
          <p>Высокие стандарты <br /> разработки</p>
          <span>Lorem Ipsum - это текст-"рыба", часто используемый в <br /> печати и вэб-дизайне. Lorem Ipsum является стандартной <br /> "рыбой" для текстов на латинице с начала XVI века․ <br /> стандартной "рыбой" для текстов на латинице с начала <br /> XVI века.</span>
          <a href=""><u>Подробнее о компании</u></a>
        </div>
        <div className="img">
          <img src={work} alt="" />
        </div>
      </div>
        <div className="static sb">
          {
            stat.map((elem, index) => {
              return (
                <div className='detail sb' key={index}>
                  <p>125</p>
                  <span>Our projects</span>
                  <button><LiaLaptopCodeSolid /></button>
                </div>
              )
            })
          }
        </div>
    </div>
  )
}
