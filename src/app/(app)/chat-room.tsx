import { ChatMessageList, ChatRoomHeader } from "@/components";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    addDoc,
    collection,
    doc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    setDoc,
    Timestamp,
} from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, TextInput, View } from "react-native";
import { useKeyboardHandler } from "react-native-keyboard-controller";
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { db } from "../../apis/firebase-config";
import { COLORS } from "../../constants/theme";
import { useAuth } from "../../context/auth-context";

export interface iMessage {
    id?: string;
    userId: string;
    text: string;
    profileUrl: string;
    senderName: string;
    createdAt: Timestamp;
}

const ChatRoom = () => {
    const { userId, userName, profileUrl } = useLocalSearchParams<{
        userId: string;
        userName: string;
        profileUrl: string;
    }>();
    const { myUser } = useAuth();
    const [messages, setMessages] = useState<iMessage[]>([]);
    const textRef = useRef("");
    const inputRef = useRef<TextInput>(null);
    const keyboardHeight = useSharedValue(0);
    const insets = useSafeAreaInsets();

    useKeyboardHandler({
        onMove: (event) => { "worklet"; keyboardHeight.value = event.height; },
        onEnd: (event) => { "worklet"; keyboardHeight.value = event.height; },
    }, []);

    const animatedContentStyle = useAnimatedStyle(() => ({
        flex: 1, transform: [{ translateY: -keyboardHeight.value }]
    }));

    const animatedPaddingStyle = useAnimatedStyle(() => {
        const basePadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 48);
        return {
            paddingBottom: interpolate(keyboardHeight.value, [0, 50], [basePadding, 10], "clamp"),
        };
    });

    const getRoomId = (userId1: string, userId2: string) => {
        return [userId1, userId2].sort().join("-");
    };

    useEffect(() => {
        if (!myUser?.id || !userId) return;

        const roomId = getRoomId(myUser.id, userId);
        const messagesRef = collection(doc(db, "rooms", roomId), "messages");
        
        // IMPORTANT: This 'orderBy' often requires an INDEX in Firebase
        const qry = query(messagesRef, orderBy("createdAt", "asc"));

        const unsubscribe = onSnapshot(qry, (snapshot) => {
            const fetchedMessages = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            })) as iMessage[];
            setMessages(fetchedMessages);
        });

        return () => unsubscribe();
    }, [myUser?.id, userId]);

    const handleSendMessage = async () => {
        const messageText = textRef.current.trim();
        if (!messageText || !myUser?.id || !userId) return;

        try {
            const roomId = getRoomId(myUser.id, userId);
            const roomRef = doc(db, "rooms", roomId);
            
            inputRef.current?.clear();
            textRef.current = "";

            await setDoc(roomRef, {
                roomId,
                lastMessage: messageText,
                updatedAt: serverTimestamp(),
            }, { merge: true });

            await addDoc(collection(roomRef, "messages"), {
                userId: myUser.id,
                text: messageText,
                // FIXED: Using || instead of !== undefined ||
                senderName: myUser.userName || "User",
                profileUrl: myUser.profileUrl || "",
                createdAt: serverTimestamp(),
            });
        } catch (error) {
            console.error("Send Error:", error);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: COLORS.background }}>
            <StatusBar style="dark" />
            <View style={{ paddingTop: insets.top, backgroundColor: "white", zIndex: 10 }}>
                <ChatRoomHeader userName={userName} profileUrl={profileUrl} />
            </View>
            <View style={{ height: 1, backgroundColor: "#E2E8F0", zIndex: 10 }} />

            <Animated.View style={animatedContentStyle}>
                <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
                    <ChatMessageList messages={messages} currentUser={myUser} />
                </View>

                <Animated.View style={[{ backgroundColor: "white", borderTopWidth: 1, borderTopColor: "#F1F5F9", paddingHorizontal: 16, paddingTop: 8 }, animatedPaddingStyle]}>
                    <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#F1F5F9", borderRadius: 16, height: 56, paddingHorizontal: 15 }}>
                        <TextInput
                            ref={inputRef}
                            onChangeText={(value) => (textRef.current = value)}
                            placeholder="Type message..."
                            style={[{ flex: 1, fontSize: 16, color: "#1E293B", height: "100%" }, Platform.select({ web: { outlineStyle: "none" } as any })]}
                            onSubmitEditing={handleSendMessage}
                            blurOnSubmit={false}
                        />
                        <Pressable onPress={handleSendMessage} style={{ backgroundColor: "#3b82f6", padding: 10, borderRadius: 999 }}>
                            <Feather name="send" size={20} color="white" />
                        </Pressable>
                    </View>
                </Animated.View>
            </Animated.View>
        </View>
    );
};

export default ChatRoom;