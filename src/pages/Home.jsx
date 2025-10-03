import React, { useState, useEffect } from 'react';
import { fetchBrands, fetchModels, fetchCars, deleteCar } from '../services/carService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Home.css'; // Lien vers le fichier CSS
import Avatar from '../components/Avatar';


export default function Home() {
  const [cars, setCars] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [filters, setFilters] = useState({
    brand: '',
    model: '',
    year_min: '',
    year_max: '',
    price_min: '',
    price_max: '',
    available: undefined,
  });
  const navigate = useNavigate();

  // Charger les marques au montage
  useEffect(() => {
    fetchBrands()
      .then(setBrands)
      .catch(() => toast.error("Impossible de charger les marques."));
  }, []);

  // Charger les modèles lorsque la marque change
  useEffect(() => {
    if (filters.brand) {
      fetchModels(filters.brand).then(setModels);
    } else {
      setModels([]);
    }
  }, [filters.brand]);

  // Charger les voitures à chaque changement de filtre
  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params[k] = v;
    });
    fetchCars(params)
      .then(setCars)
      .catch(() => toast.error("Erreur de chargement des voitures."));
  }, [filters]);

  const onChange = (field, value) => setFilters(f => ({ ...f, [field]: value }));
  const reset = () => setFilters({
    brand: '',
    model: '',
    year_min: '',
    year_max: '',
    price_min: '',
    price_max: '',
    available: undefined,
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette voiture ?')) return;
    try {
      await deleteCar(id);
      toast.success("Voiture supprimée !");
      const params = {};
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== '') params[k] = v;
      });
      fetchCars(params).then(setCars);
    } catch {
      toast.error("Échec suppression.");
    }
  };

  return (
    <div className="container py-5">
      <div className="row mb-4 gx-3">
        {/* Left Sidebar: marques & modèles */}
        <div className="col-lg-3 mb-4">
          <Avatar src="https://randomuser.me/api/portraits/men/1.jpg" name="Jean Dupont" />
          <div className="filters p-4 bg-light rounded shadow">
            <h2 className="filters-title">Filtres généraux</h2>

            {/* Marque */}
            <div className="filter-group">
              <label className="filter-label">Marque</label>
              <select
                className="filter-select form-select"
                value={filters.brand}
                onChange={e => onChange('brand', e.target.value)}
              >
                <option value="">Toutes</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            {/* Modèle */}
            <div className="filter-group">
              <label className="filter-label">Modèle</label>
              <select
                className="filter-select form-select"
                value={filters.model}
                onChange={e => onChange('model', e.target.value)}
                disabled={!filters.brand}
              >
                <option value="">Tous</option>
                {models.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            <button className="btn btn-outline-secondary w-100" onClick={reset}>
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Main Content: Liste des voitures */}
        <div className="col-lg-8 mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h1 className="page-title">Liste des voitures</h1>
          </div>

          <div className="table-container bg-white rounded shadow">
            <table className="table table-bordered table-striped">
              <thead className="thead-light">
                <tr>
                  {['Marque', 'Modèle', 'Année', 'Prix', 'Dispo', 'Actions'].map(h => (
                    <th key={h} className="table-header text-center">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cars.map(c => (
                  <tr key={c.id}>
                    <td>{c.brand.name}</td>
                    <td>{c.model.name}</td>
                    <td>{c.year}</td>
                    <td>{c.price}€</td>
                    <td>{c.available ? 'Oui' : 'Non'}</td>
                    <td className="text-center">
                      <div className="btn-group">
                        <button onClick={() => navigate(`/detail/${c.id}`)} className="btn btn-primary btn-sm">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button onClick={() => navigate(`/edit/${c.id}`)} className="btn btn-warning btn-sm">
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button onClick={() => handleDelete(c.id)} className="btn btn-danger btn-sm">
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {cars.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center">Aucune voiture trouvée.</td>
                  </tr>
                )}
              </tbody>
            </table>
            <button className="btn btn-success" onClick={() => navigate('/add')}>+ Ajouter</button>
          </div>
        </div>

        {/* Right Sidebar: année, prix, dispo */}
        <div className="col-lg-3 mb-4">
          <div className="filters p-4 bg-light rounded shadow">
            <h2 className="filters-title">Filtres avancés</h2>

            {/* Année */}
            <div className="filter-group">
              <label className="filter-label">Année (min / max)</label>
              <div className="d-flex gap-2">
                <input
                  type="number"
                  className="filter-input form-control"
                  placeholder="min"
                  value={filters.year_min}
                  onChange={e => onChange('year_min', e.target.value)}
                />
                <input
                  type="number"
                  className="filter-input form-control"
                  placeholder="max"
                  value={filters.year_max}
                  onChange={e => onChange('year_max', e.target.value)}
                />
              </div>
            </div>

            {/* Prix */}
            <div className="filter-group">
              <label className="filter-label">Prix (€) min / max</label>
              <div className="d-flex gap-2">
                <input
                  type="number"
                  className="filter-input form-control"
                  placeholder="min"
                  value={filters.price_min}
                  onChange={e => onChange('price_min', e.target.value)}
                />
                <input
                  type="number"
                  className="filter-input form-control"
                  placeholder="max"
                  value={filters.price_max}
                  onChange={e => onChange('price_max', e.target.value)}
                />
              </div>
            </div>

            {/* Disponibilité */}
            <div className="filter-group form-check">
              <input
                type="checkbox"
                className="form-check-input"
                checked={filters.available}
                onChange={e => onChange('available', e.target.checked)}
              />
              <label className="form-check-label">Disponibles seulement</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
