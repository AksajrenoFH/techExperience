import { useRouter } from "expo-router";
import {
  Bell
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Akademi() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 20,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: "bold", color: "#112B3D" }}>
          Akademi
        </Text>
        <Bell color="#112B3D" size={24} />
      </View>

      <ScrollView style={{ paddingHorizontal: 20 }}>
        {/* ITEM 1 - FREE (Cuma ini yang pake Touchable ke detail) */}
        <TouchableOpacity
          onPress={() => router.push("/detailAkademi")}
          style={{ flexDirection: "row", marginBottom: 20, gap: 15 }}
        >
          <View
            style={{
              width: 140,
              height: 90,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: "https://picsum.photos/seed/6/300/200" }}
              style={{ width: "100%", height: "100%" }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                backgroundColor: "#FFDADA",
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 10, fontWeight: "bold", color: "#cc0000" }}
              >
                Free
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ fontSize: 10, color: "#aaa" }}>Keuangan bisnis</Text>
            <Text
              style={{ fontSize: 14, fontWeight: "bold", color: "#112B3D" }}
            >
              Introduction of Financial Statement
            </Text>
            <Text style={{ fontSize: 10, color: "#aaa" }}>4 Module</Text>
            <Text style={{ fontSize: 10, color: "#FFB800", marginTop: 4 }}>
              ⭐ 4.8 (1000)
            </Text>
          </View>
        </TouchableOpacity>

        {/* ITEM 2 - PRO (Bukan Touchable, jadi gak bisa diklik) */}
        <View style={{ flexDirection: "row", marginBottom: 20, gap: 15 }}>
          <View
            style={{
              width: 140,
              height: 90,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: "https://picsum.photos/seed/7/300/200" }}
              style={{ width: "100%", height: "100%" }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                backgroundColor: "#FFE8D1",
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 10, fontWeight: "bold", color: "#FFB800" }}
              >
                Pro
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ fontSize: 10, color: "#aaa" }}>Investasi Usaha</Text>
            <Text
              style={{ fontSize: 14, fontWeight: "bold", color: "#112B3D" }}
            >
              Introduction of Venture Capital
            </Text>
            <Text style={{ fontSize: 10, color: "#aaa" }}>4 Module</Text>
            <Text style={{ fontSize: 10, color: "#FFB800", marginTop: 4 }}>
              ⭐ 4.8 (323)
            </Text>
          </View>
        </View>

        {/* ITEM 3 - PRO */}
        <View style={{ flexDirection: "row", marginBottom: 20, gap: 15 }}>
          <View
            style={{
              width: 140,
              height: 90,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: "https://picsum.photos/seed/8/300/200" }}
              style={{ width: "100%", height: "100%" }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                backgroundColor: "#FFE8D1",
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 10, fontWeight: "bold", color: "#FFB800" }}
              >
                Pro
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ fontSize: 10, color: "#aaa" }}>Branding</Text>
            <Text
              style={{ fontSize: 14, fontWeight: "bold", color: "#112B3D" }}
            >
              Importance of Branding
            </Text>
            <Text style={{ fontSize: 10, color: "#aaa" }}>5 Module</Text>
            <Text style={{ fontSize: 10, color: "#FFB800", marginTop: 4 }}>
              ⭐ 4.5 (28765)
            </Text>
          </View>
        </View>

        {/* ITEM 4 - PRO */}
        <View style={{ flexDirection: "row", marginBottom: 20, gap: 15 }}>
          <View
            style={{
              width: 140,
              height: 90,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: "https://picsum.photos/seed/9/300/200" }}
              style={{ width: "100%", height: "100%" }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                backgroundColor: "#FFE8D1",
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 10, fontWeight: "bold", color: "#FFB800" }}
              >
                Pro
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ fontSize: 10, color: "#aaa" }}>Marketing</Text>
            <Text
              style={{ fontSize: 14, fontWeight: "bold", color: "#112B3D" }}
            >
              How to Use Sales Promotion
            </Text>
            <Text style={{ fontSize: 10, color: "#aaa" }}>5 Module</Text>
            <Text style={{ fontSize: 10, color: "#FFB800", marginTop: 4 }}>
              ⭐ 4.5 (391)
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
