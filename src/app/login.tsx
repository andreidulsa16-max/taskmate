import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, useWindowDimensions } from 'react-native';
import { Link, router } from 'expo-router';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { width } = useWindowDimensions();
  const submit = () => {
    if (!username.trim() || !password) { Alert.alert('Missing details', 'Please enter your username and password.'); return; }
    router.replace('/');
  };
  return <View style={styles.page}>
    <View style={[styles.header, { paddingHorizontal: width < 500 ? 4 : 24 }]}>
      <Link href="/" asChild><Pressable style={styles.brandRow}><View style={styles.brandIcon}><Text style={styles.check}>✓</Text></View><Text style={styles.brand}>TaskMate</Text></Pressable></Link>
      <Text style={styles.edition}>Academic Project Edition</Text>
    </View>
    <View style={styles.center}>
      <View style={[styles.card, { width: Math.min(width - 32, 430) }]}>
        <View style={styles.intro}>
          <View style={styles.loginIcon}><Text style={{color:'#4f46e5',fontSize:22}}>↪</Text></View>
          <Text style={styles.title}>Student Login</Text>
          <Text style={styles.subtitle}>Sign in to access your tasks and project dashboard</Text>
        </View>
        <Text style={styles.label}>USERNAME</Text>
        <TextInput value={username} onChangeText={setUsername} placeholder="e.g. alex_miller" autoCapitalize="none" style={styles.input} />
        <Text style={[styles.label,{marginTop:16}]}>PASSWORD</Text>
        <View style={styles.passwordRow}><TextInput value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry={!showPassword} style={[styles.input,{flex:1,marginBottom:0,borderWidth:0}]} /><Pressable onPress={() => setShowPassword(!showPassword)} style={styles.show}><Text style={styles.showText}>{showPassword ? 'Hide' : 'Show'}</Text></Pressable></View>
        <Pressable onPress={submit} style={styles.button}><Text style={styles.buttonText}>Log In  →</Text></Pressable>
      </View>
    </View>
    <Text style={styles.footer}>TaskMate • Interactive Task Management & Planning Project</Text>
  </View>;
}
const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:'#faf8ff',padding:20,justifyContent:'space-between'},
  header:{width:'100%',maxWidth:1100,alignSelf:'center',flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingVertical:10,gap:10},
  brandRow:{flexDirection:'row',alignItems:'center',gap:10},
  brandIcon:{width:40,height:40,borderRadius:12,backgroundColor:'#4f46e5',alignItems:'center',justifyContent:'center'},
  check:{color:'#fff',fontSize:23,fontWeight:'900'}, brand:{fontSize:21,fontWeight:'800',color:'#0f172a'},
  edition:{fontSize:10,fontWeight:'700',color:'#4338ca',backgroundColor:'#eef2ff',padding:8,borderRadius:20,overflow:'hidden'},
  center:{flex:1,justifyContent:'center',alignItems:'center',paddingVertical:25},
  card:{backgroundColor:'#fff',borderWidth:1,borderColor:'#f1f5f9',borderRadius:20,padding:28,elevation:5},
  intro:{alignItems:'center',marginBottom:28,gap:8},
  loginIcon:{width:48,height:48,borderRadius:15,backgroundColor:'#eef2ff',alignItems:'center',justifyContent:'center'},
  title:{fontSize:25,fontWeight:'900',color:'#0f172a'}, subtitle:{fontSize:12,color:'#64748b',textAlign:'center',lineHeight:18},
  label:{fontSize:10,fontWeight:'900',letterSpacing:1,color:'#334155',marginBottom:8},
  input:{backgroundColor:'#f8fafc',borderWidth:1,borderColor:'#e2e8f0',borderRadius:11,paddingHorizontal:13,paddingVertical:12,fontSize:13,color:'#0f172a',marginBottom:2},
  passwordRow:{flexDirection:'row',alignItems:'center',borderWidth:1,borderColor:'#e2e8f0',borderRadius:11,backgroundColor:'#f8fafc'},
  show:{paddingHorizontal:12},showText:{fontSize:11,fontWeight:'800',color:'#64748b'},
  button:{backgroundColor:'#4f46e5',borderRadius:12,padding:14,alignItems:'center',marginTop:24},
  buttonText:{color:'#fff',fontWeight:'900',fontSize:13},footer:{textAlign:'center',fontSize:10,color:'#94a3b8',paddingVertical:8},
});
