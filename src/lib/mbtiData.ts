
export type CognitiveFunction = 'Se' | 'Si' | 'Ne' | 'Ni' | 'Te' | 'Ti' | 'Fe' | 'Fi';

export interface MBTITypeInfo {
  type: string;
  name: string;
  functions: CognitiveFunction[];
  description: string;
}

export const MBTI_TYPES: MBTITypeInfo[] = [
  { type: 'INTJ', name: '建筑师', functions: ['Ni', 'Te', 'Fi', 'Se'], description: '富有想象力且具有战略性的思想家。' },
  { type: 'INTP', name: '逻辑学家', functions: ['Ti', 'Ne', 'Si', 'Fe'], description: '具有创造力的发明家，对知识有着止步不前的渴望。' },
  { type: 'ENTJ', name: '指挥官', functions: ['Te', 'Ni', 'Se', 'Fi'], description: '大胆、富有想象力且意志强大的领导者。' },
  { type: 'ENTP', name: '辩论家', functions: ['Ne', 'Ti', 'Fe', 'Si'], description: '聪明且好奇的思想家，不会放弃智力上的挑战。' },
  { type: 'INFJ', name: '提倡者', functions: ['Ni', 'Fe', 'Ti', 'Se'], description: '安静而神秘，同时鼓舞人心且不知疲倦的理想主义者。' },
  { type: 'INFP', name: '调解者', functions: ['Fi', 'Ne', 'Si', 'Te'], description: '诗意、善良且利他主义的人，总是渴望帮助他人。' },
  { type: 'ENFJ', name: '主人公', functions: ['Fe', 'Ni', 'Se', 'Ti'], description: '富有魅力且鼓舞人心的领导者，能够让听众听得如痴如醉。' },
  { type: 'ENFP', name: '竞选者', functions: ['Ne', 'Fi', 'Te', 'Si'], description: '热情、有创造力且爱社交的自由灵魂。' },
  { type: 'ISTJ', name: '物流师', functions: ['Si', 'Te', 'Fi', 'Ne'], description: '务实且注重事实的人，其可靠性不容置疑。' },
  { type: 'ISFJ', name: '守卫者', functions: ['Si', 'Fe', 'Ti', 'Ne'], description: '非常专注且温暖的守护者，时刻准备着保护其所爱之人。' },
  { type: 'ESTJ', name: '总经理', functions: ['Te', 'Si', 'Ne', 'Fi'], description: '优秀的管理者，在管理事务——或人——方面无人能及。' },
  { type: 'ESFJ', name: '执政官', functions: ['Fe', 'Si', 'Ne', 'Ti'], description: '极度乐于助人、受欢迎且有良知的人，总是渴望提供帮助。' },
  { type: 'ISTP', name: '鉴赏家', functions: ['Ti', 'Se', 'Ni', 'Fe'], description: '大胆且实际的实验家，擅长使用各类工具。' },
  { type: 'ISFP', name: '探险家', functions: ['Fi', 'Se', 'Ni', 'Te'], description: '灵活且富有魅力的艺术家，时刻准备着探索和体验新事物。' },
  { type: 'ESTP', name: '企业家', functions: ['Se', 'Ti', 'Fe', 'Ni'], description: '聪明、精力充沛且极具洞察力的人，真心享受危险的生活。' },
  { type: 'ESFP', name: '表演者', functions: ['Se', 'Fi', 'Te', 'Ni'], description: '精力充沛、热情且自发的表演者——身边的人永远不会感到无聊。' },
];

export const FUNCTION_NAMES: Record<CognitiveFunction, string> = {
  Se: '外倾感觉',
  Si: '内倾感觉',
  Ne: '外倾直觉',
  Ni: '内倾直觉',
  Te: '外倾思考',
  Ti: '内倾思考',
  Fe: '外倾情感',
  Fi: '内倾情感',
};

export const FUNCTION_DESCRIPTIONS: Record<CognitiveFunction, string> = {
  Se: '关注当下的现实、细节和即时的感官体验。',
  Si: '关注过去的经验、细节的精确性和内部的稳定性。',
  Ne: '关注各种可能性、联系和外部世界的潜在机会。',
  Ni: '关注深层的模式、顿悟和未来的愿景。',
  Te: '关注外部的目标、逻辑效率和组织结构。',
  Ti: '关注内部的逻辑一致性、原则和系统理解。',
  Fe: '关注外部的人际和谐、社会价值和集体情感。',
  Fi: '关注内部的个人价值、道德准则和情感真实性。',
};
