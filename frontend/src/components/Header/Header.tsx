'use client'

import Link from 'next/link';
import styles from './Header.module.scss';
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getMe, logout} from "@/api/auth.api";
import {Alert, Button, LoadingOverlay} from "@mantine/core";

const Header = () => {
  const {data: user, isPending} = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['me'] });
    },
    onError: (error) => console.error(error),
  });

  const clickLogout = () => {
    logoutMutation.mutate();
  }

  return (
    <header>
      {logoutMutation.isError && (
        <Alert color="red" title="Logout failed">
          {logoutMutation.error.message}
        </Alert>
      )}
      <LoadingOverlay className={styles.loadingOverlay} visible={isPending} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/games">Games</Link>

        {!user ?
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </> :
          <>
            <Link href={`/users/${user.id}`}>{user.username}</Link>
            <Button
              onClick={clickLogout}
              loading={logoutMutation.isPending}
              disabled={logoutMutation.isPending || logoutMutation.isSuccess}
            >
              Logout
            </Button>
          </>
        }

      </nav>
    </header>
  );
}

export default Header;