import { ResizeMode, Video } from "expo-av";
import { useFocusEffect } from "expo-router";
import {
  Bookmark,
  Heart,
  MessageCircle,
  Search,
  Send,
  Volume2,
  VolumeOff,
} from "lucide-react-native";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function reels() {
  /* LIKE */
  const [like, setLike] = React.useState(0);
  // lIKE jdi merah
  const [isLike, setIsLike] = React.useState(false);
  // Double Tap Like
  const [showLike, setShowLike] = React.useState(false);

  /* MUTE & UNMUTE */
  const [isMute, setIsMute] = React.useState(false);
  // Munculin dan ilangin icon mute
  const [showMute, setShowMute] = React.useState(false);

  /* Refs */
  // Double Tap Like
  const lastTap = React.useRef(0);
  // Timeout
  // LIKE
  const likeTimeout = React.useRef(0);
  const muteTimeout = React.useRef(0);
  // Mute pas ganti page
  const videoRef = React.useRef<Video>(null);

  // Like button
  const handleLike = () => {
    setIsLike((prev) => {
      if (prev) {
        setLike((l) => l - 1);
      } else {
        setLike((l) => l + 1);
      }

      return !prev;
    });
  };

  // mute
  const handleMute = () => {
    setIsMute((prev) => !prev);
    setShowMute(true);

    if (muteTimeout.current) clearTimeout(muteTimeout.current);
    muteTimeout.current = setTimeout(() => {
      setShowMute(false);
    }, 800);
  };

  // Single / Double tap
  const handleTap = () => {
    const now = Date.now();
    const delay = 300;

    if (now - lastTap.current < delay) {
      // Double Tap = like
      if (!isLike) {
        setIsLike(true);
        setLike((l) => l + 1);
        setShowLike(true);

        if (likeTimeout.current) clearTimeout(likeTimeout.current);
        likeTimeout.current = setTimeout(() => {
          setShowLike(false);
        }, 600);
      }
    } else {
      handleMute();
    }

    lastTap.current = now;
  };

  useFocusEffect(
    React.useCallback(() => {
      videoRef.current?.playAsync();

      return () => {
        videoRef.current?.pauseAsync();
      };
    }, []),
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Video
          ref={videoRef}
          source={require("./../../assets/videos/pbjt.mp4")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "#D9D9D9",
          }}
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          isMuted={isMute}
        ></Video>
        <View
          style={{
            padding: 8,
            margin: 24,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#ccc",
            borderWidth: 1,
            borderColor: "#9c9c9c",
            borderRadius: 6,
            gap: 6,
          }}
        >
          <Search />
          <Text>For Your Page</Text>
        </View>

        {/* Mute & Unmute */}
        <Pressable
          onPress={handleTap}
          style={{
            position: "absolute",
            inset: 0,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Mute */}
          {showMute && (
            <View style={{}}>
              <View
                style={{
                  backgroundColor: "rgba(0,0,0,0.5)",
                  padding: 12,
                  borderRadius: 50,
                }}
              >
                {isMute ? (
                  <VolumeOff size={30} color={"#fff"} />
                ) : (
                  <Volume2 size={30} color={"#fff"} />
                )}
              </View>
            </View>
          )}

          {/* Like */}
          {showLike && <Heart size={100} fill="#ff0000" color="none" />}
        </Pressable>

        {/* Inti */}
        <View style={{ padding: 24 }}>
          <View
            style={{
              alignItems: "flex-end",
              justifyContent: "flex-end",
              height: "78%",
              gap: 16,
            }}
          >
            {/* Interaction Button */}
            <View style={{ alignItems: "center", gap: 4 }}>
              <Heart
                size={35}
                color={isLike ? "#ff0000" : "#fff"}
                fill={isLike ? "#ff0000" : "none"}
                onPress={handleLike}
              />
              <Text style={{ color: "#fff", fontWeight: "bold" }}>{like}</Text>
            </View>
            <MessageCircle size={35} color="#fff" />
            <Send size={35} color="#fff" />
            <Bookmark size={35} color="#fff" />
          </View>
          <View style={{ marginTop: 36, gap: 6 }}>
            <Text style={{ fontWeight: "bold", fontSize: 22 }}>
              Kamu akan mendapatkan :
            </Text>
            <Text style={{ color: "#9BA1A6" }}>
              PEANUT BUTTER JELLY TIME!!!
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
