import { ReactNode } from "react";
import { Text, View } from "react-native";
import { MenuOption } from "react-native-popup-menu";

interface AppMenuItemsProps {
    text: string;
    action: (value: any) => void;
    value: any;
    icon: ReactNode;
}

export const AppMenuItems = ({
    text,
    action,
    value,
    icon,
}: AppMenuItemsProps) => {
    return (
        <MenuOption onSelect={() => action(value)}>
            <View className="px-4 py-2 flex-row justify-between items-center h-10">
                <Text
                    className="text-base font-semibold text-neutral-600"
                    style={{ fontSize: 16 }}
                >
                    {text}
                </Text>
                <View className="opacity-70">{icon}</View>
            </View>
        </MenuOption>
    );
};
