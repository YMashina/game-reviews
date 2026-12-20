'use client'

import {useState} from "react";
import {Alert, Button, PasswordInput, TextInput} from "@mantine/core";
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import {register} from "@/api/auth.api";

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: () => router.push('/login'),
  });

  const clickRegister = () => {
    mutation.mutate({ email, password, username });
  }

  return (
    <div>
      {mutation.isError && (
        <Alert color="red" title="Registration failed">
          {mutation.error?.message}
        </Alert>
      )}

      <TextInput
        value={email}
        label={'email'}
        onChange={(event) => setEmail(event.currentTarget.value)}
        placeholder={'email'}
      />

      <TextInput
        value={username}
        label={'username'}
        onChange={(event) => setUsername(event.currentTarget.value)}
        placeholder={'username'}
      />

      <PasswordInput
        label={'password'}
        value={password}
        onChange={(event) => setPassword(event.currentTarget.value)}
      />

      <Button onClick={clickRegister} loading={mutation.isPending}>REGISTER</Button>

    </div>
  );
}