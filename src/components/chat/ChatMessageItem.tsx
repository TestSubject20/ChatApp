import { Text, View } from "react-native";
import { COLORS, RADIUS } from "../../constants/theme";

export const ChatMessageItem = ({ message, currentUser }: any) => {
    const isMyMessage = currentUser?.id === message.userId;

    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: isMyMessage ? "flex-end" : "flex-start",
                marginBottom: 12,
            }}
        >
            <View
                style={{
                    maxWidth: "80%",
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: RADIUS.brand,
                    backgroundColor: isMyMessage
                        ? COLORS.primary
                        : COLORS.inputBg,
                    borderWidth: isMyMessage ? 0 : 1,
                    borderColor: COLORS.border,
                    borderBottomRightRadius: isMyMessage ? 4 : RADIUS.brand,
                    borderBottomLeftRadius: isMyMessage ? RADIUS.brand : 4,
                }}
            >
                <Text
                    style={{
                        color: isMyMessage ? "white" : "#1E293B",
                        fontSize: 16,
                        lineHeight: 22,
                    }}
                >
                    {message.text}
                </Text>
            </View>
        </View>
    );
};
