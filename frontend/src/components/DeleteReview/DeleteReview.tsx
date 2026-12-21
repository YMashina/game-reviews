'use client'

import {Alert, Button, Group, Modal, Text} from "@mantine/core";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getMe} from "@/api/auth.api";
import {useRouter} from "next/navigation";
import {deleteReview} from "@/api/reviews.api";
import {useDisclosure} from "@mantine/hooks";


const DeleteReview = ({reviewId, authorId}: { reviewId: number, authorId: number }) => {
  const {data: user} = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });
  const router = useRouter();
  const [opened, {toggle, close}] = useDisclosure(false);
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteReview,
    onSuccess: async () => {
      close();
      await queryClient.invalidateQueries({queryKey: ['reviews']});
      router.refresh();
    },
  });

  if (user?.id !== authorId) return null;

  const clickDelete = () => {
    deleteMutation.mutate(reviewId);
  }

  return (
    <>
      {deleteMutation.isError && (
        <Alert color="red" title="Deleting review failed">
          {deleteMutation.error?.message}
        </Alert>
      )}
      <Modal
        opened={opened}
        withCloseButton
        onClose={close}
        centered
      >
        <Text>
          You sure you want to delete your review?
        </Text>

        <Group>
          <Button onClick={clickDelete} loading={deleteMutation.isPending}>Yes</Button>
          <Button onClick={close}>Cancel</Button>
        </Group>
      </Modal>
      <Button variant="light" color="red" onClick={toggle}>Delete</Button>
    </>
  );
}

export default DeleteReview;