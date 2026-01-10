import { FlatList, Text, View, Image, RefreshControl } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { InstagramIcon, MessangerIcon } from "@/constants/icons";
import { useQuery } from "@tanstack/react-query";
import API from "@/services/api";
import { IApirespons, IPost } from "@/types";
import { SafeAreaView } from "react-native-safe-area-context";
import PostCard from "@/components/PostCard";

export default function Index() {
  const {
    data: posts,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryFn: async () => {
      const res = await API.get<IApirespons<IPost[]>>("/posts");
      return res.data;
    },
    queryKey: ["posts"],
  });

  return (
    <View className="bg-white flex-1">
      <FlatList
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        data={posts?.posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={() => (
          <SafeAreaView style={{ backgroundColor: "white" }}>
            <View>
              <View className="p-[0_20px] mb-5 flex-row items-center justify-between">
                <InstagramIcon />

                <MessangerIcon />
              </View>

              <View className="mb-5">
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 15 }}
                  data={posts?.posts}
                  keyExtractor={(post) => post?.id.toString()}
                  renderItem={({ item }) => (
                    <View className="items-center mr-4">
                      <LinearGradient
                        colors={["#DE0046", "#F7A34B"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                          width: 90,
                          height: 90,
                          borderRadius: 44,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          className="w-[90%] h-[90%] border-4 border-white rounded-full"
                          source={{
                            uri: `https://picsum.photos/id/${
                              item.id + 10
                            }/400/300`,
                          }}
                        />
                      </LinearGradient>
                      <Text>{item.title.split(" ")[2]}</Text>
                    </View>
                  )}
                  ListEmptyComponent={() => (
                    <View className="w-[90px] h-[90px] bg-gray-300 animate-pulse"></View>
                  )}
                />
              </View>
            </View>
          </SafeAreaView>
        )}
        ListEmptyComponent={() =>
          isLoading ? (
            <View className="w-full h-[500px] bg-gray-300 mb-2"></View>
          ) : (
            <Text>Hech qanday post topilmadi</Text>
          )
        }
      />
    </View>
  );
}
