import { Slot, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { MenuProvider } from "react-native-popup-menu";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthContextProvider, useAuth } from "../context/auth-context";
import "../global.css";

const MainLayout = () => {
  const { isAuthenticated } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {    
    if (typeof isAuthenticated === 'undefined') { return; } 
    else { const inAppGroup = segments[0] === "(app)";
           const inAuthGroup = segments[0] === "sign-in" || segments[0] === "sign-up";

           if (isAuthenticated === true && inAppGroup === false) { router.replace("/(app)/home"); } 
           else if (isAuthenticated === false && inAuthGroup === false) { router.replace("/sign-in"); }
           else { }
    }
  }, [isAuthenticated, segments]);

  return (<Slot />);
}

const RootLayout = () => {
  return (
    <SafeAreaProvider>
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <AuthContextProvider>
          <MenuProvider customStyles={ {backdrop: {backgroundColor: 'transparent'}} }>
            <MainLayout /> 
          </MenuProvider>
        </AuthContextProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}

export default RootLayout;
