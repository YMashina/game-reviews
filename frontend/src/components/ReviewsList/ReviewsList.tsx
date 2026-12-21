'use client';

import type {ReviewsFilters, ReviewsResponse} from "../../../../shared/types/reviews.types";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getReviews} from "@/api/reviews.api";
import {Button, List, ListItem} from "@mantine/core";
import ReviewCard from "@/components/ReviewCard/ReviewCard";

type Props = {
  initialData: ReviewsResponse;
  filters?: ReviewsFilters;
};

const ReviewsList = ({initialData, filters}: Props) => {
  const {data, fetchNextPage, hasNextPage, isFetchingNextPage} =
    useInfiniteQuery({
      queryKey: ['reviews', filters],

      queryFn: ({pageParam}) =>
        getReviews({
          ...filters,
          cursor: pageParam ?? undefined,
        }),

      initialPageParam: null as string | null,

      getNextPageParam: (lastPage) =>
        lastPage.nextCursor ?? undefined,

      initialData: {
        pages: [initialData],
        pageParams: [null],
      },
    });
  const reviews = data.pages.flatMap(page => page.items);
  return <List>{reviews.map((review) => (
    <ListItem key={review.id}>
      <ReviewCard review={review}/>
    </ListItem>
  ))}
    {hasNextPage &&
        <Button loading={isFetchingNextPage} onClick={() => fetchNextPage()}>Load more</Button>
    }
  </List>;
}

export default ReviewsList;