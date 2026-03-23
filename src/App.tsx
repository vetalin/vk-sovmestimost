import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { ConfigProvider, AppRoot, SplitLayout, SplitCol, View, Panel, PanelHeader, Button, Div, Text, Input } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

function calc(a: string, b: string): number {
  return (a.charCodeAt(0) + b.charCodeAt(0)) % 101;
}

function App() {
  const [view, setView] = useState<'home' | 'result'>('home');
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [percent, setPercent] = useState(0);
  const [msg, setMsg] = useState('');
  const [scheme, setScheme] = useState<'light'|'dark'>('light');

  useEffect(() => {
    bridge.send('VKWebAppInit');
    bridge.subscribe((e) => { if (e.detail.type === 'VKWebAppUpdateConfig') setScheme(e.detail.data?.scheme === 'space_gray' ? 'dark' : 'light'); });
  }, []);

  const check = () => {
    const p = calc(name1 || 'a', name2 || 'b');
    setPercent(p);
    if (p > 80) setMsg('Идеальная пара! 💕');
    else if (p > 60) setMsg('Хорошая совместимость! 💗');
    else if (p > 40) setMsg('Нормально 🙂');
    else setMsg('Сложно 😅');
    setView('result');
  };

  return (
    <ConfigProvider colorScheme={scheme}>
      <AppRoot><SplitLayout><SplitCol><View activePanel={view}>
        <Panel id="home"><PanelHeader>Совместимость</PanelHeader>
          <Div style={{ padding: '20px' }}>
            <Text style={{ fontSize: '64px', display: 'block', textAlign: 'center', marginBottom: '20px' }}>💘</Text>
            <Text style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'center', marginBottom: '24px' }}>Совместимость по именам</Text>
            <Input placeholder="Твоё имя" value={name1} onChange={(e) => setName1(e.target.value)} style={{ marginBottom: '12px' }} />
            <Input placeholder="Имя второго человека" value={name2} onChange={(e) => setName2(e.target.value)} style={{ marginBottom: '24px' }} />
            <Button size="l" onClick={check} stretched>Проверить</Button>
          </Div>
        </Panel>
        <Panel id="result"><PanelHeader>Результат</PanelHeader>
          <Div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Text style={{ fontSize: '64px', marginBottom: '16px' }}>{percent > 50 ? '💕' : '💔'}</Text>
            <Text style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '8px', color: '#5181B8' }}>{percent}%</Text>
            <Text style={{ fontSize: '20px', marginBottom: '24px' }}>{msg}</Text>
            <Button size="l" onClick={() => setView('home')}>Ещё раз</Button>
          </Div>
        </Panel>
      </View></SplitCol></SplitLayout></AppRoot>
    </ConfigProvider>
  );
}
export default App;
