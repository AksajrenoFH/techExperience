import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isInvalid = email.length < 3 || password.length < 3;

  const handleLogin = () => {
    if (isInvalid) {
      alert("Email atau password kurang dari 3 karakter");
      return;
    }

    router.push("/(auth)/survey");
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
            <TextInput
              placeholder="Masukkan Password"
              placeholderTextColor="#cfcfcf"
              value={password}
              onChangeText={setPassword}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: "#b6b6b6",
                color: "#000",
              }}
            />
            {password.length < 3 && (
              <Text style={{ color: "red", fontSize: 12 }}>
                ! Password harus lebih dari 3 karakter
              </Text>
            )}
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderWidth: 1,
                    borderRadius: 8,
                    borderColor: "#b6b6b6",
                  }}
                ></View>
                <Text style={{ color: "#b6b6b6" }}>Ingat Saya</Text>
              </View>
              <Text style={{ color: "#0186FF" }}>Lupa Password?</Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "column",
              gap: 8,
            }}
          >
            <TouchableOpacity
              onPress={handleLogin}
              style={{
                backgroundColor: isInvalid ? "#d6d6d6" : "#0086FF",
                paddingHorizontal: 24,
                paddingVertical: 16,
                borderRadius: 8,
              }}
            >
              <Text style={{ textAlign: "center" }}>Masuk</Text>
            </TouchableOpacity>
            <View
              style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}
            >
              <Text>Belum punya akun?</Text>
              <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                <Text style={{ color: "#0086FF", fontWeight: "bold" }}>
                  Daftar dulu!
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
