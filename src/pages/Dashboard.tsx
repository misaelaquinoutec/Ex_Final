import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ItemCard } from '../components/ItemCard';
import type { ResourceItem } from '../components/ItemCard';
import { Navbar } from '../components/Navbar';
import { Pagination } from '../components/Pagination';

const API_URL = import.meta.env.VITE_API_URL;

interface PaginatedResponse {
  items: ResourceItem[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [data, setData] = useState<PaginatedResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const token = localStorage.getItem('token');
    axios
      .get<PaginatedResponse>(`${API_URL}/api/spaces`, {
        params: { page, size: 5 },
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (active) setData(res.data);
      })
      .catch((err) => {
        if (!active) return;
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login', { replace: true });
          return;
        }
        setError('No se pudo cargar el listado.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, navigate]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar title="Titulo" homePath="/obras" />

      <main className="mx-auto max-w-4xl px-6 py-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          Espacios de estudio
        </h1>

        {error && (
          <p role="alert" className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-10 text-center text-slate-600">Cargando...</p>
        ) : data ? (
          <>
            {data.items.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
                No hay registros disponibles.
              </p>
            ) : (
              <div className="space-y-3">
                {data.items.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            )}

            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              isEmpty={data.items.length === 0 || data.totalPages === 0}
              onPageChange={setPage}
            />
          </>
        ) : null}
      </main>
    </div>
  );
}