import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  const router = useRouter();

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
        <View style={{ flexDirection: "column", gap: 8, width: "80%" }}>
          <Text
            style={{ fontSize: 20, fontWeight: "medium", textAlign: "center" }}
          >
            Belajar Technology & Dapatkan Pengalamannya
          </Text>
          <Text style={{ textAlign: "center" }}>
            Belajar di Techxperience ini kamu dapat belajar berbagai bidang
            teknologi seperti pemrograman, desain grafis, dan jaringan.
          </Text>
        </View>
        <View style={{ flexDirection: "column", gap: 16, width: "80%" }}>
          <TouchableOpacity
            onPress={() => router.push("/(auth)/register")}
            style={{
              backgroundColor: "#2EECAE",
              paddingHorizontal: 24,
              paddingVertical: 16,
              borderRadius: 8,
            }}
          >
            <Text style={{ textAlign: "center" }}>Mulai Belajar Sekarang</Text>
          </TouchableOpacity>
          <View
            style={{
              flexDirection: "column",
              gap: 8,
            }}
          >
            <TouchableOpacity
              onPress={() => router.push("/(auth)/login")}
              style={{
                backgroundColor: "#0186FF",
                paddingHorizontal: 24,
                paddingVertical: 16,
                borderRadius: 8,
              }}
            >
              <Text style={{ textAlign: "center" }}>Masuk</Text>
            </TouchableOpacity>
            <Text style={{ textAlign: "center" }}>
              #Dari 1 Baris Pertama, Sampai 1 Project Pertama
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
