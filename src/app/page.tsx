'use client';

import React, { useState } from 'react';
import UploadZone from '@/components/UploadZone';
import NarrativeView from '@/components/NarrativeView';
import { Conversation, AnalysisResult } from '@/types';
import { analyzeConversation } from '@/lib/analyzer';

export default function Home() {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (conv: Conversation) => {
    try {
      setConversation(conv);
      setAnalysis(null); // 清除旧的分析结果
      const result = await analyzeConversation(conv);
      setAnalysis(result);
    } catch (err) {
      setError('分析过程中出错，请重试。');
      console.error(err);
    }
  };

  const handleReset = () => {
    setConversation(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="container">
      {!conversation && (
        <>
          <header style={{ padding: '8rem 0 4rem', textAlign: 'center' }}>
            <h1 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 800 }}>
              让对话讲述故事
            </h1>
            <p className="narrative-text" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.4rem' }}>
              上传你的 AI 对话记录，我们将为您揭示其中的逻辑脉络、情感波动与核心洞察。
            </p>
          </header>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
            <div className="glass-panel" style={{ padding: '4rem', width: '100%', maxWidth: '800px' }}>
              <UploadZone onUpload={handleUpload} />
            </div>
          </div>
        </>
      )}

      {conversation && (
        <div style={{ paddingTop: '4rem' }}>
          <button
            onClick={handleReset}
            style={{
              marginBottom: '2rem',
              opacity: 0.6,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--foreground)'
            }}
          >
            ← 返回上传
          </button>

          {!analysis ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', marginTop: '10vh' }}>
              <div className="spinner" />
              <p className="narrative-text">正在编织故事脉络...</p>
            </div>
          ) : (
            <NarrativeView conversation={conversation} result={analysis} />
          )}
        </div>
      )}

      {error && (
        <div style={{ color: 'var(--accent)', marginTop: '2rem', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <style jsx>{`
        .spinner {
          width: 50px;
          height: 50px;
          border: 3px solid var(--surface);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
