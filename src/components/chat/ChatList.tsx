import { useRouter } from "expo-router";
import { FlatList, View } from "react-native";
import { SPACING } from "../../constants/theme";
import { User } from "../../context/auth-context";
import { ChatItem } from "./ChatItem";

interface ChatListProps {
    users: User[];
}

export const ChatList = ({ users }: ChatListProps) => {
    const router = useRouter();

    return (
        <View className="flex-1">
            <FlatList
                data={users}
                contentContainerStyle={{
                    paddingHorizontal: SPACING.screenEdge,
                    paddingVertical: 10,
                }}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <ChatItem
                        noBorder={index + 1 === users.length}
                        router={router}
                        item={item}
                        index={index}
                    />
                )}
            />
        </View>
    );
};
