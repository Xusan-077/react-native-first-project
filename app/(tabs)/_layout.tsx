import { Tabs } from "expo-router";
import React from "react";

// Iconlarni import qilish
import {
  HomeFillIcon,
  HomeIcon,
  MessangerFillIcon,
  MessangerOutlineIcon,
  ProfileFillIcon,
  Reelscon,
  ReelsFillIcon,
  SearchIcon,
} from "@/constants/icons";

const Layout = () => {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) =>
              focused ? <HomeFillIcon /> : <HomeIcon />,
          }}
        />
        <Tabs.Screen
          name="reels"
          options={{
            tabBarIcon: ({ focused }) =>
              focused ? <ReelsFillIcon /> : <Reelscon />,
          }}
        />
        <Tabs.Screen
          name="messages"
          options={{
            tabBarIcon: ({ focused }) =>
              focused ? <MessangerOutlineIcon /> : <MessangerFillIcon />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarIcon: () => <SearchIcon />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: () => <ProfileFillIcon />,
          }}
        />
      </Tabs>
    </>
  );
};

export default Layout;
