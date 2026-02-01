import {
  ArrowLeft,
  Bookmark,
  Cog,
  Heart,
  Search,
  User,
} from "lucide-react-native";
import React from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function news() {
  // SAVES
  const [save1, setSave1] = React.useState(0);
  const [isSave1, setIsSave1] = React.useState(false);

  const [save2, setSave2] = React.useState(0);
  const [isSave2, setIsSave2] = React.useState(false);

  // LIKE
  const [like1, setLike1] = React.useState(0);
  const [isLike1, setIsLike1] = React.useState(false);

  const [like2, setLike2] = React.useState(0);
  const [isLike2, setIsLike2] = React.useState(false);

  const [like3, setLike3] = React.useState(0);
  const [isLike3, setIsLike3] = React.useState(false);

  // Save
  const handleSave1 = () => {
    setIsSave1((prev) => {
      if (prev) {
        setSave1((l) => l - 1);
      } else {
        setSave1((l) => l + 1);
      }

      return !prev;
    });
  };

  const handleSave2 = () => {
    setIsSave2((prev) => {
      if (prev) {
        setSave2((l) => l - 1);
      } else {
        setSave2((l) => l + 1);
      }

      return !prev;
    });
  };

  // Like
  const handleLike1 = () => {
    setIsLike1((prev) => {
      if (prev) {
        setLike1((l) => l - 1);
      } else {
        setLike1((l) => l + 1);
      }

      return !prev;
    });
  };

  const handleLike2 = () => {
    setIsLike2((prev) => {
      if (prev) {
        setLike2((l) => l - 1);
      } else {
        setLike2((l) => l + 1);
      }

      return !prev;
    });
  };

  const handleLike3 = () => {
    setIsLike3((prev) => {
      if (prev) {
        setLike3((l) => l - 1);
      } else {
        setLike3((l) => l + 1);
      }

      return !prev;
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 20,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <ArrowLeft color="#333" size={24} />
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>News</Text>
          </View>
          <Cog color="#333" size={24} />
        </View>

        {/* SEARCH BAR */}
        <View
          style={{
            marginHorizontal: 20,
            marginBottom: 20,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderRadius: 12,
            paddingHorizontal: 15,
            height: 50,
          }}
        >
          <Search color="#aaa" size={20} />
          <TextInput placeholder="Search" style={{ flex: 1, marginLeft: 10 }} />
        </View>

        {/* 1. HORIZONTAL CATEGORIES (Lingkaran Merah Atas) */}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              gap: 20,
              marginBottom: 20,
            }}
          >
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#ccc",
                  paddingBottom: 4,
                }}
              >
                News
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#000",
                  paddingBottom: 4,
                }}
              >
                Entertainment
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#ccc",
                  paddingBottom: 4,
                }}
              >
                Sports
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#ccc",
                  paddingBottom: 4,
                }}
              >
                Politics
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#ccc",
                  paddingBottom: 4,
                }}
              >
                Fashion
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#ccc",
                  paddingBottom: 4,
                }}
              >
                Economics
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* 2. HORIZONTAL FEATURED NEWS (Lingkaran Merah Bawah) */}
        <View>
          <ScrollView
            horizontal
            pagingEnabled // Biar nge-snap per halaman
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 15 }}
          >
            {/* Card 1 */}
            <View
              style={{
                width: 280,
                backgroundColor: "#fff",
                borderRadius: 15,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            >
              <Image
                source={require("./../../assets/images/arsenalMeriam.png")}
                style={{ width: "100%", height: 150 }}
              />
              <View style={{ padding: 12 }}>
                <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                  Arsenal meriamnya diganti
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 8,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <User size={24} color="#666" />
                    <View>
                      <Text
                        style={{
                          fontSize: 8,
                          color: "#666",
                          fontWeight: "bold",
                        }}
                      >
                        Reporter Mas
                      </Text>
                      <Text style={{ fontSize: 8, color: "#666" }}>
                        Reporter Mas
                      </Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Bookmark
                      size={26}
                      onPress={handleSave1}
                      color={isSave1 ? "none" : "#666"}
                      fill={isSave1 ? "#0000ff" : "none"}
                    />
                    <Text>{save1}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Card 2 */}
            <View
              style={{
                width: 280,
                backgroundColor: "#fff",
                borderRadius: 15,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            >
              <Image
                source={require("./../../assets/images/ryzenAE.png")}
                style={{ width: "100%", height: 150 }}
              />
              <View style={{ padding: 12 }}>
                <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                  Ryzen comeback, join AE
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 8,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <User size={24} color="#666" />
                    <View>
                      <Text
                        style={{
                          fontSize: 8,
                          color: "#666",
                          fontWeight: "bold",
                        }}
                      >
                        Reporter Mas
                      </Text>
                      <Text style={{ fontSize: 8, color: "#666" }}>
                        Reporter Mas
                      </Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Bookmark
                      size={26}
                      onPress={handleSave2}
                      color={isSave2 ? "none" : "#666"}
                      fill={isSave2 ? "#0000ff" : "none"}
                    />
                    <Text>{save2}</Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* TRENDING SECTION (Bawahnya) */}
        <View style={{ padding: 20 }}>
          <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 15 }}>
            Trending News.
          </Text>

          {/* List item contoh */}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 20,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/mu1.png")}
              style={{ width: 100, height: 100, borderRadius: 12 }}
            />
            <View
              style={{
                flex: 1,
                padding: 4,
                paddingVertical: 8,
                flexDirection: "column",
              }}
            >
              <View>
                <Text style={{ color: "gray", fontSize: 12 }}>Sports</Text>
                <Text style={{ fontWeight: "bold", fontSize: 15 }}>
                  Matahari turunin aja, biar king MU yang bersinar
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <Text style={{ color: "gray", fontSize: 11, marginTop: 4 }}>
                  26 Januari 2026
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                    paddingRight: 8,
                  }}
                >
                  <Heart
                    size={24}
                    onPress={handleLike1}
                    color={isLike1 ? "none" : "#666"}
                    fill={isLike1 ? "#ff0000" : "none"}
                  />
                  <Text>{like1}</Text>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 20,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/mu2.png")}
              style={{ width: 100, height: 100, borderRadius: 12 }}
            />
            <View
              style={{
                flex: 1,
                padding: 4,
                paddingVertical: 8,
                flexDirection: "column",
              }}
            >
              <View>
                <Text style={{ color: "gray", fontSize: 12 }}>Sports</Text>
                <Text style={{ fontWeight: "bold", fontSize: 15 }}>
                  Hal paling memalukan di dunia, di bobol Christiano Dorgu
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <Text style={{ color: "gray", fontSize: 11, marginTop: 4 }}>
                  26 Januari 2026
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                    paddingRight: 8,
                  }}
                >
                  <Heart
                    size={24}
                    onPress={handleLike2}
                    color={isLike2 ? "none" : "#666"}
                    fill={isLike2 ? "#ff0000" : "none"}
                  />
                  <Text>{like2}</Text>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 20,
              backgroundColor: "#f0f0f0",
              borderRadius: 12,
            }}
          >
            <Image
              source={require("./../../assets/images/mu3.png")}
              style={{ width: 100, height: 100, borderRadius: 12 }}
            />
            <View
              style={{
                flex: 1,
                padding: 4,
                paddingVertical: 8,
                flexDirection: "column",
              }}
            >
              <View>
                <Text style={{ color: "gray", fontSize: 12 }}>Sports</Text>
                <Text style={{ fontWeight: "bold", fontSize: 15 }}>
                  Matahari turunin aja, biar king MU yang bersinar
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <Text style={{ color: "gray", fontSize: 11, marginTop: 4 }}>
                  26 Januari 2026
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                    paddingRight: 8,
                  }}
                >
                  <Heart
                    size={24}
                    onPress={handleLike3}
                    color={isLike3 ? "none" : "#666"}
                    fill={isLike3 ? "#ff0000" : "none"}
                  />
                  <Text>{like3}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
