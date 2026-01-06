import React from "react";
import { Tabs } from "expo-router";
import {
  HomeFillIcon,
  HomeIcon,
  MessangerFillIcon,
  MessangerOutlineIcon,
  Reelscon,
  ReelsFillIcon,
  SearchIcon,
  ProfileFillIcon,
} from "@/constants/icons";

const layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          headerShown: false,
          tabBarLabel: () => null,
          tabBarIcon: ({ focused }) => (
            <>{focused ? <HomeFillIcon /> : <HomeIcon />}</>
          ),
        }}
      />
      <Tabs.Screen
        name="reels"
        options={{
          title: "",
          headerShown: false,
          tabBarLabel: () => null,
          tabBarIcon: ({ focused }) => (
            <>{focused ? <ReelsFillIcon /> : <Reelscon />}</>
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: "",
          headerShown: false,
          tabBarLabel: () => null,
          tabBarIcon: ({ focused }) => (
            <>{focused ? <MessangerOutlineIcon /> : <MessangerFillIcon />}</>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "",
          headerShown: false,
          tabBarLabel: () => null,
          tabBarIcon: () => <SearchIcon />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "",
          headerShown: false,
          tabBarLabel: () => null,
          tabBarIcon: () => <ProfileFillIcon />,
        }}
      />
    </Tabs>
  );
};

export default layout;
