import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function certificate() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <ScrollView style={{ padding: 14 }}>
        {/* Header */}
        <Pressable
          onPress={() => router.back()}
          style={{
            flexDirection: "row",
            gap: 6,
            marginTop: 16,
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft />
          </TouchableOpacity>
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>Sertifikat</Text>
        </Pressable>

        {/* List Sertofikat */}
        <View
          style={{
            marginTop: 26,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            rowGap: 16,
          }}
        >
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/Notification.png")}
              style={{ position: "absolute", top: 10, right: 10 }}
            />
            <Image source={require("./../../assets/images/Group_1.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Dasar Jaringan
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image source={require("./../../assets/images/Group_2.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Master Jaringan
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/Notification.png")}
              style={{ position: "absolute", top: 10, right: 10 }}
            />
            <Image source={require("./../../assets/images/Group_3.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Dasar MySQL
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/Notification.png")}
              style={{ position: "absolute", top: 10, right: 10 }}
            />
            <Image source={require("./../../assets/images/Group_4.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Dasar Frontend
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image source={require("./../../assets/images/Group_2.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Master MySQL
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image source={require("./../../assets/images/Group_2.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Dasar Design
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/Notification.png")}
              style={{ position: "absolute", top: 10, right: 10 }}
            />
            <Image source={require("./../../assets/images/Group_6.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>
              Master Design
            </Text>
          </View>
          <View
            style={{
              width: "48%",
              gap: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#cfcfcf",
              paddingVertical: 16,
              paddingHorizontal: 8,
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/Notification.png")}
              style={{ position: "absolute", top: 10, right: 10 }}
            />
            <Image source={require("./../../assets/images/Group_7.png")} />
            <Text style={{ fontSize: 14, textAlign: "center" }}>Master AI</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
