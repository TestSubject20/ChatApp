//import { AppMenuItems } from '@/components';
import { useAuth } from "@/context/auth-context";
import { Image } from "expo-image";
import { Platform, Text, View } from "react-native";
import { Menu, MenuOptions, MenuTrigger } from "react-native-popup-menu";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { blurhash, COLORS } from "../constants/theme";
import { AppMenuItems } from "@/components/shared/AppMenuItem";
import { AntDesign, Feather } from "@expo/vector-icons";

export const HomeHeader = () => {
    const { myUser, logout } = useAuth();
    const { top } = useSafeAreaInsets();

    const handleProfile = () => {
        /* Navigate to profile */
    };
    const handleLogOut = async () => {
        await logout();
    };
    const paddingTop = Platform.OS === "ios" ? top : top + 10;

    return (
        <View
            style={{ paddingTop }}
            className="flex-row justify-between items-center px-screen-edge pb-5 bg-primary rounded-b-[36px] shadow-lg shadow-primary/20"
        >
            <View>
                <Text className="text-3xl font-bold text-white tracking-tight">
                    Chats
                </Text>
            </View>

            <View>
                <Menu>
                    <MenuTrigger>
                        <Image
                            className="h-12 w-12 rounded-full border-2 border-white/50"
                            source={{ uri: myUser?.profileUrl }}
                            placeholder={blurhash}
                            contentFit="cover"
                            transition={500}
                        />
                    </MenuTrigger>

                    <MenuOptions
                        customStyles={{
                            optionsContainer: {
                                borderRadius: 16,
                                marginTop: 55,
                                marginLeft: Platform.OS === "ios" ? -10 : -20,
                                backgroundColor: "white",
                                padding: 4,
                                width: 170,
                                elevation: 10,
                                shadowOpacity: 0.1,
                                shadowRadius: 10,
                                shadowOffset: { width: 0, height: 5 },
                            },
                        }}
                    >
                        <AppMenuItems
                            text="Profile"
                            action={handleProfile}
                            value={null}
                            icon={
                                <Feather
                                    name="user"
                                    size={20}
                                    color={COLORS.muted}
                                />
                            }
                        />

                        <View className="h-[1px] bg-neutral-100 my-1 w-[90%] self-center" />
                        {/* Standardized Divider */}

                        <AppMenuItems
                            text="Sign Out"
                            action={handleLogOut}
                            value={null}
                            icon={
                                <AntDesign
                                    name="logout"
                                    size={20}
                                    color={COLORS.muted}
                                />
                            }
                        />
                    </MenuOptions>
                </Menu>
            </View>
        </View>
    );
};
