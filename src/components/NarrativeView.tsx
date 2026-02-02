'use client';

import React from 'react';
import { Conversation, AnalysisResult } from '@/types';

interface NarrativeViewProps {
    conversation: Conversation;
    result: AnalysisResult;
}

export default function NarrativeView({ conversation, result }: NarrativeViewProps) {
    return (
        <div className="narrative-container" style={{ animation: 'fadeIn 1s ease-out' }}>
            <header style={{ marginBottom: '4rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1.5rem' }}>
                <div style={{ opacity: 0.5, fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    对话回顾
                </div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{conversation.title}</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {result.topics.map(topic => (
                        <span key={topic} style={{
                            background: 'var(--surface)',
                            padding: '0.4rem 1rem',
                            borderRadius: '100px',
                            fontSize: '0.8rem',
                            border: '1px solid var(--surface-border)'
                        }}>
                            #{topic}
                        </span>
                    ))}
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>🧠</span> 核心洞察
                    </h3>
                    <ul style={{ listStyle: 'none' }}>
                        {result.keyTakeaways.map((item, i) => (
                            <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>0{i + 1}</span>
                                <p className="narrative-text">{item}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>📊</span> 情感共鸣
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: `conic-gradient(var(--primary) ${result.sentimentScore * 360}deg, var(--surface) 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--background)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.2rem'
                            }}>
                                {Math.round(result.sentimentScore * 100)}%
                            </div>
                        </div>
                        <div>
                            <p className="narrative-text" style={{ fontSize: '1rem' }}>
                                本次对话主要呈现 <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{result.sentiment === 'positive' ? '积极' : '中性'}</span> 调性。
                            </p>
                            <p className="narrative-text" style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>
                                这种情感模式通常意味着富有成效的协作。
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <section style={{ marginBottom: '4rem' }}>
                <h3 style={{ marginBottom: '2rem' }}>叙事链条</h3>
                <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                    <div style={{
                        position: 'absolute',
                        left: 'calc(2rem + 6px)',
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        background: 'linear-gradient(to bottom, var(--primary), var(--secondary), transparent)'
                    }} />

                    {result.timelineEvents.map((event, i) => (
                        <div key={i} style={{ marginBottom: '3rem', position: 'relative' }}>
                            <div style={{
                                position: 'absolute',
                                left: '-1.2rem',
                                top: '0.5rem',
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                background: event.importance === 'high' ? 'var(--accent)' : 'var(--primary)',
                                boxShadow: `0 0 10px ${event.importance === 'high' ? 'var(--accent)' : 'var(--primary)'}`
                            }} />
                            <div className="glass-panel" style={{ padding: '1.5rem', marginLeft: '1rem' }}>
                                <span style={{ fontSize: '0.8rem', opacity: 0.4 }}>{new Date(event.timestamp).toLocaleTimeString()}</span>
                                <h4 style={{ margin: '0.5rem 0' }}>{event.label}</h4>
                                <p className="narrative-text" style={{ fontSize: '0.95rem' }}>{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}
