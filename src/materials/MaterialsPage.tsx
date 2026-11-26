import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ItemCard } from '../components/ItemCard';
import { Navbar } from '../components/Navbar';
import { Pagination } from '../components/Pagination';
import type { ApiErrorResponse, Material, PaginatedResponse } from '../types/api';
import { api } from '../utils/api';
import { removeToken } from '../utils/auth';

const PAGE_SIZE = 5;

export function MaterialsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = searchParams.get('page');
  const parsedPage = rawPage ? Number(rawPage) : 1;
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const [result, setResult] = useState<{
    page: number;
    data: PaginatedResponse<Material> | null;
    error: string;
  }>({
    page: 0,
    data: null,
    error: '',
  });

  const loading = result.page !== page;
  const data = loading ? null : result.data;
  const error = loading ? '' : result.error;

  function handlePageChange(nextPage: number) {
    setSearchParams({ page: String(nextPage) });
  }

  useEffect(() => {
    let active = true;

    api
      .get<PaginatedResponse<Material>>('/materials', {
        params: { page, size: PAGE_SIZE },
      })
      .then((res) => {
        if (active) {
          setResult({ page, data: res.data, error: '' });
        }
      })
      .catch((err) => {
        if (!active) return;
        if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.status === 401) {
          removeToken();
          navigate('/login', { replace: true });
          return;
        }
        const message = axios.isAxiosError<ApiErrorResponse>(err)
          ? err.response?.data?.message || 'No se pudo cargar el catálogo de materiales.'
          : 'No se pudo cargar el catálogo de materiales.';
        setResult({ page, data: null, error: message });
      });

    return () => {
      active = false;
    };
  }, [page, navigate]);

  return (
    <></>
  );
}
