import { useRef } from "react";
import { FlatList } from "react-native";
import { iMessage } from "../../../src/app/(app)/chat-room";
import { SPACING } from "../../constants/theme";
import { ChatMessageItem } from "./ChatMessageItem";

interface ChatMessageListProps {
    messages: iMessage[];
    currentUser: any;
}

export const ChatMessageList = ({
    messages,
    currentUser,
}: ChatMessageListProps) => {
    const flatListRef = useRef<FlatList>(null);

    return (
        <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={({ item }) => (
                <ChatMessageItem message={item} currentUser={currentUser} />
            )}
            keyExtractor={(item, index) => item.id || index.toString()}
            onContentSizeChange={() =>
                flatListRef.current?.scrollToEnd({ animated: true })
            }
            onLayout={() =>
                flatListRef.current?.scrollToEnd({ animated: true })
            }
            style={{ flex: 1 }}
            contentContainerStyle={{
                paddingHorizontal: SPACING.screenEdge,
                paddingVertical: 10,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        />
    );
};
