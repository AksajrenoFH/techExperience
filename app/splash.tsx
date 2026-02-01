import { useRouter } from "expo-router";
import React from "react";
import { Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function splash() {
  const router = useRouter();

  const timer = setTimeout(() => {
    router.replace("/");

    return () => clearTimeout(timer);
  }, 5000);

  return (
    <SafeAreaView>
      <View
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          gap: 16,
          height: "100%",
        }}
      >
        <Image
          source={require("./../assets/images/techExperienceLogo.png")}
          style={{ width: 283, height: 64 }}
        />
      </View>
    </SafeAreaView>
  );
}
