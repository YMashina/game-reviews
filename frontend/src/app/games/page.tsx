'use client'
import {useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import {Card, Group, Title, Text, Image, List, ListItem, TextInput, Alert} from "@mantine/core";
import {searchGames} from "@/api/games.api";
import Link from "next/link";
import { useDebouncedValue } from '@mantine/hooks';

export default function Games() {
  const [input, setInput] = useState('');
  const [query] = useDebouncedValue(input.trim(), 500);
  const { data, isFetching, isError, error } = useQuery({
    queryKey: ['games', query],
    queryFn: () => searchGames(query),
    enabled: query.length >= 2,
  });
  console.log({data})

  return (
    <div>
      {isError && (
        <Alert color="red" title="Search failed">
          {error?.message}
        </Alert>
      )}
      <TextInput
        label="Search games!"
        value={input}
        onChange={(event) => setInput(event.currentTarget.value)}
        loading={isFetching}
      />
      <List>
        {data?.map(game => (
          <ListItem key={game.apiId}>
            <Link href={`/games/${game.apiId}`}>
              <Card withBorder>
                <Image src={game.coverUrl} h={200} alt={game.title}/>
                <Title order={3}>{game.title}</Title>
              </Card>
            </Link>

          </ListItem>
        ))}
      </List>
    </div>
  );
}