'use client'

import {useState} from "react";
import {Alert, Button, PasswordInput, TextInput} from "@mantine/core";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import {login} from "@/api/auth.api";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['me'] });
      router.push('/');
    },
    onError: (error) => setError(error.message),
  });

  const clickLogin = () => {
    mutation.mutate({ email, password });
  }

  return (
    <div>
      {mutation.isError && (
        <Alert color="red" title="Login failed">
          {error}
        </Alert>
      )}

      <TextInput
        value={email}
        onChange={(event) => setEmail(event.currentTarget.value)}
        placeholder={'email'}
      />

      <PasswordInput
        value={password}
        onChange={(event) => setPassword(event.currentTarget.value)}
      />

      <Button
        onClick={clickLogin}
        loading={mutation.isPending}
        disabled={mutation.isPending || mutation.isSuccess}
      >
        LOGIN
      </Button>

    </div>
  );
}