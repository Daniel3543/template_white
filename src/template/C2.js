import React from 'react'
import './C2.css';
import { HiOutlineDocumentText } from "react-icons/hi2";

export default function C2() {
  const arr = new Array(3).fill(null);

  return (
    <div className='c2 fcc'>
        <div className="info fcc">
            <p>Мы создаем мобильные приложения <br /> для крупных корпораций</p>
            <span>Lorem Ipsum - это текст "рыба насто используемый в печати и вэб-дизайне. Lorem <br /> Ipsum валяется стандартной "рыбой" для текстов на латинице с начала XV века</span>
        </div>
        
        <div className="all sb">
            {
              arr.map((elem, index) => {
                return (
                  <div className="test fcs" key={index}>
                      <p>Создание сайтов</p>
                      <span>Lorem Ipsuт это текст "рыба", часто используе в печати и вэб-дизайне.</span>
                      <button>
                        <HiOutlineDocumentText />
                      </button>
                  </div>
                )
              })
            }
        </div>
    </div>
  )
}
