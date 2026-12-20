import {Group, List, ListItem} from '@mantine/core';
import {getReviews} from "@/api/reviews.api";
import ReviewCard from "@/components/ReviewCard/ReviewCard";

export default async function Home() {
  const reviews = await getReviews();
  return (
    <div>
      <div>Latest reviews</div>
      <List>
        {reviews.items.map((review) =>
          (
            <ListItem key={review.id}> <ReviewCard review={review}/></ListItem>

          ))}
      </List>
    </div>
  );
}