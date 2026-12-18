import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { PageShell, AppLink, s } from './shared';

const days = [
  ['29','30','1','2','3','4','5'], ['6','7','8','9','10','11','12'],
  ['13','14','15','16','17','18','19'], ['20','21','22','23','24','25','26'],
  ['27','28','29','30','31','1','2'],
];
const events: Record<string, { title: string; color: string; bg: string }[]> = {
  '1': [{ title: 'Sprint Planning', color: '#4338ca', bg: '#eef2ff' }],
  '3': [{ title: 'Client Sync', color: '#047857', bg: '#d1fae5' }],
  '11': [{ title: 'Bi-weekly QA', color: '#4338ca', bg: '#eef2ff' }],
  '24': [{ title: 'Submit Project', color: '#be123c', bg: '#ffe4e6' }, { title: 'Review notes', color: '#4338ca', bg: '#e0e7ff' }],
};
export default function CalendarScreen() {
  const [selected, setSelected] = useState('24');
  const [view, setView] = useState('Month');
  const { width } = useWindowDimensions();
  return <PageShell active="calendar">
    <View style={s.row}>
      <View><Text style={s.heading}>October 2024</Text><Text style={s.subtitle}>Q4 • Week 43</Text></View>
      <View style={{ flexDirection: 'row', gap: 5 }}>
        {['Month','Week','Day'].map(v => <Pressable key={v} onPress={() => setView(v)} style={[styles.viewButton, view === v && styles.viewActive]}><Text style={[styles.viewText, view === v && { color: '#fff' }]}>{v}</Text></Pressable>)}
      </View>
    </View>
    <View style={styles.calendar}>
      <View style={styles.weekdays}>{['SUN','MON','TUE','WED','THU','FRI','SAT'].map(d => <Text key={d} style={styles.weekday}>{d}</Text>)}</View>
      {days.map((week, wi) => <View key={wi} style={styles.week}>
        {week.map((day, di) => {
          const inMonth = !(wi === 0 && Number(day) > 20) && !(wi === 4 && Number(day) < 10);
          const isSelected = day === selected && (wi !== 0 && wi !== 4);
          return <Pressable key={`${wi}-${di}`} onPress={() => setSelected(day)} style={[styles.day, isSelected && styles.selectedDay, !inMonth && styles.outsideDay]}>
            <Text style={[styles.dayNumber, isSelected && styles.selectedNumber, !inMonth && { color: '#cbd5e1' }]}>{day}</Text>
            {(events[day] || []).slice(0, width < 500 ? 1 : 2).map((ev, i) => <Text key={i} numberOfLines={1} style={[styles.event, { color: ev.color, backgroundColor: ev.bg }]}>{ev.title}</Text>)}
          </Pressable>;
        })}
      </View>)}
    </View>
    <View style={styles.agenda}>
      <Text style={s.pillText}>SELECTED DAY AGENDA</Text>
      <Text style={s.sectionTitle}>Thursday, Oct {selected}</Text>
      {(selected === '24' ? [['Submit Mobile App Project','5:00 PM • School','#e11d48'],['Review lecture notes','7:00 PM • Studies','#64748b']] : (events[selected] || []).map(e => [e.title,'Scheduled event',e.color])).map((item, i) => <View key={i} style={styles.agendaItem}><Text style={styles.agendaTitle}>{item[0]}</Text><Text style={[styles.agendaTime,{color:item[2]}]}>{item[1]}</Text></View>)}
      <AppLink href="/tasks" style={s.button}><Text style={s.buttonText}>＋ Add Task to this Day</Text></AppLink>
    </View>
  </PageShell>;
}
const styles = StyleSheet.create({
  viewButton: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0' },
  viewActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  viewText: { fontSize: 11, fontWeight: '700', color: '#475569' },
  calendar: { backgroundColor: '#fff', borderRadius: 15, borderWidth: 1, borderColor: '#e2e8f0', overflow: 'hidden' },
  weekdays: { flexDirection: 'row', backgroundColor: '#f8fafc', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  weekday: { width: `${100/7}%`, textAlign: 'center', paddingVertical: 10, fontSize: 9, fontWeight: '800', color: '#64748b' },
  week: { flexDirection: 'row' },
  day: { width: `${100/7}%`, minHeight: 78, padding: 4, borderRightWidth: 1, borderBottomWidth: 1, borderColor: '#f1f5f9', gap: 4 },
  selectedDay: { backgroundColor: '#eef2ff' },
  outsideDay: { backgroundColor: '#fafafa' },
  dayNumber: { fontSize: 11, color: '#334155', fontWeight: '800' },
  selectedNumber: { backgroundColor: '#4f46e5', color: '#fff', overflow: 'hidden', borderRadius: 15, width: 22, height: 22, textAlign: 'center', textAlignVertical: 'center', paddingTop: 4 },
  event: { fontSize: 8, padding: 3, borderRadius: 4, overflow: 'hidden' },
  agenda: { backgroundColor: '#fff', borderRadius: 15, borderWidth: 1, borderColor: '#e2e8f0', padding: 18, gap: 12 },
  agendaItem: { backgroundColor: '#f8fafc', borderColor: '#f1f5f9', borderWidth: 1, borderRadius: 11, padding: 12, gap: 5 },
  agendaTitle: { color: '#0f172a', fontWeight: '800', fontSize: 12 },
  agendaTime: { fontSize: 11, fontWeight: '700' },
});
