import React from 'react'
import './C8.css';

export default function C8() {
  const obj = [
    { a: "Контактная информация", b: "test@test.ru", c: "+8 777 555 66 99", d: " Москва, Бульвар Ленина 33", },
    { a: "Основные ссылки", b: "Главная", c: "Наши проекты", d: "Наши услуги", e: "Контакты", },
    { a: "Наши проекты", b: "РосНано", c: "Сколково", d: "Проект Восток", e: " ТЭЦ Калининграда", },
    { a: "Социальные сети", b: "VK.com", c: "Instagram", d: "Facebook", e: "Twitter", },

  ]
  return (
    <div className='c8 fcc'>
      <div className="info fcc">
        <p>Подпишитесь на нашу рассылку</p>
        <span>Полезные статьи, акции ,новости - получите все это сейас!</span>
        <div className="input_button">
          <input type="text" placeholder='Ваш e-mail' />
          <button>Подписаться</button>
        </div>
        <span>Мы не шлем спам, и передаем никому ваши данные.</span>
      </div>
      <div className="vvv x">
        <div className="carcas sb">
          {
            obj.map((elem, index) => {
              return (
                <div className="footer fcs" key={index}>
                  <p>{elem.a}</p>
                  <span>{elem.b}</span>
                  <span>{elem.c}</span>
                  <span>{elem.d}</span>
                  <span>{elem.e}</span>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}
