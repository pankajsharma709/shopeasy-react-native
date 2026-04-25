import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { useContext } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import CartScreen from "../screens/CartScreen";
import LoginScreen from "../screens/LoginScreen";
import ProductsScreen from "../screens/ProductsScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { token, loading, logout } = useContext(AuthContext);
  const { clearCart } = useContext(CartContext);

  const handleLogout = async () => {
    await logout();
    clearCart();
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!token) return <LoginScreen />;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerTitleAlign: "left",

         
          headerStyle: {
            backgroundColor: "#fff",
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: "600",
          },

          
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={{
                marginRight: 15,
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: "#357df3",
                borderRadius: 20,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>Logout</Text>
            </TouchableOpacity>
          ),

        
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === "Products") {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name === "Cart") {
              iconName = focused ? "cart" : "cart-outline";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },

          tabBarActiveTintColor: "#357df3",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen
          name="Products"
          component={ProductsScreen}
          options={{ title: "Products" }}
        />

        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{ title: "Cart" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
