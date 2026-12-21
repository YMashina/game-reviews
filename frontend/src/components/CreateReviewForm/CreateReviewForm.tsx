'use client'

import {useDisclosure} from '@mantine/hooks';
import {Modal, Button, TextInput, NumberInput, Textarea, Alert} from '@mantine/core';
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createReview} from "@/api/reviews.api";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {getMe} from "@/api/auth.api";

const CreateReviewForm = ({ apiId }: { apiId: number }) => {
  const [opened, {open, close}] = useDisclosure(false);
  const [rating, setRating] = useState(1);
  const [review, setReview] = useState('');
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });

  const mutationCreateReview = useMutation({
    mutationFn: createReview,
    onSuccess: async () => {
      close();
      setRating(1);
      setReview('');
      await queryClient.invalidateQueries({ queryKey: ['reviews'] });
      router.refresh();
    },
  });

  if (!user) return null;

  const clickPost = () => {
    if (Number.isInteger(rating) && rating >= 1 && rating <=10 && review.trim()){
      mutationCreateReview.mutate({rating, apiId, text: review})
    }
  }

  return (
    <>
      <Modal opened={opened} onClose={close} title="Create review">
        {mutationCreateReview.isError && (
          <Alert color="red" title="Posting review failed">
            {mutationCreateReview.error?.message}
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
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
          <Button
            onClick={clickPost}
            loading={mutationCreateReview.isPending}
            disabled={mutationCreateReview.isPending || !review.trim()}
          >
            Post review
          </Button>
        </div>

      </Modal>

      <Button onClick={open} w={300} h={150}>
        Create a review
      </Button>
    </>
  );
}

export default CreateReviewForm;