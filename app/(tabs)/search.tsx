import { SearchIcon } from "@/constants/icons";
import API from "@/services/api";
import { IApirespons, IPost } from "@/types";
import { useQuery } from "@tanstack/react-query";
import {
  FlatList,
  View,
  Image,
  Dimensions,
  Pressable,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SCREEN_WIDTH = Dimensions.get("window").width;
const ITEM_SIZE = SCREEN_WIDTH / 3;

export default function ExploreGrid() {
  const { data: posts } = useQuery({
    queryKey: ["reels"],
    queryFn: async () => {
      const res = await API.get<IApirespons<IPost[]>>("/posts");
      return res.data;
    },
  });

  const renderItem = ({ item }: { item: IPost }) => (
    <Pressable
      style={{
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        padding: 1,
      }}
      onPress={() => {}}
    >
      <Image
        source={{
          uri: `https://picsum.photos/seed/${item.id}/400/400`,
        }}
        style={{ width: "100%", height: "100%" }}
        resizeMode="cover"
      />
    </Pressable>
  );

  return (
    <FlatList
      data={posts?.posts}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ backgroundColor: "white" }}
      ListHeaderComponent={() => (
        <SafeAreaView className="flex-1 bg-white p-[0_10px]">
          <View className="bg-gray-200 h-[38px] px-4 rounded-xl flex-row items-center">
            <SearchIcon color="gray" size={18} />
            <TextInput
              className="flex-1 ml-2 text-[16px]"
              placeholder="Search"
              placeholderTextColor="#8e8e8e"
              cursorColor="#000"
            />
          </View>
        </SafeAreaView>
      )}
    />
  );
}
