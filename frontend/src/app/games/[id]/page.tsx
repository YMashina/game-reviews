import {Card, Group, Title, Text, Image} from "@mantine/core";
import ReviewCard from "@/components/ReviewCard/ReviewCard";
import {getGameById} from "@/api/games.api";
import {getReviews} from "@/api/reviews.api";

export default async function GamePage({
                                         params,
                                       }: {
  params: Promise<{ id: string }>;
}) {
  const {id} = await params;
  const apiId = Number(id);
  const gameInfo = await getGameById(apiId);
  const reviews = await getReviews({apiId});
  return (
    <Group>
      <Card>
        <Group>
          <Image alt={gameInfo.title} src={gameInfo.coverUrl} fit={'contain'}/>
          <Title order={3}>{gameInfo.title}</Title>
          <Text>{gameInfo.description}</Text>
        </Group>

      </Card>
      {reviews.items.map((review) =>
        (
          <ReviewCard key={review.id} review={review}/>
        ))}
    </Group>
  );
}