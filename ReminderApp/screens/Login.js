import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";


import { Formik } from "formik";
import * as yup from "yup";


import { useNavigation } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";
import { auth } from "../../firebase";

// Validation Schema
const LoginFormSchema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("An email is required"),

  password: yup
    .string()
    .min(6, "Your password should be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const navigation = useNavigation();

  const [showPassword, setShowPassword] = useState(false);

  const onLogin = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth,email, password);

      console.log("Firebase Login Successful", email);

      navigation.replace("Tabs");
    } catch (error) {
      Alert.alert(error.message);
    }
  };

  return (
    <View
      style={{
        flex: 1,
     backgroundColor:'#faf5f5ea',
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={LoginFormSchema}
        validateOnMount={true}
        onSubmit={(values) => {
          onLogin(values.email, values.password);
        }}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          isValid,
        }) => (
          <View
            style={{
              width: "100%",
              alignItems: "center",
            }}
          >
            {/* Heading */}
            <Text
              style={{
                color: "black",
                fontSize: 28,
                fontWeight: "bold",
                marginBottom: 40,
              }}
            >
              Hey, Welcome Back 👋
            </Text>

            {/* Email Input */}
            <View
              style={{
                width: "82%",
                borderWidth: 1,
                borderColor: "gray",
                borderRadius: 20,
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 15,
                height: 50,
                 backgroundColor:'white',
                elevation:1
              }}
            >
              <Ionicons
                name="mail-outline"
                size={22}
                color="gray"
              />

              <TextInput
                placeholder="Enter Email"
                placeholderTextColor="gray"
                textContentType="emailAddress"
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  flex: 1,
                  color: "gray",
                  marginLeft: 10,
                }}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
            </View>

            {touched.email && errors.email && (
              <Text
                style={{
                  color: "red",
                  marginTop: 5,
                  width: "80%",
                }}
              >
                {errors.email}
              </Text>
            )}

            {/* Password Input */}
            <View
              style={{
                width: "82%",
                borderWidth: 1,
                borderColor: "gray",
                borderRadius: 20,
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 15,
                height: 50,
                marginTop: 20,
                backgroundColor:'white',
                elevation:1
              }}
            >
              <Ionicons
                name="lock-closed-outline"
                size={22}
                color="gray"
              />

              <TextInput
                placeholder="Enter Password"
                placeholderTextColor="gray"
                secureTextEntry={!showPassword}
                style={{
                  flex: 1,
                  color: "gray",
                  marginLeft: 10,
                   
                }}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={
                    showPassword
                      ? "eye-outline"
                      : "eye-off-outline"
                  }
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>

            {touched.password && errors.password && (
              <Text
                style={{
                  color: "red",
                  marginTop: 5,
                  width: "80%",
                }}
              >
                {errors.password}
              </Text>
            )}

            {/* Login Button */}
            <TouchableOpacity
              disabled={!isValid}
              onPress={handleSubmit}
              style={{
                width: "82%",
                height: 50,
                backgroundColor: isValid ? "#5b42e6" : "#5b42e6",
                borderRadius: 20,
                justifyContent: "center",
                alignItems: "center",
                marginTop: 35,
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "bold",
                }}
              >
                Login
              </Text>
            </TouchableOpacity>

            {/* Footer */}
            <View
              style={{
                flexDirection: "row",
                marginTop: 30,
              }}
            >
              <Text
                style={{
                  color: "black",
                  fontSize: 14,
                }}
              >
                Don't have an account?
              </Text>

              <TouchableOpacity
                onPress={() => navigation.navigate("Sign up")}
              >
                <Text
                  style={{
                    color: "#5b42e6",
                    marginLeft: 5,
                    fontSize: 14,
                    fontWeight: "bold",
                  }}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
};

export default Login;