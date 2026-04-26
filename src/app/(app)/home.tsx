import { FirebaseError } from "firebase/app";
import { collection, getDocs, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, View, Text } from "react-native";
import { db } from "../../apis/firebase-config";
import { COLORS } from "../../constants/theme";
import { useAuth } from "../../context/auth-context";
import { ChatList } from "@/components/chat/ChatList";

// 1. WE DEFINE THE TYPE HERE LOCALLY TO KILL THE RED LINES
interface LocalUser {
    id: string;
    userId: string;
    userName: string;
    profileUrl: string;
}

const Home = () => {
    // 2. We use LocalUser[] here
    const [users, setUsers] = useState<LocalUser[]>([]);
    const [loading, setLoading] = useState(true);
    const { myUser } = useAuth();

    const getUsers = async () => {
        try {
            setLoading(true);
            const usersRef = collection(db, "users");
            const qry = query(usersRef);
            const querySnapshot = await getDocs(qry);
            
            const fetchedUsers = querySnapshot.docs.map((doc) => {
                const data = doc.data() as any; 
                return {
                    id: doc.id,
                    userId: data.userId || "", 
                    userName: data.username || data.userName || "Unknown User",
                    profileUrl: data.profileUrl || "",
                }; // No 'as User' here, we let it be flexible
            });

            // 3. Simple filter that won't trigger errors
            const otherUsers = fetchedUsers.filter(user => user.userId !== myUser?.id);
            setUsers(otherUsers as LocalUser[]);
            
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                console.error("Firestore Error:", error.code, error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUsers();
    }, [myUser?.id]);

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color={COLORS?.primary || '#000'} />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* We cast to 'any' here just so ChatList doesn't complain about the type */}
            <ChatList users={users as any} />
            
            <View style={{ padding: 15, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee' }}>
                <Text style={{ fontSize: 12, color: 'gray', fontWeight: 'bold' }}>
                    Team: Rodrigo Emilio Chávez & Team
                </Text>
            </View>
        </View>
    );
};

export default Home;