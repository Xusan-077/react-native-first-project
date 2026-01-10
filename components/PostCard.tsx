import {
  CommentIcon,
  DotIcon,
  LikeIcon,
  SaveIcon,
  ShareIcon,
} from "@/constants/icons";
import { IPost } from "@/types";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function PostCard({ post }: { post: IPost }) {
  const [openBody, setOpenBody] = useState<boolean>(false);

  return (
    <View key={post.id} className="relative mb-[20px]">
      <View className="absolute z-10 top-5 left-0 p-[0_13px] justify-between flex-row items-center w-full">
        <View className="rounded-full bg-white w-15 h-15 flex justify-center items-center">
          <Image
            className="w-[35px] h-[35px]"
            source={{
              uri: `https://dummyjson.com/icon/abc${post.id + 10}/150`,
            }}
          />
        </View>
        <DotIcon />
      </View>
      <View className="w-full bg-gray-300 h-[610px] mb-2">
        <Image
          className="w-full h-[610px] mb-2 object-cover"
          source={{
            uri: `https://picsum.photos/id/${post.id + 100}/400/300`,
          }}
        />
      </View>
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
            {post.reactions.likes} likes
          </Text>
          <TouchableOpacity
            onPress={() => (openBody ? setOpenBody(false) : setOpenBody(true))}
          >
            <Text
              className={`text-[14px] font-medium text-[#262626] mb-2 ${
                openBody ? "line-clamp-none" : "line-clamp-3"
              }`}
            >
              {post.body}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
