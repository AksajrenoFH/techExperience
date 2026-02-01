import { useRouter } from "expo-router";
import {
  Bell,
  BotMessageSquare,
  CircleUser,
  LibraryBig,
  Play,
  Search,
  Users,
  WalletMinimal,
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <ScrollView>
        {/* Logo, search. notif, & menu */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 14,
          }}
        >
          <Image
            source={require("./../../assets/images/techExperienceLogo.png")}
            style={{ width: 122, height: 31 }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              gap: 14,
            }}
          >
            <Search />
            <Bell />
            <TouchableOpacity onPress={() => router.push("/(profile)/profile")}>
              <CircleUser />
            </TouchableOpacity>
          </View>
        </View>

        {/* Banner */}
        <View
          style={{
            padding: 14,
          }}
        >
          <View style={{ flexDirection: "row", gap: 14 }}>
            <Image
              source={require("./../../assets/images/banner.png")}
              style={{ width: "100%", height: 170, borderRadius: 18 }}
            />
          </View>
        </View>

        {/* Kategoro */}
        <View style={{ flex: 1 }}>
          <View
            style={{
              marginTop: 14,
              flexDirection: "row",
              padding: 14,
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderLeftWidth: 4,
                    borderColor: "#4285F4",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <LibraryBig size={32} />
                  <Text style={{ color: "#666", fontSize: 14 }}>
                    Modul Akademi
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderLeftWidth: 4,
                    borderColor: "#4285F4",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <Users size={32} />
                  <Text style={{ color: "#666", fontSize: 14 }}>Komunitas</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: "row",
              padding: 14,
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderLeftWidth: 4,
                    borderColor: "#4285F4",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <WalletMinimal size={32} />
                  <Text style={{ color: "#666", fontSize: 14 }}>
                    Event Hackton
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderLeftWidth: 4,
                    borderColor: "#4285F4",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <BotMessageSquare size={32} />
                  <Text style={{ color: "#666", fontSize: 14 }}>Chat CS</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ajarin */}
        <View
          style={{
            marginTop: 24,
            borderTopWidth: 1,
            borderColor: "#635e5f25",
            padding: 14,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 16,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              📖 Mau belajar apa ni?
            </Text>
            <Text style={{ fontSize: 16, color: "#bbb" }}>Lihat semua</Text>
          </View>

          <View
            style={{
              marginTop: 16,
              flexDirection: "row",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity style={{}}>
              <Image
                source={require("./../../assets/images/design.jpg")}
                style={{
                  width: 160,
                  height: 100,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              ></Image>
              <View
                style={{
                  width: 160,
                  padding: 12,
                  backgroundColor: "#dfdfdf",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                }}
              >
                <Text
                  style={{ color: "#3d3d3d", fontWeight: "bold", fontSize: 16 }}
                >
                  Dasar Belajar Grafis
                </Text>
                <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                  Belajar design dari dasar
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    marginTop: 8,
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                    Mulai Belajar
                  </Text>
                  <View
                    style={{
                      marginLeft: 4,
                      backgroundColor: "#bbb",
                      padding: 4,
                      borderRadius: 100,
                    }}
                  >
                    <Play size={10} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{}}>
              <Image
                source={require("./../../assets/images/mysql.jpg")}
                style={{
                  width: 160,
                  height: 100,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              ></Image>
              <View
                style={{
                  width: 160,
                  padding: 12,
                  backgroundColor: "#dfdfdf",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                }}
              >
                <Text
                  style={{ color: "#3d3d3d", fontWeight: "bold", fontSize: 16 }}
                >
                  Dasar Belajar MySQL
                </Text>
                <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                  Belajar database dasar dulu
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    marginTop: 8,
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                    Mulai Belajar
                  </Text>
                  <View
                    style={{
                      marginLeft: 4,
                      backgroundColor: "#bbb",
                      padding: 4,
                      borderRadius: 100,
                    }}
                  >
                    <Play size={10} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{}}>
              <Image
                source={require("./../../assets/images/jaringan.jpg")}
                style={{
                  width: 160,
                  height: 100,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              ></Image>
              <View
                style={{
                  width: 160,
                  padding: 12,
                  backgroundColor: "#dfdfdf",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                }}
              >
                <Text
                  style={{ color: "#3d3d3d", fontWeight: "bold", fontSize: 16 }}
                >
                  Dasar Belajar Jaringan
                </Text>
                <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                  Belajar jaringan bersama Pak Erian
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    marginTop: 8,
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                    Mulai Belajar
                  </Text>
                  <View
                    style={{
                      marginLeft: 4,
                      backgroundColor: "#bbb",
                      padding: 4,
                      borderRadius: 100,
                    }}
                  >
                    <Play size={10} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{}}>
              <Image
                source={require("./../../assets/images/frontend.png")}
                style={{
                  width: 160,
                  height: 100,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              ></Image>
              <View
                style={{
                  width: 160,
                  padding: 12,
                  backgroundColor: "#dfdfdf",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                }}
              >
                <Text
                  style={{ color: "#3d3d3d", fontWeight: "bold", fontSize: 16 }}
                >
                  Mahir Menjadi Front-End
                </Text>
                <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                  Mau jadi FE belajar disini dulu
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    marginTop: 8,
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#3d3d3d", fontSize: 12 }}>
                    Mulai Belajar
                  </Text>
                  <View
                    style={{
                      marginLeft: 4,
                      backgroundColor: "#bbb",
                      padding: 4,
                      borderRadius: 100,
                    }}
                  >
                    <Play size={10} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Evnt */}
        <View
          style={{
            marginTop: 24,
            borderTopWidth: 1,
            borderColor: "#635e5f25",
            padding: 14,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 16,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              🗓️ Ikuti Event Terdekat
            </Text>
            <Text style={{ fontSize: 16, color: "#bbb" }}>Lihat semua</Text>
          </View>

          {/* Button */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginTop: 14,
            }}
          >
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderWidth: 2,
                  borderColor: "#dfdfdf",
                  backgroundColor: "#f7f7f7",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                  Hackaton
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderWidth: 2,
                  borderColor: "#dfdfdf",
                  backgroundColor: "#f7f7f7",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                  Design Web
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderWidth: 2,
                  borderColor: "#dfdfdf",
                  backgroundColor: "#f7f7f7",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                  Workshop
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderWidth: 2,
                  borderColor: "#dfdfdf",
                  backgroundColor: "#f7f7f7",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>Lomba</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Image */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginTop: 14,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <Image
                source={require("./../../assets/images/event1.png")}
                style={{
                  width: 250,
                  height: 160,
                  objectFit: "fill",
                  borderRadius: 8,
                }}
              />
              <Image
                source={require("./../../assets/images/event2.png")}
                style={{
                  width: 250,
                  height: 160,
                  objectFit: "fill",
                  borderRadius: 8,
                }}
              />
            </View>
          </ScrollView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginTop: 14,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <Image
                source={require("./../../assets/images/event3.png")}
                style={{
                  width: 250,
                  height: 160,
                  objectFit: "fill",
                  borderRadius: 8,
                }}
              />
              <Image
                source={require("./../../assets/images/event4.png")}
                style={{
                  width: 250,
                  height: 160,
                  objectFit: "fill",
                  borderRadius: 8,
                }}
              />
            </View>
          </ScrollView>
        </View>

        {/* Kategoro */}
        <View style={{ flex: 1 }}>
          <View
            style={{
              marginTop: 14,
              flexDirection: "row",
              padding: 14,
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderRightWidth: 4,
                    borderColor: "#4285F4",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <Image
                    source={require("./../../assets/images/career.png")}
                    style={{ width: 50, height: 50 }}
                  />
                  <Text
                    style={{ color: "#666", fontSize: 14, textAlign: "center" }}
                  >
                    Techexperience {"\n"} Career
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderRightWidth: 4,
                    borderColor: "#4285F4",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <Image
                    source={require("./../../assets/images/usaha.png")}
                    style={{ width: 50, height: 50 }}
                  />
                  <Text
                    style={{ color: "#666", fontSize: 14, textAlign: "center" }}
                  >
                    Pengembangan {"\n"} Usaha
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              padding: 14,
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderRightWidth: 4,
                    borderColor: "#4285F4",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <Image
                    source={require("./../../assets/images/beasiswa.png")}
                    style={{ width: 50, height: 50 }}
                  />
                  <Text
                    style={{ color: "#666", fontSize: 14, textAlign: "center" }}
                  >
                    Beasiswa {"\n"} Kuliah
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: "#dedede",
                    padding: 12,
                    borderRadius: 16,
                    borderRightWidth: 4,
                    borderColor: "#4285F4",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                  }}
                >
                  <Image
                    source={require("./../../assets/images/roadmap.png")}
                    style={{ width: 50, height: 50 }}
                  />
                  <Text
                    style={{ color: "#666", fontSize: 14, textAlign: "center" }}
                  >
                    Techexperience {"\n"} Roadmap
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
