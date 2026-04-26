import { Entypo, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router"; // 1. Use the hook directly
import { Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, RADIUS, blurhash } from "../../constants/theme";

interface ChatRoomHeaderProps {
    userName: string;
    profileUrl: string;
}

export const ChatRoomHeader = ({
    userName,
    profileUrl,
}: ChatRoomHeaderProps) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const headerPaddingTop = Platform.select({
        ios: insets.top,
        android: 8,
        default: 8,
    });

    return (
        <View
            style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 16,
                paddingBottom: 12,
                paddingTop: headerPaddingTop,
                backgroundColor: "white",
                zIndex: 100,
                elevation: 5,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
            }}
        >
            <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
                <Pressable
                    onPress={() => router.back()}
                    hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                    style={({ pressed }) => ({
                        opacity: pressed ? 0.5 : 1,
                        padding: 4,
                    })}
                >
                    <Entypo
                        name="chevron-left"
                        size={28}
                        color={COLORS.muted}
                    />
                </Pressable>

                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                    }}
                >
                    <Image
                        source={profileUrl}
                        style={{
                            height: 40,
                            width: 40,
                            borderRadius: RADIUS.brand,
                        }}
                        placeholder={blurhash}
                        contentFit="cover"
                        transition={500}
                    />
                    <Text
                        style={{
                            color: "#1E293B",
                            fontSize: 18,
                            fontWeight: "bold",
                        }}
                        numberOfLines={1}
                    >
                        {userName}
                    </Text>
                </View>
            </View>

            {/* Right: Actions */}
            <View
                style={{ flexDirection: "row", alignItems: "center", gap: 20 }}
            >
                <Pressable
                    style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
                >
                    <Ionicons name="call" size={22} color={COLORS.primary} />
                </Pressable>
                <Pressable
                    style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
                >
                    <Ionicons
                        name="videocam"
                        size={24}
                        color={COLORS.primary}
                    />
                </Pressable>
            </View>
        </View>
    );
};
