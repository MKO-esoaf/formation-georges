// src/components/CarForm.jsx
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';

import {
  createCar, fetchCar, updateCar,
  fetchBrands, fetchModels,
  createBrand, deleteBrand,
  createModel, deleteModel,
} from '../services/carService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './CarForm.css';

const currentYear = new Date().getFullYear();

const schema = Yup.object().shape({
  brand: Yup.string().required('La marque est requise'),
  model: Yup.string().required('Le modèle est requis'),
  year: Yup.number()
    .typeError('Année invalide')
    .min(1900, 'Doit être ≥ 1900')
    .max(currentYear, `≤ ${currentYear}`)
    .required('L’année est requise'),
  price: Yup.number()
    .typeError('Prix invalide')
    .positive('Le prix doit être positif')
    .required('Le prix est requis'),
  available: Yup.boolean(),
});

export default function CarForm({ carId }) {
  const navigate = useNavigate();
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [showBrandInput, setShowBrandInput] = useState(false);
  const [showModelInput, setShowModelInput] = useState(false);

  const {
    register, handleSubmit, reset, watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { brand: '', model: '', year: '', price: '', available: true },
  });

  const selectedBrand = watch('brand');
  const selectedModel = watch('model');

  useEffect(() => {
    fetchBrands().then(setBrands).catch(() => toast.error("Impossible de charger les marques."));
  }, []);

  useEffect(() => {
    if (selectedBrand) fetchModels(selectedBrand).then(setModels);
    else setModels([]);
  }, [selectedBrand]);

  useEffect(() => {
    if (!carId) return;
    fetchCar(carId)
      .then(data => reset({
        brand: data.brand.id,
        model: data.model.id,
        year: data.year,
        price: data.price,
        available: data.available,
      }))
      .catch(() => toast.error("Erreur de chargement des données."));
  }, [carId, reset]);

  const onSubmit = async data => {
    try {
      if (carId) await updateCar(carId, data);
      else await createCar(data);
      toast.success(carId ? "Voiture modifiée !" : "Voiture ajoutée !");
      navigate('/');
    } catch {
      toast.error("Erreur lors de l'enregistrement.");
    }
  };

  const handleAddBrand = async (name) => {
    try {
      await createBrand({ name });
      setBrands(await fetchBrands());
      setShowBrandInput(false);
      toast.success("Marque ajoutée");
    } catch {
      toast.error("Erreur création marque");
    }
  };

  const handleDeleteBrand = async () => {
    if (!selectedBrand) return;
    await deleteBrand(selectedBrand);
    setBrands(await fetchBrands());
    reset({ brand: '', model: '' });
    toast.success("Marque supprimée");
  };

  const handleAddModel = async (name) => {
    try {
      await createModel({ brand: selectedBrand, name });
      setModels(await fetchModels(selectedBrand));
      setShowModelInput(false);
      toast.success("Modèle ajouté");
    } catch {
      toast.error("Erreur création modèle");
    }
  };

  const handleDeleteModel = async () => {
    if (!selectedModel) return;
    await deleteModel(selectedModel);
    setModels(await fetchModels(selectedBrand));
    reset({ ...watch(), model: '' });
    toast.success("Modèle supprimé");
  };

  return (

      <div className="car-form-container">
        <div className="car-form-header">
          <h2>{carId ? 'Modifier une voiture' : 'Ajouter une voiture'}</h2>
        </div>
        <div className="car-form-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Marque */}
            <div className="car-form-group">
              <label>Marque</label>
              <div className="car-form-actions">
                <select {...register('brand')}>
                  <option value="">— Choisir —</option>
                  {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <button type="button" className="btn btn-sm btn-outline-success" onClick={() => setShowBrandInput(s => !s)}>+</button>
                {selectedBrand && <button type="button" className="btn btn-sm btn-outline-danger" onClick={handleDeleteBrand}>–</button>}
              </div>
              {errors.brand && <small className="text-danger">{errors.brand.message}</small>}
              {showBrandInput && (
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <input type="text" placeholder="Nom de la marque" id="brandTmp" />
                  <button type="button" className="btn btn-sm btn-success"
                    onClick={() => {
                      const val = document.getElementById('brandTmp').value.trim();
                      if (val) handleAddBrand(val);
                    }}
                  >Ajouter</button>
                </div>
              )}
            </div>

            {/* Modèle */}
            <div className="car-form-group">
              <label>Modèle</label>
              <div className="car-form-actions">
                <select {...register('model')} disabled={!selectedBrand}>
                  <option value="">— Choisir —</option>
                  {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
                <button type="button" className="btn btn-sm btn-outline-success" disabled={!selectedBrand} onClick={() => setShowModelInput(s => !s)}>+</button>
                {selectedModel && <button type="button" className="btn btn-sm btn-outline-danger" onClick={handleDeleteModel}>–</button>}
              </div>
              {errors.model && <small className="text-danger">{errors.model.message}</small>}
              {showModelInput && (
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <input type="text" placeholder="Nom du modèle" id="modelTmp" />
                  <button type="button" className="btn btn-sm btn-success"
                    onClick={() => {
                      const val = document.getElementById('modelTmp').value.trim();
                      if (val) handleAddModel(val);
                    }}
                  >Ajouter</button>
                </div>
              )}
            </div>

            {/* Year & Price */}
            {['year', 'price'].map(name => (
              <div className="car-form-group" key={name}>
                <label>{name === 'year' ? 'Année' : 'Prix (€)'}</label>
                <input
                  type="number"
                  step={name === 'price' ? '0.01' : undefined}
                  max={name === 'year' ? currentYear : undefined}
                  {...register(name)}
                  onInput={e => {
                    if (name === 'year' && e.target.valueAsNumber > currentYear) {
                      e.target.value = currentYear;
                      toast.info(`L'année ne peut dépasser ${currentYear}`);
                    }
                  }}
                />
                {errors[name] && <small className="text-danger">{errors[name].message}</small>}
              </div>
            ))}

            {/* Disponible */}
            <div className="car-form-group">
              <label>
                <input type="checkbox" {...register('available')} /> Disponible
              </label>
            </div>

            <button type="submit" className="car-form-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enregistrement…' : carId ? 'Mettre à jour' : 'Ajouter'}
            </button>
          </form>
        </div>
      </div>
  );
}
