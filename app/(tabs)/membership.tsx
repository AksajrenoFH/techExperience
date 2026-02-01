import { useRouter } from "expo-router";
import { ArrowLeft, ChevronRight, Cog, Trophy } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Membership() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView>
        <View
          style={{ backgroundColor: "#112B3D", padding: 24, paddingBottom: 80 }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <ArrowLeft color={"#fff"} size={24} />
              <Text style={{ fontWeight: "bold", fontSize: 20, color: "#fff" }}>
                Membership
              </Text>
            </TouchableOpacity>
            <Cog color={"#fff"} size={24} />
          </View>

          <View>
            <Text style={{ color: "#fff", opacity: 0.8 }}>Your the best,</Text>
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 15 }}>
              Kamu mau membership dan bayar, orang kaya...
            </Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: -50 }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              elevation: 4,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "#FFB800",
                padding: 12,
                borderRadius: 12,
              }}
            >
              <Trophy color="#fff" size={28} />
            </View>

            <View style={{ flex: 1, marginLeft: 15 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 18 }}>Gold</Text>
                <Text style={{ color: "#FFB800", fontWeight: "bold" }}>
                  3022 Points
                </Text>
              </View>
              <Text style={{ fontSize: 12, color: "#777", marginVertical: 4 }}>
                Dapatkan 403 points lagi naik ke Platinum
              </Text>
              <View
                style={{
                  height: 6,
                  backgroundColor: "#E0E0E0",
                  borderRadius: 10,
                  marginTop: 4,
                }}
              >
                <View
                  style={{
                    width: "88.23%",
                    height: "100%",
                    backgroundColor: "#112B3D",
                    borderRadius: 10,
                  }}
                />
              </View>
            </View>
          </View>

          <View
            style={{
              marginTop: 20,
              padding: 18,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ color: "#AAA" }}>
              Tukarkan points yang kamu dapat menjadi uang
            </Text>
          </View>

          <View
            style={{
              marginTop: 20,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <View style={{ padding: 20 }}>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Cara Tukar Poin
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  flex: 1,
                  alignItems: "center",
                  marginTop: 20,
                  borderBottomWidth: 1,
                  borderColor: "#635e5f25",
                  paddingBottom: 30,
                }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    backgroundColor: "#ccc",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontWeight: "700", fontSize: 18 }}>1</Text>
                </View>
                <Text style={{ flex: 1 }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  flex: 1,
                  alignItems: "center",
                  marginTop: 20,
                  borderBottomWidth: 1,
                  borderColor: "#635e5f25",
                  paddingBottom: 30,
                }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    backgroundColor: "#ccc",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontWeight: "700", fontSize: 18 }}>2</Text>
                </View>
                <Text style={{ flex: 1 }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  flex: 1,
                  alignItems: "center",
                  marginTop: 20,
                  paddingBottom: 20,
                }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    backgroundColor: "#ccc",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontWeight: "700", fontSize: 18 }}>3</Text>
                </View>
                <Text style={{ flex: 1 }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={{
              marginTop: 20,
              backgroundColor: "#112B3D",
              padding: 20,
              borderRadius: 12,
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 40,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>FAQ</Text>
            <ChevronRight color="#fff" size={20} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
