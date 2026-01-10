import { Dimensions, FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";
import API from "@/services/api";
import { IApirespons, IPost } from "@/types";

import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import ReelsCard from "@/components/ReelsCard";

const Reels = () => {
  const tabBarHeight = useBottomTabBarHeight();
  const { height } = Dimensions.get("window");

  const ITEM_HEIGHT = height - tabBarHeight;

  const { data: posts } = useQuery({
    queryKey: ["reels"],
    queryFn: async () => {
      const res = await API.get<IApirespons<IPost[]>>("/posts");
      return res.data;
    },
  });

  return (
    <FlatList
      data={posts?.posts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ReelsCard post={item} />}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      getItemLayout={(_, index) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index,
      })}
      initialNumToRender={1}
      maxToRenderPerBatch={1}
      removeClippedSubviews
    />
  );
};

export default Reels;
