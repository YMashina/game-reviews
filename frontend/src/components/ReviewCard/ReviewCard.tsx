import {Badge, Card, Group, Title, Image, Text} from "@mantine/core";
import type {ReviewInfo} from "../../../../shared/types/reviews.types";
import Link from 'next/link';
import UpdateReviewForm from "@/components/UpdateReviewForm/UpdateReviewForm";
import DeleteReview from "@/components/DeleteReview/DeleteReview";

const ReviewCard = ({review}: { review: ReviewInfo }) => {
  return (
    <Card shadow="sm" padding="lg" withBorder maw={'300'}>
      <UpdateReviewForm authorId={review.authorId} reviewId={review.id} reviewToUpdate={review}/>
      <DeleteReview reviewId={review.id} authorId={review.authorId}/>
      <Image src={review.game.coverUrl} w="100%" h={200} alt={review.game.title} fit={'contain'}/>
      <Group>
        <Link href={`/games/${review.game.apiId}`}>
          <Title order={3}>
            {review.game.title}
          </Title>
        </Link>
        <Badge>Rating: {review.rating}</Badge>
      </Group>

      <Text style={{overflowWrap: 'anywhere'}}>{review.text}</Text>
      <Link href={`/users/${review.author.id}`}>
        <Text>
          Author: {review.author.username}
        </Text>
      </Link>
      <Text size="sm" c="dimmed">
        Created: {new Date(review.createdAt).toLocaleString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })}
      </Text>
      {review.updatedAt && review.updatedAt !== review.createdAt &&
          <Text size="sm" c="dimmed">
              Updated: {new Date(review.updatedAt).toLocaleString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
          </Text>}

    </Card>
  );
}

export default ReviewCard;