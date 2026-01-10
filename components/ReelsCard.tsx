import { View, Text, Image, Dimensions, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import {
  CommentIcon,
  DotIcon,
  LikeIcon,
  SaveIcon,
  ShareIcon,
} from "@/constants/icons";
import { IPost } from "@/types";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

const ReelsCard = ({ post }: { post: IPost }) => {
  const [openBody, setOpenBody] = useState<boolean>(false);

  const tabBarHeight = useBottomTabBarHeight();
  const { height } = Dimensions.get("window");

  const ITEM_HEIGHT = height - tabBarHeight;

  return (
    <View
      className={`relative w-full`}
      style={{
        height: ITEM_HEIGHT,
      }}
    >
      <Image
        source={{
          uri: `https://picsum.photos/seed/${post.id}/1080/1920`,
        }}
        style={{ width: "100%", height: ITEM_HEIGHT }}
        resizeMode="cover"
      />

      {openBody && (
        <TouchableOpacity
          onPress={() => (openBody ? setOpenBody(false) : setOpenBody(true))}
          className={`absolute bg-[#0005] w-full h-screen`}
        />
      )}

      <View className="absolute bottom-[20px] p-5 right-0">
        <View className="items-center justify-center">
          <View className="mb-7 items-center">
            <View className="mb-2">
              <LikeIcon size={30} color="white" />
            </View>
            <Text className="text-[14px] text-center text-white">
              {post.reactions.likes}
            </Text>
          </View>
          <View className="mb-7 items-center">
            <View className="mb-2">
              <CommentIcon size={30} color="white" />
            </View>
            <Text className="text-[14px] text-center text-white">
              {post.reactions.likes}
            </Text>
          </View>
          <View className="mb-7 items-center">
            <ShareIcon size={30} color="white" />
          </View>
          <View className="mb-7 items-center">
            <SaveIcon size={30} color="white" />
          </View>
          <View className="mb-7 items-center">
            <DotIcon size={30} color="white" />
          </View>
          <View className="">
            <View className="w-[40px] bg-white h-[40px]  flex justify-center items-center">
              <Image
                className="w-[35px] h-[35px]"
                source={{
                  uri: `https://dummyjson.com/icon/abc${post.id + 10}/250`,
                }}
              />
            </View>
          </View>
        </View>
      </View>
      <View className="absolute bottom-[20px] p-5">
        <View className="flex-row items-center gap-2 mb-3">
          <View className="w-[45px] h-[45px] bg-white rounded-full flex justify-center items-center">
            <Image
              className="w-[35px] h-[35px]"
              source={{
                uri: `https://dummyjson.com/icon/abc${post.id + 10}/250`,
              }}
            />
          </View>
          <Text className="text-white text-[16px] font-semibold">
            user_{post.id}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => (openBody ? setOpenBody(false) : setOpenBody(true))}
        >
          <Text className="text-white text-[14px] font-semibold mb-3">
            {post.title}
          </Text>
          {openBody && (
            <View>
              <Text className="max-w-[300px] text-[14px] text-white">
                {post.body}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReelsCard;
