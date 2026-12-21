'use client'

import {useDisclosure} from '@mantine/hooks';
import {Modal, Button, NumberInput, Textarea, Alert} from '@mantine/core';
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import { updateReview} from "@/api/reviews.api";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {getMe} from "@/api/auth.api";
import type {UpdateReviewData} from "../../../../shared/types/reviews.types";

const UpdateReviewForm = ({authorId, reviewId, reviewToUpdate}: {
  authorId: number,
  reviewId: number,
  reviewToUpdate: UpdateReviewData
}) => {
  const [opened, {open, close}] = useDisclosure(false);
  const [rating, setRating] = useState(reviewToUpdate.rating || 1);
  const [reviewText, setReviewText] = useState(reviewToUpdate.text || '');
  const router = useRouter();
  const queryClient = useQueryClient();
  const {data: user} = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const handleOpen = () => {
    setRating(reviewToUpdate.rating ?? 1);
    setReviewText(reviewToUpdate.text ?? '');
    open();
  };

  const mutationEditReview = useMutation({
    mutationFn: (data: UpdateReviewData) =>
      updateReview(data, reviewId),
    onSuccess: async () => {
      close();
      await queryClient.invalidateQueries({ queryKey: ['reviews'] });
      router.refresh();
    },
  });

  if (user?.id !== authorId) return null;

  const clickEdit = () => {
    if (Number.isInteger(rating) && rating >= 1 && rating <= 10 && reviewText.trim()) {
      mutationEditReview.mutate({rating, text: reviewText})
    }
  }

  return (
    <>
      <Modal opened={opened} onClose={close} title="Updating review">
        {mutationEditReview.isError && (
          <Alert color="red" title="Updating review failed">
            {mutationEditReview.error?.message}
          </Alert>
        )}
        <div>
          <NumberInput
            label="Rating"
            placeholder="from 1 to 10"
            allowDecimal={false}
            value={rating}
            min={1}
            max={10}
            onChange={(value) => setRating(parseInt(value.toString()))}
          />
          <Textarea
            label="Create a review for this game!"
            placeholder="Your review"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
          <Button
            onClick={clickEdit}
            loading={mutationEditReview.isPending}
            disabled={mutationEditReview.isPending || !reviewText.trim()}
          >
            Update review
          </Button>
        </div>

      </Modal>

      <Button onClick={handleOpen}>
        Edit
      </Button>
    </>
  );
}

export default UpdateReviewForm;