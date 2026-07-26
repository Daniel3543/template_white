import React from 'react';
import './C1.css';

export default function C1() {
  const li = ["Главная","Наши проекты","Услуги","Новости","Контакты",];

  return (
    <div className='c1 x'>
        <nav className='x'>
            <ul className='x'>{li.map((e, i) => <li key={i}>{e}</li> )}</ul>
        </nav>

        <div className="info fcc">
          <p>Передовая ІТ студия</p>
          <span>Мы создаем легкие решения <br /> сложных задач и проблем</span>
          <button>Наши проекты</button>
        </div>
        
    </div>
  )
}
