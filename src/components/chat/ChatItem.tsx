import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { COLORS, RADIUS, SPACING, blurhash } from "../../constants/theme";
import { User } from "../../context/auth-context";

type Router = ReturnType<typeof useRouter>;

interface ChatItemProps {
    item: User;
    noBorder?: boolean;
    router: Router;
    index: number;
}

export const ChatItem = ({ noBorder, item, router }: ChatItemProps) => {
    const openChatRoom = () => {
        router.push({ pathname: "/chat-room", params: item as any });
    }; //Navigate and send other users' data to the chat-room screen

    return (
        <Pressable
            onPress={openChatRoom}
            style={({ pressed }) => ({
                paddingHorizontal: SPACING.screenEdge,
                borderBottomWidth: noBorder ? 0 : 1,
                borderBottomColor: COLORS.border,
                backgroundColor: pressed ? "rgba(0,0,0,0.05)" : "transparent",
            })}
        >
            <Image
                style={{ height: 52, width: 52, borderRadius: RADIUS.brand }}
                className="bg-neutral-200"
                source={{ uri: item.profileUrl }}
                placeholder={blurhash}
                contentFit="cover"
                transition={500}
            />

            <View className="flex-1 ml-4">
                <View className="flex-row justify-between items-center mb-1">
                    <Text
                        className="text-lg font-bold flex-1"
                        style={{ color: "#1E293B" }}
                        numberOfLines={1}
                    >
                        {item?.userName}
                    </Text>
                    <Text
                        className="text-xs font-medium"
                        style={{ color: COLORS.muted }}
                    >
                        12:45 PM
                    </Text>
                </View>

                <Text
                    className="text-sm"
                    style={{ color: COLORS.muted }}
                    numberOfLines={1}
                >
                    Last Message preview goes here...
                </Text>
            </View>
        </Pressable>
    );
};
