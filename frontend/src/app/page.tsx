import { List} from '@mantine/core';
import {getReviews} from "@/api/reviews.api";
import ReviewsList from "@/components/ReviewsList/ReviewsList";

export default async function Home() {
  const reviews = await getReviews();
  return (
    <div>
      <div>Latest reviews</div>
      <List>
        <ReviewsList initialData={reviews} />
      </List>
    </div>
  );
}