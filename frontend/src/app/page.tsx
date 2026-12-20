import {Group} from '@mantine/core';
import {getReviews} from "@/api/reviews.api";
import ReviewCard from "@/components/ReviewCard/ReviewCard";

export default async function Home() {
  const reviews = await getReviews();
  return (
    <Group>
      {reviews.items.map((review) =>
        (
          <ReviewCard key={review.id} review={review}/>
        ))}
    </Group>
  );
}