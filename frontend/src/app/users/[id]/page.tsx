import {getUserById} from "@/api/users.api";
import {getReviews} from "@/api/reviews.api";
import {Group, Title, List, Text, ListItem} from "@mantine/core";
import ReviewCard from "@/components/ReviewCard/ReviewCard";
import {notFound} from "next/navigation";
import ReviewsList from "@/components/ReviewsList/ReviewsList";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function UserPage({params}: Props) {
  const {id} = await params;
  const userId = Number(id);
  const userInfo = await getUserById(userId);
  const reviews = await getReviews({authorId: userId});

  if (!userInfo) {
    notFound();
  }

  return <div>
    <Title order={3}>{userInfo.username}</Title>

    <Text>{userInfo.username + '\'s reviews:'}</Text>
    <List>

      <ReviewsList
        initialData={reviews}
        filters={{ authorId: userId }}
      />
    </List>
  </div>;

}