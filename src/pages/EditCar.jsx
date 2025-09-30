// src/pages/EditCar.jsx
import React from 'react';
import CarForm from '../components/CarForm';
import { useParams } from 'react-router-dom';
export default function EditCar() {
  const { id } = useParams();
  return <CarForm carId={id} />;
}
