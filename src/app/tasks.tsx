import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput } from 'react-native';
import { PageShell, s } from './shared';

const initialTasks = [
  { id:1, title:'Submit Mobile App Project', description:'Final submission on Canvas portal. Ensure GitHub repo and APK are uploaded.', tag:'HIGH', color:'#e11d48', due:'Due Today, 5:00 PM', done:false },
  { id:2, title:'Prepare Quarterly Budget', description:'Q3_Sheet.xlsx', tag:'OVERDUE', color:'#be123c', due:'Yesterday, 4:00 PM', done:false },
  { id:3, title:'Doctor Appointment', description:'Tomorrow, Oct 25 • 9:00 AM', tag:'HEALTH', color:'#4f46e5', due:'Tomorrow, Oct 25 • 9:00 AM', done:false },
  { id:4, title:'Review lecture notes', description:'Studies • Read chapters 4 and 5', tag:'STUDY', color:'#0891b2', due:'Today, 7:00 PM', done:true },
];
export default function TasksScreen() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState('All Tasks');
  const [selected, setSelected] = useState(1);
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [search, setSearch] = useState('');
  const current = tasks.find(t=>t.id===selected) || tasks[0];
  const filtered = tasks.filter(t => (filter==='All Tasks' || (filter==='Today' && t.due.includes('Today')) || (filter==='High Priority' && t.tag==='HIGH') || (filter==='Completed' && t.done)) && t.title.toLowerCase().includes(search.toLowerCase()));
  const toggle = (id:number) => setTasks(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t));
  const addTask = () => { if (!newTitle.trim()) return; const id=Math.max(0,...tasks.map(t=>t.id))+1; setTasks([...tasks,{id,title:newTitle.trim(),description:'New task',tag:'NEW',color:'#4f46e5',due:'No due date',done:false}]); setNewTitle('');setAdding(false); };
  return <PageShell active="tasks">
    <View style={s.row}><View style={{flex:1}}><Text style={s.heading}>My Tasks <Text style={{color:'#4f46e5',fontSize:15}}> {tasks.length}</Text></Text><Text style={s.subtitle}>Term 4 Milestone • Filtered by active items</Text></View><Pressable style={s.button} onPress={()=>setAdding(!adding)}><Text style={s.buttonText}>＋ Add Task</Text></Pressable></View>
    {adding && <View style={s.card}><TextInput value={newTitle} onChangeText={setNewTitle} placeholder="Enter task title" style={styles.addInput}/><Pressable style={s.button} onPress={addTask}><Text style={s.buttonText}>Save Task</Text></Pressable></View>}
    <TextInput value={search} onChangeText={setSearch} placeholder="Search tasks..." style={styles.search}/>
    <View style={styles.filters}>{['All Tasks','Today','High Priority','Completed'].map((f,i)=><Pressable key={f} onPress={()=>setFilter(f)} style={[styles.filter,filter===f&&styles.filterActive]}><Text style={[styles.filterText,filter===f&&{color:'#fff'}]}>{f}{i===0?' ('+tasks.length+')':i===1?' (4)':i===2?' (2)':' (2)'}</Text></Pressable>)}</View>
    {filtered.map(task=><Pressable key={task.id} onPress={()=>setSelected(task.id)} style={[s.card,styles.taskCard,selected===task.id&&styles.selectedCard]}>
      <View style={s.row}><View style={{flex:1,flexDirection:'row',alignItems:'center',gap:9}}><Pressable onPress={()=>toggle(task.id)} style={[styles.checkBox,task.done&&styles.checked]}><Text style={{color:'#fff',fontWeight:'900'}}>{task.done?'✓':''}</Text></Pressable><Text style={[styles.taskTitle,task.done&&{textDecorationLine:'line-through',color:'#94a3b8'}]}>{task.title}</Text></View><Text style={[styles.tag,{color:task.color,backgroundColor:task.color+'18'}]}>{task.tag}</Text></View>
      <Text style={s.body}>{task.description}</Text><Text style={[s.small,{color:task.color}]}>{task.due}</Text>
    </Pressable>)}
    {current && <View style={s.card}><View style={s.row}><Text style={s.pillText}>TASK DETAILS</Text><Text style={[styles.tag,{color:current.color,backgroundColor:current.color+'18'}]}>{current.tag} PRIORITY</Text></View><Text style={[s.heading,{fontSize:20}]}>{current.title}</Text><Text style={s.body}>{current.id===1?'Final submission on Canvas portal. Ensure the GitHub repository link is public, APK is uploaded, and the 2-minute video walkthrough is embedded in the README.':current.description}</Text>
      <View style={styles.file}><Text style={{fontSize:22}}>📄</Text><View style={{flex:1}}><Text style={styles.fileTitle}>release-v1.0.4-build.apk</Text><Text style={s.small}>42.8 MB • Compiled today</Text></View></View>
      <Text style={s.sectionTitle}>Subtasks & Checklist</Text>
      {['Generate APK build','Record 2-min demo walkthrough','Submit Canvas link with public repo'].map((item,i)=><View key={item} style={styles.subtask}><Text style={{color:i<2?'#059669':'#64748b',fontWeight:'900'}}>{i<2?'✓':'○'}</Text><Text style={[s.body,i<2&&{textDecorationLine:'line-through',color:'#94a3b8'}]}>{item}</Text></View>)}
      <Pressable style={s.button} onPress={()=>toggle(current.id)}><Text style={s.buttonText}>{current.done?'Mark as Pending':'✓ Mark as Complete'}</Text></Pressable>
      <View style={styles.actionRow}><Pressable style={styles.secondary}><Text style={styles.secondaryText}>Edit</Text></Pressable><Pressable style={styles.secondary}><Text style={styles.secondaryText}>Reschedule</Text></Pressable><Pressable style={[styles.secondary,{backgroundColor:'#fff1f2'}]} onPress={()=>setTasks(tasks.filter(t=>t.id!==current.id))}><Text style={{color:'#e11d48',fontSize:11,fontWeight:'800'}}>Delete</Text></Pressable></View>
    </View>}
  </PageShell>;
}
const styles = StyleSheet.create({
  addInput:{borderWidth:1,borderColor:'#e2e8f0',borderRadius:10,padding:12,color:'#0f172a'},
  search:{backgroundColor:'#fff',borderColor:'#e2e8f0',borderWidth:1,borderRadius:11,paddingHorizontal:13,paddingVertical:11,fontSize:12},
  filters:{flexDirection:'row',flexWrap:'wrap',gap:7},filter:{backgroundColor:'#fff',borderWidth:1,borderColor:'#e2e8f0',paddingVertical:8,paddingHorizontal:10,borderRadius:10},filterActive:{backgroundColor:'#4f46e5',borderColor:'#4f46e5'},filterText:{fontSize:10,fontWeight:'800',color:'#475569'},
  taskCard:{gap:10},selectedCard:{borderColor:'#4f46e5',borderWidth:2},taskTitle:{fontSize:13,fontWeight:'800',color:'#0f172a',flexShrink:1},tag:{fontSize:9,fontWeight:'900',paddingVertical:4,paddingHorizontal:7,borderRadius:12,overflow:'hidden'},checkBox:{width:18,height:18,borderWidth:1.5,borderColor:'#cbd5e1',borderRadius:5,alignItems:'center',justifyContent:'center'},checked:{backgroundColor:'#4f46e5',borderColor:'#4f46e5'},
  file:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:'#eef2ff',borderWidth:1,borderColor:'#c7d2fe',borderRadius:12,padding:12},fileTitle:{fontSize:11,fontWeight:'800',color:'#0f172a'},subtask:{flexDirection:'row',gap:10,alignItems:'center',backgroundColor:'#f8fafc',borderWidth:1,borderColor:'#f1f5f9',padding:11,borderRadius:10},actionRow:{flexDirection:'row',gap:7},secondary:{flex:1,alignItems:'center',padding:10,backgroundColor:'#f1f5f9',borderRadius:9},secondaryText:{fontSize:11,fontWeight:'800',color:'#475569'},
});
