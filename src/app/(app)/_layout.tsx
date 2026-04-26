import { HomeHeader } from "@/components";
import { Stack } from "expo-router";

const AppLayout = () => {
  return ( 
    <Stack screenOptions={ {headerShown: false, animation: 'slide_from_right'} }>
      <Stack.Screen name="home" options={ {headerShown: true, header: () => <HomeHeader />} }/>
      <Stack.Screen name="chat-room" options={ {headerShown: false, presentation: 'card'} } />
    </Stack>
  );
}
export default AppLayout;
