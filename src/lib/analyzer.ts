import { Conversation, AnalysisResult, TimelineEvent } from '@/types';

export async function analyzeConversation(conversation: Conversation): Promise<AnalysisResult> {
    // 模拟 AI 处理延迟
    await new Promise(resolve => setTimeout(resolve, 1500));

    const content = conversation.messages.map(m => m.content).join(' ');

    // 简单的模拟分析逻辑
    const topics = ['技术探讨', '代码优化', '创意激发'].filter(() => Math.random() > 0.3);
    const keyTakeaways = [
        '核心概念得到澄清',
        '确定了下一步的技术栈',
        '解决了关于架构的潜在疑虑'
    ];

    const timelineEvents: TimelineEvent[] = conversation.messages.map((m, index) => ({
        timestamp: m.timestamp,
        label: `阶段 ${index + 1}`,
        description: m.content.substring(0, 50) + '...',
        importance: Math.random() > 0.7 ? 'high' : 'medium'
    }));

    return {
        sentiment: Math.random() > 0.5 ? 'positive' : 'neutral',
        sentimentScore: Math.random(),
        topics,
        keyTakeaways,
        timelineEvents,
        imageInsights: conversation.messages.some(m => m.attachments?.length)
            ? ['检测到图表，正在分析其逻辑结构...', '图片内容与当前的讨论高度相关']
            : undefined
    };
}

export function parseConversationFile(fileContent: string, fileName: string): Conversation {
    // 这里可以根据后缀增加解析逻辑，目前暂定解析 JSON
    try {
        const data = JSON.parse(fileContent);
        // 处理通用格式或特定平台导出的格式
        return {
            id: data.id || Math.random().toString(36).substr(2, 9),
            title: data.title || fileName.replace(/\.[^/.]+$/, ""),
            messages: data.messages || [],
            metadata: data.metadata
        };
    } catch (e) {
        // 降级处理为简单文本
        return {
            id: Math.random().toString(36).substr(2, 9),
            title: fileName,
            messages: [
                {
                    id: '1',
                    role: 'user',
                    content: fileContent,
                    timestamp: new Date().toISOString()
                }
            ]
        };
    }
}
