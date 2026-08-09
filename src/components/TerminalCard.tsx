import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import './TerminalCard.css';

const SPEED = 52; // ms per character

interface TLine {
  id: string;
  type: 'cmd' | 'output' | 'success' | 'log';
  text: string;
  showAt: number;       // ms after animation start
  typingEnd?: number;   // only for cmd lines
}

// Pre-compute timing
const buildLines = (): TLine[] => {
  const out: TLine[] = [];
  let cur = 600;
  const OUTPUT_DELAY = 280;
  const CMD_GAP     = 480;

  const addBlock = (
    id: string,
    cmd: string,
    outputs: { id: string; type: TLine['type']; text: string }[]
  ) => {
    const typingDuration = cmd.length * SPEED;
    out.push({ id, type: 'cmd', text: cmd, showAt: cur, typingEnd: cur + typingDuration });
    cur += typingDuration + OUTPUT_DELAY;
    outputs.forEach((o, i) => {
      out.push({ ...o, showAt: cur + i * 220 });
    });
    cur += outputs.length * 220 + CMD_GAP;
  };

  addBlock('cmd1', 'whoami', [
    { id: 'o1', type: 'output', text: 'Ashutosh Yadav  ·  Full Stack Developer' },
  ]);
  addBlock('cmd2', 'cat skills.json', [
    { id: 'o2', type: 'output', text: '[ "React", "Node.js", "NestJS", "TypeScript" ]' },
  ]);
  addBlock('cmd3', 'node status.js', [
    { id: 'o3', type: 'success', text: '● Available — Open to Freelance & Full-time' },
  ]);
  addBlock('cmd4', 'git log --oneline', [
    { id: 'l1', type: 'log', text: 'a3f12e1  School Management System (MERN)' },
    { id: 'l2', type: 'log', text: 'b7c9d02  Task Manager + Socket.IO' },
    { id: 'l3', type: 'log', text: 'f1a8e34  Portfolio v2  🚀' },
  ]);

  return out;
};

const LINES = buildLines();

const TerminalCard: React.FC = () => {
  const ref        = useRef<HTMLDivElement>(null);
  const inView     = useInView(ref, { once: true, margin: '-80px' });
  const [visible,  setVisible]  = useState<Set<string>>(new Set());
  const [typing,   setTyping]   = useState<string | null>(null);
  const [typed,    setTyped]    = useState('');
  const [allDone,  setAllDone]  = useState(false);

  // Main orchestration: schedule all show-at timeouts
  useEffect(() => {
    if (!inView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    LINES.forEach((line) => {
      timers.push(setTimeout(() => {
        setVisible(prev => new Set([...prev, line.id]));
        if (line.type === 'cmd') setTyping(line.id);
      }, line.showAt));

      if (line.type === 'cmd' && line.typingEnd != null) {
        timers.push(setTimeout(() => {
          setTyping(prev => (prev === line.id ? null : prev));
        }, line.typingEnd + 120));
      }
    });

    const last = LINES[LINES.length - 1];
    timers.push(setTimeout(() => setAllDone(true), last.showAt + 400));

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  // Character-by-character typing for active cmd
  useEffect(() => {
    if (!typing) return;
    const line = LINES.find(l => l.id === typing);
    if (!line) return;

    setTyped('');
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(line.text.slice(0, i));
      if (i >= line.text.length) clearInterval(iv);
    }, SPEED);
    return () => clearInterval(iv);
  }, [typing]);

  const renderLine = (line: TLine) => {
    if (!visible.has(line.id)) return null;
    const isActive = typing === line.id;
    const text = isActive ? typed : line.text;

    return (
      <div key={line.id} className={`t-line t-${line.type}`}>
        {line.type === 'cmd' && <span className="t-prompt">$</span>}
        {line.type === 'log'  && <span className="t-hash">~</span>}
        <span>{text}</span>
        {isActive && <span className="t-cursor" aria-hidden>█</span>}
      </div>
    );
  };

  return (
    <div ref={ref} className="terminal-card">
      {/* macOS window chrome */}
      <div className="t-header">
        <div className="t-dots">
          <span className="t-dot red"  />
          <span className="t-dot yellow" />
          <span className="t-dot green" />
        </div>
        <span className="t-title">~/ashutosh — zsh</span>
      </div>

      <div className="t-body">
        {LINES.map(renderLine)}
        {allDone && (
          <div className="t-line t-cmd t-final">
            <span className="t-prompt">$</span>
            <span className="t-cursor t-blink" aria-hidden>█</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TerminalCard;
