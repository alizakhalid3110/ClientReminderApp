import React from "react";
import { View ,Text,StyleSheet, Image, TouchableOpacity,TextInput} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign'

import * as yup from 'yup';


import { Formik } from "formik";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { getDoc,setDoc,doc } from "firebase/firestore";

import { auth, db } from "../../firebase";

//validation schema:
 const SignupFormSchema=yup.object().shape({
        email:yup
        .string()
        .email('please enter the write email')
        .required('an emails required'),
        password:yup
        .string()
        .min(5,'min your password should atleast 5 characters')
        .required('a password is required'),
        username:yup
        .string()
        .min(4,'user name should atleast 4 characters')
    })


const Signup=({navigation})=>{
  
const onSignUp=async(username,email,password)=>{
    try {
        const authuser=await createUserWithEmailAndPassword(  auth,email,password);
        console.log('user has created!')
        await setDoc(
      doc(db, "reminderUsers", authuser.user.email),
      {
        id: authuser.user.uid,
        name: username,
        mail: authuser.user.email,
      },
      navigation.navigate('Login')
    );
    } catch (error) {
        console.log('error:', error.message)
        
    }
}
   
    return(
         <Formik   
         initialValues={{ username: "",email: "" ,password: ""}}
        onSubmit={(values) => {
  onSignUp(values.username, values.email,values.password,);
}}

        
        validationSchema={SignupFormSchema}
        validateOnMount={true}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          isValid,
          errors,
          touched,
        }) => ( 
         
         
         
         
         
         
        <View style={styles.whole}>
       
          <View>
            <Image source={require('../../assets/book.png')} style={styles.img}/>

            <Text style={styles.heading}>Create account</Text>
            <Text style={styles.heading2}>create to get start today</Text>
          </View>
          <View style={{marginTop:0,}}>
            <TouchableOpacity style={styles.inputs}>
             <AntDesign name="user" size={24} color="gray" />
                <TextInput placeholder="Enter Your Name"
                
                textContentType="username"
                onChangeText={handleChange('username')}
                value={values.username}
                />

            </TouchableOpacity>

            {/* //for email */}

             <TouchableOpacity style={styles.inputs}>

             <AntDesign name="mail" size={23} color="gray" />
                <TextInput placeholder="Email Adress"
                
                textContentType="emailAddress"
                onChangeText={handleChange('email')}
                value={values.email}
                
                />

            </TouchableOpacity>


            {/* for password */}
              <TouchableOpacity style={styles.inputs}>
             <AntDesign name="lock" size={23} color="gray" />
                <TextInput placeholder="Enter password"
                secureTextEntry={true}
                onChangeText={handleChange('password')}
                value={values.password}
                
                
                />
                

            </TouchableOpacity>


          </View>
          <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
            <Text style={styles.btnText}>Sign Up</Text>
          </TouchableOpacity>


        </View>
          )}
        </Formik>
    );
};

export default Signup;




const styles=StyleSheet.create({
    whole:{
        backgroundColor:'#fdf9f9ea',
        flex:1,
        padding:40,
    
    
    },
    img:{
        height:150,width:150,alignSelf:'center',marginTop:30
    },
    heading:{
        color:'black',
        fontWeight:500,
        fontSize:25,
        marginTop:30
    },
    heading2:{
        color:'gray'
    },
    inputs:{
        backgroundColor:'white',
        padding:10,
        height:55,
        borderRadius:15,
        elevation:1,
        flexDirection:'row',
        gap:15,
        marginTop:20
    },
    btn:{
  backgroundColor: "#6953e4",
  padding:13,
  marginTop:40,
  borderRadius:15
    },
    btnText:{
        color:'#e5e3e3',
        textAlign:'center',
        fontWeight:500,
        fontSize:15
    }

})