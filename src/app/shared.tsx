import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { Link } from 'expo-router';

type Href = '/' | '/tasks' | '/calendar' | '/statistics' | '/login';

export function AppLink({ href, children, style }: {
  href: Href; children: React.ReactNode; style?: any;
}) {
  return (
    <Link href={href} asChild>
      <Pressable style={StyleSheet.flatten(style)}>{children}</Pressable>
    </Link>
  );
}

export function Sidebar({ active }: { active: 'dashboard' | 'tasks' | 'calendar' | 'statistics' }) {
  const items: { label: string; href: Href; key: typeof active }[] = [
    { label: 'Dashboard', href: '/', key: 'dashboard' },
    { label: 'My Tasks', href: '/tasks', key: 'tasks' },
    { label: 'Calendar', href: '/calendar', key: 'calendar' },
    { label: 'Statistics', href: '/statistics', key: 'statistics' },
  ];
  return (
    <View style={s.sidebar}>
      <View>
        <View style={s.brandRow}>
          <View style={s.brandIcon}><Text style={s.brandCheck}>✓</Text></View>
          <Text style={s.brand}>TaskMate</Text>
        </View>
        <View style={s.workspace}>
          <View style={s.workspaceBadge}><Text style={s.workspaceLetter}>W</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={s.workspaceTitle}>Personal Space</Text>
            <Text style={s.mutedSmall}>12 active tasks</Text>
          </View>
          <Text style={s.muted}>⌄</Text>
        </View>
        <View style={s.nav}>
          {items.map(item => (
            <AppLink key={item.key} href={item.href} style={[s.navItem, active === item.key ? s.navActive : undefined]}>
              <Text style={[s.navText, active === item.key ? s.navTextActive : undefined]}>{item.label}</Text>
            </AppLink>
          ))}
        </View>
      </View>
      <View style={s.profile}>
        <View style={s.avatar}><Text style={s.avatarText}>A</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={s.profileName}>Alex Miller</Text>
          <Text style={s.mutedSmall}>alex@taskmate.io</Text>
        </View>
        <AppLink href="/login" style={s.signOut}><Text style={s.muted}>↪</Text></AppLink>
      </View>
    </View>
  );
}

export function PageShell({ active, children }: { active: 'dashboard' | 'tasks' | 'calendar' | 'statistics'; children: React.ReactNode }) {
  const { width } = useWindowDimensions();
  return (
    <View style={s.page}>
      {width >= 760 && <Sidebar active={active} />}
      <ScrollView style={s.main} contentContainerStyle={s.mainContent} keyboardShouldPersistTaps="handled">
        {width < 760 && <Sidebar active={active} />}
        {children}
      </ScrollView>
    </View>
  );
}

export const s = StyleSheet.create({
  page: { flex: 1, flexDirection: 'row', backgroundColor: '#faf8ff' },
  sidebar: { width: 245, backgroundColor: '#fff', borderRightWidth: 1, borderRightColor: '#e2e8f0', padding: 18, justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 24, paddingHorizontal: 4 },
  brandIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: '#4f46e5', alignItems: 'center', justifyContent: 'center' },
  brandCheck: { color: '#fff', fontSize: 21, fontWeight: '800' },
  brand: { color: '#0f172a', fontSize: 21, fontWeight: '800' },
  workspace: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 12, borderRadius: 12, backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 20 },
  workspaceBadge: { width: 27, height: 27, borderRadius: 8, backgroundColor: '#e0e7ff', alignItems: 'center', justifyContent: 'center' },
  workspaceLetter: { color: '#4338ca', fontWeight: '800' },
  workspaceTitle: { fontSize: 12, fontWeight: '800', color: '#0f172a' },
  mutedSmall: { fontSize: 10, color: '#94a3b8', marginTop: 3 },
  muted: { color: '#94a3b8' },
  nav: { gap: 5 },
  navItem: { paddingHorizontal: 13, paddingVertical: 12, borderRadius: 11 },
  navActive: { backgroundColor: '#4f46e5' },
  navText: { color: '#475569', fontWeight: '700', fontSize: 13 },
  navTextActive: { color: '#fff' },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 9, borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 16, marginTop: 24 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#e0e7ff', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#4338ca', fontWeight: '800' },
  profileName: { color: '#0f172a', fontWeight: '800', fontSize: 12 },
  signOut: { padding: 6 },
  main: { flex: 1 },
  mainContent: { padding: 24, gap: 20 },
  heading: { color: '#0f172a', fontSize: 25, fontWeight: '800' },
  subtitle: { color: '#64748b', fontSize: 12, marginTop: 5, lineHeight: 18 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#e2e8f0', gap: 10 },
  sectionTitle: { color: '#0f172a', fontWeight: '800', fontSize: 15 },
  body: { color: '#475569', fontSize: 12, lineHeight: 18 },
  small: { color: '#64748b', fontSize: 11 },
  button: { backgroundColor: '#4f46e5', borderRadius: 11, paddingHorizontal: 15, paddingVertical: 11, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  pill: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5, backgroundColor: '#eef2ff', alignSelf: 'flex-start' },
  pillText: { color: '#4f46e5', fontSize: 10, fontWeight: '800' },
});
