import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { PageShell, s } from './shared';

const metrics = [
  { label: 'TOTAL TASKS', value: '28', note: '7 Active Projects • Target: 30' },
  { label: 'COMPLETED', value: '22', note: '↑ +14% vs last week (78.5%)', green: true },
  { label: 'PENDING', value: '5', note: 'Within schedule • Due by Sun' },
  { label: 'OVERDUE', value: '1', note: 'Physics Lab Prep → Resolve', red: true },
];
const bars = [{day:'Mon',height:120},{day:'Tue',height:90},{day:'Wed ★',height:150},{day:'Thu',height:110},{day:'Fri',height:135},{day:'Sat',height:60},{day:'Sun',height:75}];
export default function StatisticsScreen() {
  const [period, setPeriod] = useState('This Week');
  return <PageShell active="statistics">
    <View style={s.row}><View style={{flex:1}}><Text style={s.heading}>Productivity & Analytics</Text><Text style={s.subtitle}>Review weekly output velocity, completion depth, and workload allocation.</Text></View></View>
    <View style={{flexDirection:'row',gap:8}}>{['This Week','This Month'].map(p=><Pressable key={p} onPress={()=>setPeriod(p)} style={[styles.period,period===p&&styles.periodActive]}><Text style={[styles.periodText,period===p&&{color:'#fff'}]}>{p}</Text></Pressable>)}</View>
    <View style={styles.banner}><Text style={{fontSize:25}}>🔥</Text><View style={{flex:1,gap:5}}><Text style={styles.bannerTitle}>4–day streak! You are on fire 🔥</Text><Text style={styles.bannerNote}>You're 12% more productive than last week. Complete 3 more tasks by Friday to beat your high score.</Text></View><View><Text style={styles.avgLabel}>AVG. FOCUS</Text><Text style={styles.avgValue}>4.8 hrs/day</Text></View></View>
    <View style={styles.metrics}>{metrics.map(m=><View key={m.label} style={[s.card,styles.metric,m.red&&styles.metricRed]}><Text style={[styles.metricLabel,m.red&&{color:'#e11d48'}]}>{m.label}</Text><Text style={[styles.metricValue,m.red&&{color:'#e11d48'}]}>{m.value}</Text><Text style={[styles.metricNote,m.green&&{color:'#059669'},m.red&&{color:'#e11d48'}]}>{m.note}</Text></View>)}</View>
    <View style={styles.chartCard}><Text style={s.sectionTitle}>Weekly Completion Rate</Text><View style={styles.chart}>{bars.map((b,i)=><View key={b.day} style={styles.barColumn}><View style={[styles.bar,{height:b.height,backgroundColor:i===2?'#4f46e5':i>4?'#e2e8f0':'#818cf8'}]} /><Text style={[styles.barLabel,i===2&&{color:'#4f46e5',fontWeight:'900'}]}>{b.day}</Text></View>)}</View></View>
    <View style={styles.gaugeCard}><Text style={[s.sectionTitle,{alignSelf:'flex-start'}]}>Success Index</Text><View style={styles.gauge}><Text style={styles.gaugeValue}>78.5%</Text><Text style={styles.gaugeChange}>↑ +6.2% pts</Text></View><Text style={s.body}>Benchmark: 70.0%</Text><Text style={s.small}>Exceeding standard milestone target</Text></View>
  </PageShell>;
}
const styles = StyleSheet.create({
  period:{paddingVertical:9,paddingHorizontal:13,borderRadius:10,borderWidth:1,borderColor:'#e2e8f0',backgroundColor:'#fff'},periodActive:{backgroundColor:'#4f46e5',borderColor:'#4f46e5'},periodText:{fontSize:11,fontWeight:'800',color:'#475569'},
  banner:{backgroundColor:'#4f46e5',borderRadius:16,padding:18,flexDirection:'row',alignItems:'center',gap:12},
  bannerTitle:{fontSize:15,fontWeight:'900',color:'#fff'},bannerNote:{fontSize:10,lineHeight:16,color:'#e0e7ff',flexShrink:1},avgLabel:{fontSize:9,color:'#c7d2fe',fontWeight:'800'},avgValue:{fontSize:14,color:'#fff',fontWeight:'900',marginTop:4},
  metrics:{flexDirection:'row',flexWrap:'wrap',gap:12},metric:{flexGrow:1,flexBasis:150,minWidth:135},metricRed:{borderColor:'#fecdd3',backgroundColor:'#fffafa'},metricLabel:{fontSize:10,fontWeight:'900',color:'#94a3b8'},metricValue:{fontSize:30,fontWeight:'900',color:'#0f172a'},metricNote:{fontSize:10,color:'#94a3b8',lineHeight:15},
  chartCard:{backgroundColor:'#fff',borderRadius:16,borderWidth:1,borderColor:'#e2e8f0',padding:20,gap:18},chart:{height:190,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-around',gap:7},barColumn:{alignItems:'center',justifyContent:'flex-end',flex:1,gap:8},bar:{width:'65%',maxWidth:42,borderTopLeftRadius:7,borderTopRightRadius:7},barLabel:{fontSize:10,color:'#64748b',fontWeight:'700'},
  gaugeCard:{backgroundColor:'#fff',borderRadius:16,borderWidth:1,borderColor:'#e2e8f0',padding:20,alignItems:'center',gap:8},gauge:{width:145,height:145,borderRadius:80,borderWidth:10,borderColor:'#4f46e5',alignItems:'center',justifyContent:'center',marginVertical:8},gaugeValue:{fontSize:27,fontWeight:'900',color:'#0f172a'},gaugeChange:{fontSize:10,fontWeight:'800',color:'#059669'},
});
