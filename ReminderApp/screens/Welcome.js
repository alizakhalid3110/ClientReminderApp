import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
} from "react-native";
import { useEffect } from "react";

const Welcome = ({navigation}) => {
   useEffect(()=>{
    
      const timer=setTimeout(()=>{
        navigation.replace('Login')
      },4000)
  
        return () => clearTimeout(timer);
    })
  return (
    <ImageBackground
      source={{
        uri: "https://png.pngtree.com/thumb_back/fh260/background/20210529/pngtree-purple-multi-layer-gradient-abstract-background-image_722982.jpg",
      }}
      style={styles.whole}
      imageStyle={styles.bgImage}
    >
        {/* <Image source={{uri:'https://marketplace.canva.com/EAFrc0nHhxY/1/0/1600w/canva-brown-and-white-doodle-reminder-note-instagram-post-QxZbUh0jBXw.jpg'}} 
        style={styles.imge2}
        /> */}
      <View style={styles.overlay}>
        <Image
          source={{
            uri: "https://static.vecteezy.com/system/resources/thumbnails/011/997/118/small_2x/3d-bell-reminder-notification-alert-or-alarm-ecommerce-icon-for-application-website-ui-on-isolated-background-free-png.png",
          }}
          style={styles.bell}
        />

        <Text style={styles.title}>
          Auto Reminders {"\n"}& Follow-Ups
        </Text>

        <Text style={styles.subtitle}>
          Never miss a follow-up.{"\n"}
          Stay organized, stay ahead.
        </Text>
      </View>
    </ImageBackground>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  whole: {
    flex: 1,
    backgroundColor: "#3C28B4",
  },

  bgImage: {
    opacity: 0.18,
    resizeMode: "cover",
  },

  overlay: {
   
    paddingHorizontal: 25,
    alignItems:'center',
    justifyContent:'center',
    marginTop:'40%'
  },

  bell: {
    height: 250,
    width: 250,
    marginBottom: 30,
  },

  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 42,
  },

  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
    lineHeight: 24,
  },
  imge2:{
    height:80,width:80,borderRadius:80,marginTop:'40%',marginLeft:40
  }
});