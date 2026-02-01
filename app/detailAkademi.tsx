import { useRouter } from "expo-router";
import { ArrowLeft, CheckCircle2, Play } from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailAkademi() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView>
        {/* Video Placeholder Section */}
        <View
          style={{ width: "100%", height: 250, backgroundColor: "#112B3D" }}
        >
          <Image
            source={{ uri: "https://picsum.photos/seed/123/800/450" }}
            style={{ width: "100%", height: "100%", opacity: 0.7 }}
          />
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              position: "absolute",
              top: 20,
              left: 20,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <ArrowLeft color="#fff" size={24} />
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 18 }}>
              Back
            </Text>
          </TouchableOpacity>
          <View
            style={{
              position: "absolute",
              top: "40%",
              alignSelf: "center",
              backgroundColor: "rgba(255,255,255,0.3)",
              padding: 20,
              borderRadius: 50,
            }}
          >
            <Play color="#fff" size={40} fill="#fff" />
          </View>
        </View>

        {/* Content Section */}
        <View style={{ padding: 24 }}>
          <Text style={{ fontSize: 22, fontWeight: "bold", color: "#112B3D" }}>
            Introduction of Financial Statement
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: "#666",
              marginTop: 12,
              lineHeight: 20,
            }}
          >
            Bergabung dengan kelas mahir menjadi frontend dev, maka kamu sudah
            mendapatkan fundamental menjadi seorang programmer, dan pada kelas
            ini kamu akan mendalami itu.
          </Text>

          <View
            style={{ flexDirection: "row", marginTop: 15, marginBottom: 25 }}
          >
            <Text
              style={{ color: "#FFB800", fontWeight: "bold", fontSize: 12 }}
            >
              ⭐ 4.5 (823){" "}
            </Text>
            <Text style={{ color: "#aaa", fontSize: 12 }}>
              • 4 Module • Programmer
            </Text>
          </View>

          {/* Module Card Manual */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: "#eee",
              elevation: 2,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 20,
              }}
            >
              <View>
                <Text
                  style={{ fontSize: 11, fontWeight: "bold", color: "#aaa" }}
                >
                  Module 1
                </Text>
                <Text
                  style={{ fontSize: 16, fontWeight: "bold", color: "#112B3D" }}
                >
                  Fundamentals for financial
                </Text>
                <Text style={{ fontSize: 11, color: "#aaa" }}>30 minutes</Text>
              </View>
              <CheckCircle2 color="#22C55E" size={24} fill="#D1FAE5" />
            </View>

            {/* Lesson List Manual */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                paddingVertical: 12,
                borderTopWidth: 1,
                borderTopColor: "#f5f5f5",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#eee",
                }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: "600" }}>
                  Lesson 1 - Identifying the Need: Market Research Essentials
                </Text>
                <Text style={{ fontSize: 10, color: "#aaa" }}>Video</Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                paddingVertical: 12,
                borderTopWidth: 1,
                borderTopColor: "#f5f5f5",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#eee",
                }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: "600" }}>
                  Lesson 2 - Building a Solid Business Model Canvas
                </Text>
                <Text style={{ fontSize: 10, color: "#aaa" }}>Video</Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                paddingVertical: 12,
                borderTopWidth: 1,
                borderTopColor: "#f5f5f5",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#eee",
                }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: "600" }}>
                  Lesson 3
                </Text>
                <Text style={{ fontSize: 10, color: "#aaa" }}>Attachment</Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                paddingVertical: 12,
                borderTopWidth: 1,
                borderTopColor: "#f5f5f5",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#eee",
                }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: "600" }}>
                  Lesson 4
                </Text>
                <Text style={{ fontSize: 10, color: "#aaa" }}>Quiz</Text>
              </View>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
