import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Soma',
        }}
      />

      <Tabs.Screen
        name="subtracao"
        options={{
          title: 'Subtração',
        }}
      />

      <Tabs.Screen
        name="multiplicacao"
        options={{
          title: 'Multiplicação',
        }}
      />

      <Tabs.Screen
        name="divisao"
        options={{
          title: 'Divisão',
        }}
      />
      <Tabs.Screen
      name="explore"
      options={{
      href: null,
  }}
/>
    </Tabs>
  );
}