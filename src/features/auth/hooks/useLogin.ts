'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';

function pathAfterLogin(from: string | null): string {
  if (from == null || from === '') return '/';
  let decoded: string;
  try {
    decoded = decodeURIComponent(from.trim());
  } catch {
    return '/';
  }
  if (decoded === '') return '/';
  if (!decoded.startsWith('/') || decoded.startsWith('//')) return '/';
  if (decoded.includes('://')) return '/';
  return decoded;
}

import { toast } from 'sonner';
import { login } from '../api/login';
import type { LoginResponse } from '../types';
import { setAccessTokenCookie } from '../utils/authCookies';
import { useAuthStore } from '../store/authStore';
import { useCart } from '@/features/cart/hooks/useCart';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

export function useLogin() {
  const router = useRouter();
  const { resetCart } = useCart();
  const { resetWishlist } = useWishlist();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onEmailChange: React.ChangeEventHandler<HTMLInputElement> = (e) => setEmail(e.target.value);
  const onPasswordChange: React.ChangeEventHandler<HTMLInputElement> = (e) =>
    setPassword(e.target.value);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await login({ email, password });
      console.log('[login] response', res.data);

      const data: LoginResponse = res.data;
      const token = data?.access_token;

      if (token) {
        setAccessTokenCookie(token, data.expires_in);
        useAuthStore.getState().setAccessToken(token);
        toast.success('Logged in successfully');
        resetCart();
        resetWishlist();
        const next = pathAfterLogin(searchParams.get('from'));
        router.replace(next);
        return;
      }

      toast.error('Login failed');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.log('[login] error', err.response?.status, err.response?.data);
        const message =
          (err.response?.data as { message?: string } | undefined)?.message ??
          err.message ??
          'Login failed';
        toast.error(message);
        return;
      }

      console.log('[login] error', err);
      toast.error('Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    emailInputProps: {
      value: email,
      onChange: onEmailChange,
      name: 'email',
    },
    passwordInputProps: {
      value: password,
      onChange: onPasswordChange,
      name: 'password',
    },
    onSubmit,
    submitting,
  };
}
