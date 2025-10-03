import React from 'react';
import styles from './Avatar.module.css';

const Avatar = ({ src, name }) => (
  <div className={styles.avatar}>
    <img src={src} alt={name} className={styles.image} />
    <span>{name}</span>
  </div>
);

export default Avatar;