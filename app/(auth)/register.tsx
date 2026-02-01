import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function register() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const isInvalid = email.length < 3;

  const handleRegister = () => {
    if (isInvalid) {
      alert("Email kurang dari 3 karakter");
      return;
    }

    router.push("/(auth)/confirmEmail");
  };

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
        <View
          style={{
            width: "80%",
          }}
        >
          <Image
            source={require("./../../assets/images/techExperienceLogo.png")}
            style={{ width: 152, height: 31 }}
          />
          <View style={{ marginVertical: 16, gap: 16 }}>
            <TextInput
              placeholder="Masukkan Email"
              placeholderTextColor="#cfcfcf"
              value={email}
              onChangeText={setEmail}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: "#b6b6b6",
                color: "#000",
              }}
            />
            {email.length < 3 && (
              <Text style={{ color: "red", fontSize: 12 }}>
                ! Email harus lebih dari 3 karakter
              </Text>
            )}
          </View>
          <View
            style={{
              flexDirection: "column",
              gap: 8,
            }}
          >
            <TouchableOpacity
              onPress={handleRegister}
              style={{
                backgroundColor: isInvalid ? "#b6b6b6" : "#0086FF",
                paddingHorizontal: 24,
                paddingVertical: 16,
                borderRadius: 8,
              }}
            >
              <Text style={{ textAlign: "center" }}>Daftar</Text>
            </TouchableOpacity>
            <View
              style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}
            >
              <Text>Sudah punya akun?</Text>
              <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
                <Text style={{ color: "#0086FF", fontWeight: "bold" }}>
                  Masuk!
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ marginVertical: 24 }}>
            <View style={{ gap: 16 }}>
              <Text
                style={{
                  textAlign: "center",
                  borderBottomWidth: 1,
                  borderColor: "#b6b6b6",
                  padding: 12,
                  borderRadius: 8,
                  color: "#b6b6b6",
                }}
              >
                atau masuk dengan
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  padding: 8,
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 8,
                  borderColor: "#b6b6b6",
                }}
                onPress={() => alert("Masih dalam pengembangan")}
              >
                <Image
                  source={require("./../../assets/images/google.png")}
                  style={{ width: 30, height: 30 }}
                />
                <Text>Masuk dengan Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  padding: 8,
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 8,
                  borderColor: "#b6b6b6",
                }}
                onPress={() => alert("Masih dalam pengembangan")}
              >
                <Image
                  source={require("./../../assets/images/facebook.png")}
                  style={{ width: 30, height: 30 }}
                />
                <Text>Masuk dengan Facebook</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
