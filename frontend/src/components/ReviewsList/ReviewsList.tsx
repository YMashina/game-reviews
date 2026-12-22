'use client';

import type {ReviewsFilters, ReviewsResponse} from "../../../../shared/types/reviews.types";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getReviews} from "@/api/reviews.api";
import {Button, Grid, List, ListItem, SegmentedControl} from "@mantine/core";
import ReviewCard from "@/components/ReviewCard/ReviewCard";
import {useReviewViewStore} from "@/stores/reviewView.store";

type Props = {
  initialData: ReviewsResponse;
  filters?: ReviewsFilters;
};

const ReviewsList = ({initialData, filters}: Props) => {
  const mode = useReviewViewStore(state => state.mode);
  const setMode = useReviewViewStore(state => state.setMode);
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

  return (<>
    <div>
      <SegmentedControl
        value={mode}
        onChange={(value) => setMode(value as 'grid' | 'list')}
        data={[
          {label: 'Grid', value: 'grid'},
          {label: 'List', value: 'list'},
        ]}
      />
    </div>

    {mode === 'list' &&
        <List>{reviews.map((review) => (
          <ListItem key={review.id}>
            <ReviewCard review={review}/>
          </ListItem>
        ))}
          {hasNextPage &&
              <Button loading={isFetchingNextPage} onClick={() => fetchNextPage()}>Load more</Button>
          }
        </List>}
    {mode === 'grid' &&
        <Grid>{reviews.map((review) => (
          <div key={review.id}>
            <ReviewCard review={review}/>
          </div>
        ))}
          {hasNextPage &&
              <Button loading={isFetchingNextPage} onClick={() => fetchNextPage()}>Load more</Button>
          }
        </Grid>}

  </>);

}

export default ReviewsList;