import styles from './ReviewCard.module.scss';
import {Badge, Card, Group, Title, Image, Text} from "@mantine/core";
import type {ReviewInfo} from "../../../../shared/types/reviews.types";
import Link from 'next/link';
import UpdateReviewForm from "@/components/UpdateReviewForm/UpdateReviewForm";
import DeleteReview from "@/components/DeleteReview/DeleteReview";

const ReviewCard = ({review}: { review: ReviewInfo }) => {
  return (
    <Card shadow="sm" padding="lg" withBorder>
      <UpdateReviewForm authorId={review.authorId} reviewId={review.id} reviewToUpdate={review}/>
      <DeleteReview reviewId={review.id} authorId={review.authorId}/>
      <Image src={review.game.coverUrl} w={300} alt={review.game.title} fit={'contain'}/>
      <Group>
        <Link href={`/games/${review.game.apiId}`}>
          <Title order={3}>
            {review.game.title}
          </Title>
        </Link>
        <Badge>Rating: {review.rating}</Badge>
      </Group>

      <Text>{review.text}</Text>
      <Link href={`/users/${review.author.id}`}>
        <Text>
          Author: {review.author.username}
        </Text>
      </Link>

    </Card>
  );
}

export default ReviewCard;