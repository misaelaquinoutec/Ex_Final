import axios from 'axios';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import type { ApiErrorResponse, CreateLoanRequest, Loan, Material } from '../types/api';
import { api } from '../utils/api';
import { removeToken } from '../utils/auth';

export function MaterialDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <MaterialDetailContent key={id ?? ''} currentId={id ?? ''} />;
}

function MaterialDetailContent({ currentId }: { currentId: string }) {
  const navigate = useNavigate();

  const [state, setState] = useState<{
    id: string;
    material: Material | null;
    error: string;
    notFound: boolean;
  }>({
    id: '',
    material: null,
    error: '',
    notFound: false,
  });

  const [daysInput, setDaysInput] = useState('3');
  const [daysError, setDaysError] = useState('');
  const [loanError, setLoanError] = useState('');
  const [createdLoan, setCreatedLoan] = useState<Loan | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loading = state.id !== currentId;
  const material = loading ? null : state.material;
  const error = loading ? '' : state.error;
  const notFound = loading ? false : state.notFound;

  async function refreshMaterial(materialId: string) {
    try {
      const res = await api.get<Material>(`/materials/${materialId}`);
      setState({ id: materialId, material: res.data, error: '', notFound: false });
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
      .get<Material>(`/materials/${currentId}`)
      .then((res) => {
        if (active) {
          setState({ id: currentId, material: res.data, error: '', notFound: false });
        }
      })
      .catch((err) => {
        if (!active) return;
        if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.status === 401) {
          removeToken();
          navigate('/login', { replace: true });
          return;
        }
        if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.status === 404) {
          setState({
            id: currentId,
            material: null,
            error: err.response.data?.message || 'El material solicitado no existe.',
            notFound: true,
          });
          return;
        }
        const message = axios.isAxiosError<ApiErrorResponse>(err)
          ? err.response?.data?.message || 'No se pudo cargar el detalle del material.'
          : 'No se pudo cargar el detalle del material.';
        setState({ id: currentId, material: null, error: message, notFound: false });
      });

    return () => {
      active = false;
    };
  }, [currentId, navigate]);

  async function handleLoanSubmit(e: FormEvent) {
    e.preventDefault();
    setDaysError('');
    setLoanError('');
    setCreatedLoan(null);

    const trimmed = daysInput.trim();
    const parsedDays = Number(trimmed);
    if (!trimmed || !Number.isInteger(parsedDays) || parsedDays < 1 || parsedDays > 7) {
      setDaysError('Los días de préstamo deben ser un número entero entre 1 y 7.');
      return;
    }

    const payload: CreateLoanRequest = { days: parsedDays };
    setSubmitting(true);
    try {
      const res = await api.post<Loan>(`/materials/${currentId}/loans`, payload);
      setCreatedLoan(res.data);
      await refreshMaterial(currentId);
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const status = err.response?.status;
        const code = err.response?.data?.code;
        if (status === 401) {
          removeToken();
          navigate('/login', { replace: true });
          return;
        }
        if (status === 409 || code === 'NO_COPIES') {
          setLoanError(
            err.response?.data?.message ||
              'El material ya no tiene ejemplares disponibles.'
          );
          await refreshMaterial(currentId);
          return;
        }
        if (status === 404 || code === 'NOT_FOUND') {
          setLoanError(err.response?.data?.message || 'El material no existe.');
          return;
        }
        setLoanError(
          err.response?.data?.message ||
            err.response?.data?.error ||
            'No se pudo registrar el préstamo.'
        );
      } else {
        setLoanError('Ocurrió un error inesperado al solicitar el préstamo.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
    </>
  );
}
