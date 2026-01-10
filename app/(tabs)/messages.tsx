import { EditIcon, VideoIcon } from "@/constants/icons";
import API from "@/services/api";
import { IApirespons, IUser } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { View, Text, ScrollView, FlatList, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const messages = () => {
  const { data: users } = useQuery({
    queryFn: async () => {
      const res = await API.get<IApirespons<IUser[]>>("/users");
      return res.data;
    },
    queryKey: ["users"],
  });

  return (
    <SafeAreaView>
      <View className="p-[0_20px]">
        <FlatList
          data={users?.users}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="mb-[30px]">
              <View className="flex-row items-center gap-3">
                <Image
                  source={{
                    uri: item.image,
                  }}
                  className="w-[50px] h-[50px] rounded-full"
                />
                <View className="flex-row flex-1 justify-between">
                  <View>
                    <Text className="text-[16px] font-bold text-[#262626]">
                      {item.lastName} {item.firstName}
                    </Text>
                    <Text className="text-[14px] font-semibold text-[#262626]">
                      {item.phone}
                    </Text>
                  </View>
                  <VideoIcon />
                </View>
              </View>
            </View>
          )}
          ListHeaderComponent={() => (
            <ScrollView>
              <View className="mb-10 flex-row items-center justify-between">
                <EditIcon />
                <Text className="text-[28px] font-bold text-[#262626]">
                  User_1
                </Text>
                <View></View>
              </View>
              <View>
                <Text className="text-[18px] mb-3 font-bold">message</Text>
              </View>
            </ScrollView>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default messages;
