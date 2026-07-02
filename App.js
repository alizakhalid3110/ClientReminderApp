import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,Alert} from 'react-native';

import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useEffect } from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { useState } from 'react';
import AllReminders from './ReminderApp/AllReminders';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Notifications from 'expo-notifications'



//components:

import Add from './ReminderApp/screens/Add';
import Welcome from './ReminderApp/screens/Welcome';
import Login from './ReminderApp/screens/Login';
import Signup from './ReminderApp/screens/signup';
import Home from './ReminderApp/screens/Home';
import Edit from './ReminderApp/screens/edit';
import Calender from './ReminderApp/Calender';




  const Stack=createNativeStackNavigator();
  const Tab=createBottomTabNavigator();
export default function App({navigation}) {
   const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

//function for permission for notification:
// const requestPermission = async() => {

// const { status } =
// await Notifications.requestPermissionsAsync();

// if(status !== 'granted'){

// Alert.alert(
// 'Notification permission denied'
// )

// }

// }
useEffect(() => {

const unsubscribe = onAuthStateChanged(
auth,
(user)=>{
setUser(user);
setLoading(false);
}
);



return unsubscribe;

},[]);



function Tabs(){



  return(
   
        <Tab.Navigator screenOptions={{headerShown:false,tabBarShowLabel:false}}>
        <Tab.Screen name='home' component={Home} 
      options={{
        tabBarIcon:({focused})=>(
          <Ionicons name=  {focused ? "home":'home-outline'} size={25} color={focused ? '#5b42e6':'black'}/>
        )
      }}
        />
          <Tab.Screen name='add' component={Add} 
options={{
  tabBarIcon:({focused})=>(

    <Ionicons name={focused ? 'add-circle':"add-circle-outline" }size={26}color={focused ? '#5b42e6':'black'} />

  )
}}

          />
          <Tab.Screen name='All' component={AllReminders}
          
          options={{
            tabBarIcon:({focused})=>(
              <MaterialCommunityIcons name={ focused ? "bell-alert":"bell-alert-outline"} size={24} color={focused ? '#5b42e6':'black'} />
            )
          }}
          />
          <Tab.Screen name='cal' component={Calender} 
          options={{
            tabBarIcon:({focused})=>(
              <Ionicons name={  focused ?   "calendar": "calendar-outline"} size={25} color={focused ? '#5b42e6':'black'} />
            )
            
          
          }}
          
          />
 

        

      </Tab.Navigator>
   
  )

  if (loading) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Loading...</Text>
    </View>
  );
}



}
  return (
    <NavigationContainer>
<Stack.Navigator  
screenOptions={{
  headerShown:false
}}
>
  {
    user ?(
      <>
        <Stack.Screen name='Tabs' component={Tabs}/>
       
      </>
    ):(
      <>
       <Stack.Screen name='welcome' component={Welcome}
       
       />
  <Stack.Screen name='Login' component={Login}/>
  <Stack.Screen name='Sign up' component={Signup}/>
  <Stack.Screen name='Tabs' component={Tabs}/>
 
 
      </>
    )
    
  }
    <Stack.Screen name='Edit' component={Edit}/>
 

</Stack.Navigator>
    </NavigationContainer>
  );
}









// import React from "react";
// import { View, Text } from "react-native";
// import { useState, useEffect } from "react";

// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { NavigationContainer } from "@react-navigation/native";



// import Home from "./FoodrecipieApp/Screens/Home";
// import Welcome from "./FoodrecipieApp/Screens/Welcome";
// import MenuDesc from "./FoodrecipieApp/Screens/menudesc";


// const Stack = createNativeStackNavigator();



// const Main =({navigation})=>{






//     return(
//         <NavigationContainer>
// <Stack.Navigator screenOptions={{
//   headerShown:false
// }}>
//        <Stack.Screen name="Welcome" component={Welcome}/>
//      <Stack.Screen name="Home" component={Home}/>
//      <Stack.Screen name="MenuDesc" component={MenuDesc}/>
    
 
// </Stack.Navigator>
//         </NavigationContainer>
//     )
// };





// export default Main;










//weathr App----------------------------

// import React, { useState } from "react";
// import {
//   StyleSheet,
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   Image,
//   TouchableOpacity,
//   ActivityIndicator,
//   FlatList,
// } from "react-native";
// import Feather from '@expo/vector-icons/Feather';
// import { SafeAreaView } from "react-native-safe-area-context";
// import { LinearGradient } from "expo-linear-gradient";


// // Small reusable forecast card component
// const ForecastCard = ({ day }) => {
//   const icon = day?.day?.condition?.icon
//     ? `https:${day.day.condition.icon}`
//     : null;

//   return (
//     <View style={styles.forecastCard}>
//       <Text style={styles.forecastDate}>{day.date}</Text>
//       {icon ? (
//         <Image source={{ uri: icon }} style={styles.forecastIcon} />
//       ) : (
//         <View style={{ height: 50 }} />
//       )}
//       <Text style={styles.forecastText}>{day.day.condition.text}</Text>
//       <Text style={styles.forecastTemp}>
//         {Math.round(day.day.avgtemp_c)}°C  •  H: {Math.round(day.day.maxtemp_c)}°C
//       </Text>
//       <Text style={styles.forecastTemp}>L: {Math.round(day.day.mintemp_c)}°C</Text>
//     </View>
//   );
// };

// export default function App() {
//   const [showweather, setShowWeather] = useState(null);
//   const [forecast, setForecast] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const API_KEY = "6b94b75fdfaa424788d20924251509"; // keep as you used

//   const currentUrl = (q) =>
//     `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(
//       q
//     )}`;
//   const forecastUrl = (q) =>
//     `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
//       q
//     )}&days=7&aqi=no&alerts=no`;

//   const fetchForecast = async (q) => {
//     try {
//       const res = await fetch(forecastUrl(q));
//       const data = await res.json();
//       console.log("Full Forecast Response:", data);
//       if (data && data.forecast && data.forecast.forecastday) {
//         console.log("7-Day Forecast Data:", data.forecast.forecastday);
//         setForecast(data.forecast.forecastday);
//       } else {
//         console.log("Forecast data not present:", data);
//         setForecast(null);
//       }
//     } catch (err) {
//       console.error("Error fetching forecast:", err);
//       setForecast(null);
//     }
//   };

//   const fetchWeather = async () => {
//     setError(null);
//     if (!searchQuery || searchQuery.trim() === "") {
//       setShowWeather(null);
//       setForecast(null);
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await fetch(currentUrl(searchQuery));
//       const wdata = await res.json();
//       console.log("Current Weather Data:", wdata);

//       if (wdata && wdata.error) {
//         setError(wdata.error.message || "Location not found");
//         setShowWeather(null);
//         setForecast(null);
//       } else {
//         setShowWeather(wdata);
//         // fetch forecast and keep it just for console and UI
//         await fetchForecast(searchQuery);
//       }
//     } catch (err) {
//       console.error("Error fetching weather:", err);
//       setError(String(err));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient
//       colors={["#1C3A57", "#F5B642", "#2B5C59"]}
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 1 }}
//       style={{ flex: 1 }}
//     >
//       <SafeAreaView style={{ flex: 1 }}>
//         <ScrollView contentContainerStyle={styles.container}>
//           <View style={styles.searchRow}>
//             <TextInput
//               placeholder="Search city or zip"
//               placeholderTextColor="#333"
//               value={searchQuery}
//               onChangeText={setSearchQuery}
//               style={styles.input}
//               returnKeyType="search"
//               onSubmitEditing={fetchWeather}
//             />
//             <TouchableOpacity style={styles.searchBtn} onPress={fetchWeather}>
//              <Feather name="search" size={24} color="black" />
//             </TouchableOpacity>
//           </View>

//           {loading && <ActivityIndicator size="large" color="#fff" />}

//           {error ? (
//             <Text style={styles.errorText}>{error}</Text>
//           ) : null}

//           <View style={styles.centerBlock}>
//             <Text style={styles.conditionText}>
//               {showweather ? showweather.current.condition.text : "Sunny"}
//             </Text>

//             <Image
//               source={require("./assets/w4logo.png")}
//               style={styles.logo}
//             />

//             <Text style={styles.tempText}>
//               {showweather ? `${showweather.current.temp_c}°C` : "20°C"}
//             </Text>

//             <Text style={styles.cityText}>
//               {showweather
//                 ? `${showweather.location.country}, ${showweather.location.name}`
//                 : "NEW YORK"}
//             </Text>
//           </View>

//           <View style={styles.metricsRow}>
//             <View style={styles.metricItem}>
//               <Image source={require("./assets/water.png")} style={styles.metricIcon} />
//               <Text style={styles.metricText}>
//                 {showweather ? `${showweather.current.dewpoint_c ?? "N/A"}°C` : "34°C"}
//               </Text>
//             </View>

//             <View style={styles.metricItem}>
//               <Image source={require("./assets/haze.png")} style={styles.metricIcon} />
//               <Text style={styles.metricText}>
//                 {showweather ? `${showweather.current.wind_kph} kph` : "34km"}
//               </Text>
//             </View>

//             <View style={styles.metricItem}>
//               <Image source={require("./assets/haze.png")} style={styles.metricIcon} />
//               <Text style={styles.metricText}>
//                 {showweather ? `${showweather.current.pressure_in} in` : "23mb"}
//               </Text>
//             </View>
//           </View>

//           {/* Forecast UI: horizontal scroll of ForecastCard components */}
//           {forecast && (
//             <View style={{ width: "100%" }}>
//               <Text style={styles.forecastTitle}>7-Day Forecast</Text>
//               <FlatList
//                 data={forecast}
//                 horizontal
//                 keyExtractor={(item) => item.date}
//                 showsHorizontalScrollIndicator={false}
//                 contentContainerStyle={{ paddingHorizontal: 12 }}
//                 renderItem={({ item }) => <ForecastCard day={item} />}
//               />
//             </View>
//           )}

//           {/* Console-only section hint */}
//           <View style={{ marginVertical: 20 }}>
          
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingVertical: 20,
//     alignItems: "center",
//   },
//   searchRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: "100%",
//     paddingHorizontal: 20,
//     marginBottom: 10,
//   },
//   input: {
//     backgroundColor: "white",
//     flex: 1,
//     padding: 12,
//     borderRadius: 12,
//     marginRight: 10,
//   },
//   searchBtn: {
//     backgroundColor: "white",
//     height: 44,
//     width: 44,
//     borderRadius: 22,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   centerBlock: {
//     alignItems: "center",
//     marginTop: 20,
//   },
//   conditionText: {
//     fontSize: 18,
//     color: "#f5f5faff",
//     fontWeight: "600",
//   },
//   logo: { height: 160, width: 160, marginVertical: 10 },
//   tempText: { fontSize: 28, color: "#fff", fontWeight: "700" },
//   cityText: { fontSize: 16, color: "#fff", marginTop: 6 },
//   metricsRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width: "90%",
//     marginTop: 20,
//   },
//   metricItem: { alignItems: "center" },
//   metricIcon: { height: 28, width: 28, marginBottom: 6 },
//   metricText: { color: "#fff" },
//   forecastTitle: {
//     color: "#fff",
//     fontSize: 18,
//     marginLeft: 14,
//     marginVertical: 10,
//     fontWeight: "600",
//   },
//   forecastCard: {
//     backgroundColor: "rgba(255,255,255,0.12)",
//     padding: 10,
//     borderRadius: 12,
//     marginRight: 10,
//     alignItems: "center",
//     width: 140,
//   },
//   forecastDate: { color: "#fff", fontSize: 12, marginBottom: 6 },
//   forecastIcon: { height: 48, width: 48, marginBottom: 6 },
//   forecastText: { color: "#fff", fontSize: 12, textAlign: "center" },
//   forecastTemp: { color: "#fff", fontSize: 13, marginTop: 4 },
//   errorText: { color: "#ffdddd", marginTop: 10 },
// });




