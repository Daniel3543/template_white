import React from 'react';
import photoImg from '../timComp/codes.png';
import './C5.css';

const photos = [
  {
    id: 1,
    img: photoImg,
  },
  {
    id: 2,
    img: photoImg,
  },
  {
    id: 3,
    img: photoImg,
  },
  {
    id: 4,
    img: photoImg,
  },
];

export default function Photos() {
  return (
    <div className="c5">
      <h2>Наши проекты</h2>
      <p className="photos-text">
        Lorem Ipsum - это текст-"рыба", часто используемый в печати и веб-дизайне. Lorem Ipsum
        является стандартной "рыбой" для текстов на латинице с начала XVI века.
      </p>
      <div className="photos-list">
        {photos.map((photo) => (
          <div className="photo-card" key={photo.id}>
            <img src={photo.img} alt="Photo" />
          </div>
        ))}
      </div>
      <button className="photos-btn">Все проекты</button>
    </div>
  );
}
