import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Bell,
  CircleQuestionMark,
  ClockFading,
  DoorOpen,
  LibraryBig,
  ReceiptText,
  ShieldCheck,
  Tickets,
  User,
} from "lucide-react-native";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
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
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>Profil</Text>
        </Pressable>

        {/* Profil */}
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginTop: 26,
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#9334E6",
              paddingHorizontal: 18,
              paddingVertical: 11,
              borderRadius: 100,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
              A
            </Text>
          </View>
          <View style={{ flexDirection: "column" }}>
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>Aksajreno</Text>
            <Text style={{ color: "#9BA1A6", fontSize: 16 }}>Back-End Dev</Text>
          </View>
        </View>

        {/* Dashboard */}
        <View
          style={{
            marginTop: 26,
            borderRadius: 20,
            backgroundColor: "#fff",
            paddingVertical: 20,
            borderWidth: 1,
            borderColor: "#D1E3FF",
            flexDirection: "row",
          }}
        >
          <View
            style={{
              flex: 1,
              alignItems: "center",
              borderRightWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <LibraryBig color="#333" />
            <Text style={{ fontWeight: "bold", fontSize: 18, marginTop: 8 }}>
              10
            </Text>
            <Text style={{ color: "#9BA1A6", fontSize: 11 }}>Jumlah Modul</Text>
          </View>

          <View style={{ flex: 1, alignItems: "center" }}>
            <Tickets color="#333" />
            <Text style={{ fontWeight: "bold", fontSize: 18, marginTop: 8 }}>
              7
            </Text>
            <Text style={{ color: "#9BA1A6", fontSize: 11 }}>Ikuti Event</Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/(profile)/certificate")}
            style={{
              flex: 1,
              alignItems: "center",
              borderLeftWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <ShieldCheck color="#333" />
            <Text style={{ fontWeight: "bold", fontSize: 18, marginTop: 8 }}>
              367
            </Text>
            <Text style={{ color: "#9BA1A6", fontSize: 11 }}>
              Jumlah Sertifikat
            </Text>
          </TouchableOpacity>
        </View>

        {/* Reno AI */}
        <View style={{ marginTop: 26 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#fff",
              padding: 16,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: "#D1E3FF",
            }}
          >
            <Image
              source={require("./../../assets/images/Reno_AI.png")}
              style={{ width: 40, height: 40 }}
            />
            <View
              style={{
                flexDirection: "row",
                width: "85%",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>Reno AI</Text>
              <View
                style={{
                  backgroundColor: "#468dff",
                  borderRadius: 25,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 12 }}>
                  Chat Reno AI
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Button */}
        <View
          style={{
            marginTop: 26,
            borderTopWidth: 2,
            borderColor: "#e0e0e0",
            padding: 16,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
            }}
          >
            <User color={"#468dff"} />
            <Text style={{ fontWeight: "500" }}>Profil</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
            }}
          >
            <Bell color={"#468dff"} />
            <Text style={{ fontWeight: "500" }}>Notifikasi</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
            }}
          >
            <ClockFading color={"#468dff"} />
            <Text style={{ fontWeight: "500" }}>Riwayat Aktivitas</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
            }}
          >
            <ReceiptText color={"#468dff"} />
            <Text style={{ fontWeight: "500" }}>Kebijakan Privasi</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
            }}
          >
            <CircleQuestionMark color={"#468dff"} />
            <Text style={{ fontWeight: "500" }}>Bantuan</Text>
          </View>
          {/* Logout */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              padding: 16,
              borderWidth: 1,
              borderColor: "#ff4646",
              borderRadius: 24,
              marginBottom: 15,
            }}
          >
            <DoorOpen color={"#ff4646"} />
            <Text style={{ fontWeight: "500" }}>Logout</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
