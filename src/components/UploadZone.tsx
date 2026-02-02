'use client';

import React, { useState, useCallback } from 'react';
import { parseConversationFile } from '@/lib/analyzer';
import { Conversation } from '@/types';

interface UploadZoneProps {
    onUpload: (conversation: Conversation) => void;
}

export default function UploadZone({ onUpload }: UploadZoneProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFile = async (file: File) => {
        setIsProcessing(true);
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target?.result as string;
            const conversation = parseConversationFile(content, file.name);
            onUpload(conversation);
            setIsProcessing(false);
        };
        reader.readAsText(file);
    };

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    }, []);

    return (
        <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            style={{
                border: `2px dashed ${isDragging ? 'var(--primary)' : 'var(--surface-border)'}`,
                borderRadius: '24px',
                padding: '5rem 2rem',
                background: isDragging ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255, 255, 255, 0.01)',
                transition: 'var(--transition-smooth)',
                cursor: 'pointer',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
            onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json,.txt,.md';
                input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) handleFile(file);
                };
                input.click();
            }}
        >
            {isProcessing ? (
                <div className="narrative-text">
                    <span className="gradient-text" style={{ fontWeight: 600 }}>正在解析对话内容...</span>
                </div>
            ) : (
                <>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📁</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>点击或拖拽对话记录</h3>
                    <p className="narrative-text" style={{ fontSize: '0.9rem', opacity: 0.5 }}>支持 JSON, Markdown, 文本格式</p>

                    {isDragging && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'var(--primary-glow)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'none'
                        }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>松开以分析</span>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
