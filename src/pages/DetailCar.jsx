// src/pages/DetailCar.jsx
import React, { useState, useEffect } from 'react';
import { fetchCar } from '../services/carService';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
  PRIMARY_FONT_FAMILY,
  FONT_SIZES,
  FONT_WEIGHTS,
} from '../utils/typography';
import {
  SEMANTIC_COLORS,
  ACCENTS,
} from '../utils/colors';
import './DetailCar.css';

export default function DetailCar() {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetchCar(id)
      .then(setCar)
      .catch(() =>
        toast.error("Erreur de chargement des détails de la voiture.")
      );
  }, [id]);

  if (!car) {
    return (
      <div className="detail-car-container">
        <div className="spinner-area">
          <div className="spinner-border" role="status" style={{ color: ACCENTS.primary.DEFAULT }}>
            <span className="visually-hidden">Chargement...</span>
          </div>
          <p>Chargement des détails de la voiture...</p>
        </div>
      </div>
    );
  }

  return (

      <div className="detail-car-container">
        <div className="detail-car-header">
          <h2>Détails de la voiture</h2>
        </div>
        <div className="detail-car-body">
          {[
            { label: 'Marque', value: car.brand.name },
            { label: 'Modèle', value: car.model.name },
            { label: 'Année', value: car.year },
            { label: 'Prix', value: `${car.price} €` },
            {
              label: 'Disponible',
              value: car.available ? 'Oui' : 'Non',
              badge: true
            }
          ].map(item => (
            <div className="detail-car-group" key={item.label}>
              <span className="detail-label">{item.label}:</span>
              {item.badge ? (
                <span className={`badge ${car.available ? 'badge-success' : 'badge-danger'}`}>
                  {item.value}
                </span>
              ) : (
                <span className="detail-value">{item.value}</span>
              )}
            </div>
          ))}
          <div className="detail-car-actions">
            <Link to={`/edit/${id}`} className="btn btn-warning btn-lg">
              Modifier
            </Link>
          </div>
        </div>
      </div>

  );
}
