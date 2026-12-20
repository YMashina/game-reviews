'use client'

import {useState} from "react";
import {Alert, Button, PasswordInput, TextInput} from "@mantine/core";
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import {login} from "@/api/auth.api";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: () => router.push('/'),
    onError: (error) => setError(error.message),
  });

  const clickLogin = () => {
    mutation.mutate({ email, password });
  }

  return (
    <div>
      {mutation.isError && (
        <Alert color="red" title="Search failed">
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

      <Button onClick={clickLogin} loading={mutation.isPending}>LOGIN</Button>

    </div>
  );
}