import {
  AtIcon,
  ListIcon,
  PersonIcon,
  PlusIcon,
  PostIcon,
  Reelscon,
  ReelsFillIcon,
  RoundIcon,
} from "@/constants/icons";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  return (
    <ScrollView>
      <SafeAreaView>
        <View className="p-[0_20px]">
          <View className="mb-[50px] flex-row justify-between items-center">
            <PlusIcon />
            <View>
              <Text className="text-[28px] font-bold text-[#262626]">
                User_1
              </Text>
            </View>
            <View className="flex-row items-center gap-5">
              <AtIcon />
              <ListIcon />
            </View>
          </View>
          <View>
            <View className="flex-row items-center gap-5 mb-5">
              <View className="w-[100px] h-[100px]">
                <Image
                  source={{
                    uri: "https://picsum.photos/seed/123/1080/1920",
                  }}
                  className="w-[100px] h-[100px] rounded-full"
                />
              </View>
              <View className="flex-1">
                <Text className="mb-2 text-[14px] font-extrabold text-[#262626]">
                  User_1
                </Text>
                <View className="flex-row justify-between pr-4">
                  <View>
                    <Text className="text-[18px] font-bold text-[#262626]">
                      900
                    </Text>
                    <Text className="text-[14px] font-medium text-[#262626]">
                      Posts
                    </Text>
                  </View>
                  <View>
                    <Text className="text-[18px] font-bold text-[#262626]">
                      100k
                    </Text>
                    <Text className="text-[14px] font-medium text-[#262626]">
                      Subscribers
                    </Text>
                  </View>
                  <View>
                    <Text className="text-[18px] font-bold text-[#262626]">
                      13
                    </Text>
                    <Text className="text-[14px] font-medium text-[#262626]">
                      Friends
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View className="mb-10">
              <TouchableOpacity className="p-[10px] bg-gray-400 w-full rounded-lg">
                <Text className="text-center text-white">Edit profile</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row flex-1 justify-between border-b border-b-gray-300 pb-5 mb-5">
              <View>
                <PostIcon size={30} color="" />
              </View>
              <View>
                <Reelscon size={30} />
              </View>
              <View>
                <RoundIcon size={30} />
              </View>
              <View>
                <PersonIcon size={30} />
              </View>
            </View>
          </View>
          <View></View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default profile;
