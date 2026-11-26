export interface GrammarTopic {
  id: string;
  title: string;
  formula: string;
  usage: string;
  example: string;
  note: string;
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'wish',
    title: 'Câu ước ở hiện tại (Wish)',
    formula: 'S + wish(es) + S + V2/ed (to be -> were)',
    usage: 'Diễn tả mong ước trái với thực tế ở hiện tại.',
    example: 'I wish I knew how to play the guitar well.',
    note: 'Động từ luôn lùi về quá khứ đơn; "were" được dùng cho tất cả các ngôi trong văn phong chuẩn.',
  },
  {
    id: 'conditional-2',
    title: 'Câu điều kiện loại 1 & loại 2',
    formula: 'Loại 1: If + S + V(s/es), S + will + V  |  Loại 2: If + S + V2/ed, S + would + V',
    usage: 'Loại 1 dùng cho điều kiện có thể xảy ra; Loại 2 dùng cho giả định không có thật ở hiện tại.',
    example: 'If Mai had more free time, she would join the English club.',
    note: 'Phân biệt rõ thì ở mệnh đề chính ("will" hay "would") để chia động từ trong mệnh đề If chính xác.',
  },
  {
    id: 'passive',
    title: 'Câu bị động (Passive Voice)',
    formula: 'S + be (chia theo thì) + V3/ed (+ by O)',
    usage: 'Nhấn mạnh đối tượng chịu tác động của hành động.',
    example: 'These pottery products were made in Bat Trang last month.',
    note: 'Hiện tại đơn: am/is/are + V3/ed; Quá khứ đơn: was/were + V3/ed.',
  },
  {
    id: 'relative',
    title: 'Mệnh đề quan hệ (Relative Clauses)',
    formula: 'who (người, S) · whom (người, O) · which (vật) · whose (sở hữu) · where (nơi chốn)',
    usage: 'Bổ nghĩa cho danh từ đứng trước, nối hai mệnh đề gọn gàng.',
    example: 'This is the small village where my parents were born.',
    note: 'Dùng "where" khi phía sau là mệnh đề đầy đủ (S + V) chỉ nơi diễn ra hành động; dùng "which" nếu thiếu chủ ngữ hoặc tân ngữ.',
  },
  {
    id: 'double-comp',
    title: 'So sánh kép (Double Comparatives)',
    formula: 'The + so sánh hơn + S + V, the + so sánh hơn + S + V',
    usage: 'Diễn tả mối quan hệ tỷ lệ thuận hoặc nghịch ("Càng... càng...").',
    example: 'The more modern the city gets, the more crowded the streets become.',
    note: 'Tính từ ngắn thêm "-er"; tính từ dài dùng "more + adj".',
  },
  {
    id: 'phrasal-verbs',
    title: 'Cụm động từ trọng tâm Lớp 9',
    formula: 'pass down · look forward to + V-ing · turn off · turn on · look after',
    usage: 'Xuất hiện thường xuyên trong phần trắc nghiệm từ vựng và điền từ đoạn văn.',
    example: 'Artisans have passed down their skills from generation to generation.',
    note: 'Chú ý "look forward to" theo sau là V-ing hoặc danh từ, không dùng động từ nguyên mẫu.',
  },
  {
    id: 'concession',
    title: 'Liên từ chỉ sự nhượng bộ',
    formula: 'Although / Even though + S + V  |  Despite / In spite of + N / V-ing',
    usage: 'Nối hai vế có ý nghĩa tương phản ("Mặc dù... nhưng...").',
    example: 'Despite the heavy rain, they arrived at the airport on time.',
    note: 'Không dùng đồng thời cả "Although" và "but" trong cùng một câu.',
  },
  {
    id: 'gerund-inf',
    title: 'Danh động từ (V-ing) & Động từ nguyên mẫu (to V)',
    formula: 'enjoy / suggest / avoid + V-ing  |  promise / decide / want + to V',
    usage: 'Ghi nhớ nhóm động từ đi theo V-ing hoặc to-V trong bài chia động từ.',
    example: 'Minh suggested riding a bicycle to school.',
    note: 'Với "how/what/where + to V": Could you tell me how to get to the bus stop?',
  },
];
