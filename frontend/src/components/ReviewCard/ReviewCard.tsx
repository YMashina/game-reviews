import styles from './ReviewCard.module.scss';
import {Badge, Card, Group, Title, Image, Text} from "@mantine/core";
import {ReviewInfo} from "../../../../shared/types/reviews.types";

const ReviewCard = ({review}: {review: ReviewInfo}) => {
  return (
    <Card shadow="sm" padding="lg" withBorder>
      <Image src={review.game.coverUrl} w={300} />
      <Group>
        <Title order={3}>
          {review.game.title}
        </Title>
        <Badge>Rating: {review.rating}</Badge>
      </Group>

      <Text>{review.text}</Text>
      <Text>
        Author: {review.author.username}
      </Text>
    </Card>
  );
}

export default ReviewCard;