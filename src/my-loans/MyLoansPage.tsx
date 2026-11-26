import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import type { ApiErrorResponse, Loan } from '../types/api';
import { api } from '../utils/api';
import { removeToken } from '../utils/auth';

export function MyLoansPage() {
  const navigate = useNavigate();

  const [loadVersion, setLoadVersion] = useState(1);
  const [state, setState] = useState<{
    version: number;
    loans: Loan[];
    error: string;
  }>({
    version: 0,
    loans: [],
    error: '',
  });

  const [returningId, setReturningId] = useState<number | null>(null);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const loading = state.version !== loadVersion;
  const loans = loading ? [] : state.loans;
  const loadError = loading ? '' : state.error;

  async function refreshL() {
    try {
      const res = await api.get<Loan[]>('/me/loans');
      setState((prev) => ({
        version: prev.version,
        loans: res.data,
        error: '',
      }));
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.status === 401) {
        removeToken();
        navigate('/login', { replace: true });
      }
    }
  }

  useEffect(() => {
    let active = true;

    api
      .get<Loan[]>('/me/loans')
      .then((res) => {
        if (active) {
          setState({ version: loadVersion, loans: res.data, error: '' });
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
          ? err.response?.data?.message || 'No se pudieron cargar tus préstamos.'
          : 'No se pudieron cargar tus préstamos.';
        setState({ version: loadVersion, loans: [], error: message });
      });

    return () => {
      active = false;
    };
  }, [loadVersion, navigate]);

  async function handleLoan(loan: Loan) {
    setActionError('');
    setActionSuccess('');
    setReturningId(loan.id);

    try {
      const res = await api.patch<Loan>(`/loans/${loan.id}/return`);
      setState((prev) => ({
        ...prev,
        loans: prev.loans.map((item) => (item.id === loan.id ? res.data : item)),
      }));
      setActionSuccess(`Préstamo de «${res.data.resourceName}» devuelto correctamente.`);
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const status = err.response?.status;
        const code = err.response?.data?.code;
        if (status === 401) {
          removeToken();
          navigate('/login', { replace: true });
          return;
        }
        if (status === 409 || code === 'INVALID_STATE') {
          setActionError(
            err.response?.data?.message || 'El préstamo ya no tiene ejemplares siponibles.'
          );
          await refreshL();
          return;
        }
        if (status === 404 || code === 'NOT_FOUND') {
          setActionError(
            err.response?.data?.message || 'El préstamo no fue encontrado.'
          );
          await refreshL();
          return;
        }
        setActionError(
          err.response?.data?.message ||
            err.response?.data?.error ||
            'No se pudo devolver el préstamo.'
        );
      } else {
        setActionError('Ocurrió un error inesperado al devolver el préstamo.');
      }
    } finally {
      setReturningId(null);
    }
  }

  const activeCount = loans.filter((loan) => loan.status === 'ACTIVE').length;

  return (
    <></>
  );
}
