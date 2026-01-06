import { Posts, Stories } from "@/constants";
import { FlatList, Text, View, Image, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  CommentIcon,
  DotIcon,
  InstagramIcon,
  LikeIcon,
  MessangerIcon,
  SaveIcon,
  ShareIcon,
} from "@/constants/icons";

export default function Index() {
  return (
    <ScrollView className="bg-white flex-1">
      <View className="p-[0_20px] flex-row items-center justify-between mb-5">
        <InstagramIcon />

        <MessangerIcon />
      </View>

      <View className="border-b-[0.2px] pb-5 mb-5 border-b-[#121212]">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          data={Stories}
          keyExtractor={(item) => item.id.toString()}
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
                <View className="bg-[#D75353] border-[2px] border-white w-[82px] h-[82px] rounded-full justify-center items-center"></View>
              </LinearGradient>

              <Text
                className="text-[12px] mt-1 text-[#262626] text-center w-20"
                numberOfLines={1}
              >
                {item.userName}
              </Text>
            </View>
          )}
        />
      </View>

      <View>
        <FlatList
          data={Posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View key={item.id} className="flex-1 mb-[20px]">
              <View className="p-[0_13px] mb-3 flex-row items-center gap-4">
                <View className="w-[30px] h-[30px] bg-[#D75353] rounded-full"></View>
                <View className="flex-row items-center flex-1 justify-between">
                  <Text>{item.userName}</Text>
                  <DotIcon />
                </View>
              </View>
              <View className="w-full bg-[#D75353] h-[500px] mb-2"></View>
              <View className="p-[0_10px]">
                <View className="flex-row justify-between mb-4">
                  <View className="flex-row gap-[10px]">
                    <LikeIcon />
                    <CommentIcon />
                    <ShareIcon />
                  </View>
                  <View>
                    <SaveIcon />
                  </View>
                </View>
                <View>
                  <Text className="text-[16px] font-bold text-[#262626] mb-2">
                    1,234 likes
                  </Text>
                  <Text>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quasi saepe, laudantium ab voluptas minima consectetur.
                  </Text>
                </View>
              </View>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
}
