'use client';

import {useQuery} from "@tanstack/react-query";
import {getMe} from "@/api/auth.api";
import {getReviews} from "@/api/reviews.api";
import UpdateReviewForm from "@/components/UpdateReviewForm/UpdateReviewForm";
import DeleteReview from "@/components/DeleteReview/DeleteReview";
import CreateReviewForm from "@/components/CreateReviewForm/CreateReviewForm";

const GameReviewActions = ({ apiId }: { apiId: number }) => {
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const { data, isSuccess } = useQuery({
    queryKey: ['reviews', 'own', apiId, user?.id],
    queryFn: () => getReviews({
      apiId,
      authorId: user?.id,
      limit: 1,
    }),
    enabled: !!user,
  });

  if (!user || !isSuccess) return null;

  const ownReview = data.items[0];

  return ownReview ? (
    <>
      <UpdateReviewForm
        authorId={user.id}
        reviewId={ownReview.id}
        reviewToUpdate={ownReview}
      />
      <DeleteReview
        reviewId={ownReview.id}
        authorId={user.id}
      />
    </>
  ) : (
    <CreateReviewForm apiId={apiId} />
  );
};

export default GameReviewActions;