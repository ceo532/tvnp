import { Question, SectionInfo } from '../types/quiz';

export const SECTIONS: SectionInfo[] = [
  {
    id: 'phonetics',
    title: 'Phần 1. Ngữ âm & Trọng âm',
    subtitle: 'Chọn từ có phần gạch chân phát âm khác hoặc có vị trí trọng âm khác với các từ còn lại.',
    range: 'Câu 1 – 5',
  },
  {
    id: 'grammar',
    title: 'Phần 2. Ngữ pháp & Từ vựng trọng tâm',
    subtitle: 'Chọn đáp án đúng nhất (A, B, C hoặc D) để hoàn thành mỗi câu dưới đây.',
    range: 'Câu 6 – 20',
  },
  {
    id: 'fill-in',
    title: 'Phần 3. Điền vào chỗ trống & Chia từ',
    subtitle: 'Nhập dạng đúng của động từ/từ trong ngoặc hoặc từ thích hợp để hoàn thành câu.',
    range: 'Câu 21 – 32',
  },
  {
    id: 'reading',
    title: 'Phần 4. Đọc hiểu & Điền từ đoạn văn',
    subtitle: 'Đọc đoạn văn về làng nghề truyền thống Việt Nam, điền từ vào chỗ trống (33–37) và trả lời câu hỏi (38–40).',
    range: 'Câu 33 – 40',
  },
];

export const READING_PASSAGE = {
  title: 'Preserving Traditional Craft Villages in Vietnam',
  paragraphs: [
    {
      segments: [
        { type: 'text' as const, content: 'Traditional craft villages play an important ' },
        { type: 'blank' as const, questionId: 33 },
        { type: 'text' as const, content: ' in Vietnamese culture and rural economy. Across the country, artisans have passed ' },
        { type: 'blank' as const, questionId: 34 },
        { type: 'text' as const, content: ' their special skills from generation to generation for hundreds of years. For example, Bat Trang is famous ' },
        { type: 'blank' as const, questionId: 35 },
        { type: 'text' as const, content: ' its fine ceramic products, while Van Phuc is well-known for silk weaving.' },
      ],
    },
    {
      segments: [
        {
          type: 'text' as const,
          content:
            'However, many craft villages today are facing serious challenges. Young people often move to big cities to look for better-paying jobs, so fewer workers want to learn traditional crafts. In addition, mass-produced factory goods are usually cheaper, making it harder for handmade items to compete.',
        },
      ],
    },
    {
      segments: [
        {
          type: 'text' as const,
          content:
            'To protect these cultural treasures, local authorities are encouraging eco-tourism and helping artisans ',
        },
        { type: 'blank' as const, questionId: 36 },
        {
          type: 'text' as const,
          content:
            ' their products online. When visitors come to experience making pottery or weaving silk themselves, they gain a deeper appreciation for the hard work behind every item. If we continue to support local craftspeople, these unique villages will not ',
        },
        { type: 'blank' as const, questionId: 37 },
        { type: 'text' as const, content: ' in the modern world.' },
      ],
    },
  ],
};

export const QUESTIONS: Question[] = [
  // PHẦN 1: NGỮ ÂM & TRỌNG ÂM (1 - 5)
  {
    id: 1,
    section: 'phonetics',
    type: 'multiple-choice',
    topic: 'Phát âm đuôi -ed',
    prompt: 'Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.',
    options: [
      { key: 'A', text: 'worked', underlinedSegment: 'ed' },
      { key: 'B', text: 'stopped', underlinedSegment: 'ed' },
      { key: 'C', text: 'watched', underlinedSegment: 'ed' },
      { key: 'D', text: 'wanted', underlinedSegment: 'ed' },
    ],
    correctAnswer: 'D',
    explanation:
      'Đuôi "-ed" trong "wanted" phát âm là /ɪd/ (sau âm /t/). Các từ "worked", "stopped", "watched" có âm cuối vô thanh (/k/, /p/, /tʃ/) nên "-ed" phát âm là /t/.',
  },
  {
    id: 2,
    section: 'phonetics',
    type: 'multiple-choice',
    topic: 'Phát âm nguyên âm đôi',
    prompt: 'Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.',
    options: [
      { key: 'A', text: 'health', underlinedSegment: 'ea' },
      { key: 'B', text: 'wealth', underlinedSegment: 'ea' },
      { key: 'C', text: 'dream', underlinedSegment: 'ea' },
      { key: 'D', text: 'heavy', underlinedSegment: 'ea' },
    ],
    correctAnswer: 'C',
    explanation:
      'Phần "ea" trong "dream" phát âm là /iː/ (/driːm/). Trong các từ "health" (/helθ/), "wealth" (/welθ/) và "heavy" (/ˈhevi/), "ea" phát âm là /e/.',
  },
  {
    id: 3,
    section: 'phonetics',
    type: 'multiple-choice',
    topic: 'Phát âm đuôi -s',
    prompt: 'Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.',
    options: [
      { key: 'A', text: 'books', underlinedSegment: 's' },
      { key: 'B', text: 'maps', underlinedSegment: 's' },
      { key: 'C', text: 'laughs', underlinedSegment: 's' },
      { key: 'D', text: 'reads', underlinedSegment: 's' },
    ],
    correctAnswer: 'D',
    explanation:
      '"reads" có âm cuối /d/ (hữu thanh) nên đuôi "-s" phát âm là /z/. Các từ "books" (/k/), "maps" (/p/) và "laughs" (/f/) kết thúc bằng âm vô thanh nên "-s" phát âm là /s/.',
  },
  {
    id: 4,
    section: 'phonetics',
    type: 'multiple-choice',
    topic: 'Trọng âm từ 2 âm tiết',
    prompt: 'Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.',
    options: [
      { key: 'A', text: 'explore' },
      { key: 'B', text: 'visit' },
      { key: 'C', text: 'enjoy' },
      { key: 'D', text: 'invite' },
    ],
    correctAnswer: 'B',
    explanation:
      '"visit" (/ˈvɪzɪt/) có trọng âm rơi vào âm tiết thứ nhất. Ba động từ còn lại là "explore" (/ɪkˈsplɔːr/), "enjoy" (/ɪnˈdʒɔɪ/) và "invite" (/ɪnˈvaɪt/) đều nhấn âm tiết thứ hai.',
  },
  {
    id: 5,
    section: 'phonetics',
    type: 'multiple-choice',
    topic: 'Trọng âm từ nhiều âm tiết',
    prompt: 'Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.',
    options: [
      { key: 'A', text: 'environment' },
      { key: 'B', text: 'traditional' },
      { key: 'C', text: 'celebration' },
      { key: 'D', text: 'historical' },
    ],
    correctAnswer: 'C',
    explanation:
      '"celebration" (/ˌselɪˈbreɪʃn/) có trọng âm rơi vào âm tiết thứ ba (trước đuôi -tion). Các từ "environment", "traditional" và "historical" đều có trọng âm rơi vào âm tiết thứ hai.',
  },

  // PHẦN 2: NGỮ PHÁP & TỪ VỰNG TRỌNG TÂM (6 - 20)
  {
    id: 6,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Câu ước (Wish)',
    prompt: 'I wish I _____ how to play the guitar well.',
    options: [
      { key: 'A', text: 'know' },
      { key: 'B', text: 'knew' },
      { key: 'C', text: 'will know' },
      { key: 'D', text: 'have known' },
    ],
    correctAnswer: 'B',
    explanation:
      'Câu ước không có thật ở hiện tại dùng cấu trúc: S + wish(es) + S + V2/ed (quá khứ đơn). Do đó chọn "knew".',
  },
  {
    id: 7,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Cụm động từ & Danh động từ',
    prompt: 'We are really looking forward to _____ from you soon.',
    options: [
      { key: 'A', text: 'hear' },
      { key: 'B', text: 'heard' },
      { key: 'C', text: 'hearing' },
      { key: 'D', text: 'be heard' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cấu trúc "look forward to + V-ing" (mong đợi làm gì). Ở đây "to" là giới từ nên theo sau phải là danh động từ "hearing".',
  },
  {
    id: 8,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Mệnh đề quan hệ',
    prompt: 'The artisan _____ made this conical hat lives in Tay Ho village.',
    options: [
      { key: 'A', text: 'which' },
      { key: 'B', text: 'whom' },
      { key: 'C', text: 'whose' },
      { key: 'D', text: 'who' },
    ],
    correctAnswer: 'D',
    explanation:
      '"The artisan" (nghệ nhân) là danh từ chỉ người, đứng trước động từ "made" nên cần đại từ quan hệ làm chủ ngữ chỉ người là "who".',
  },
  {
    id: 9,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Câu điều kiện loại 2',
    prompt: 'If Mai _____ more free time, she would join the English speaking club.',
    options: [
      { key: 'A', text: 'had' },
      { key: 'B', text: 'has' },
      { key: 'C', text: 'will have' },
      { key: 'D', text: 'would have' },
    ],
    correctAnswer: 'A',
    explanation:
      'Mệnh đề chính dùng "would join" nên đây là câu điều kiện loại 2 (giả định trái với hiện tại). Mệnh đề If chia ở thì quá khứ đơn: "had".',
  },
  {
    id: 10,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Câu bị động (Quá khứ đơn)',
    prompt: 'These traditional pottery products _____ in Bat Trang village last month.',
    options: [
      { key: 'A', text: 'made' },
      { key: 'B', text: 'are made' },
      { key: 'C', text: 'were made' },
      { key: 'D', text: 'have made' },
    ],
    correctAnswer: 'C',
    explanation:
      'Chủ ngữ "These traditional pottery products" là vật (bị tác động) và có trạng ngữ "last month" (quá khứ đơn) -> chia bị động quá khứ đơn với chủ ngữ số nhiều: "were made".',
  },
  {
    id: 11,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Câu tường thuật (Reported Speech)',
    prompt: 'Nam asked me where I _____ the following weekend.',
    options: [
      { key: 'A', text: 'will go' },
      { key: 'B', text: 'would go' },
      { key: 'C', text: 'go' },
      { key: 'D', text: 'went' },
    ],
    correctAnswer: 'B',
    explanation:
      'Trong câu tường thuật có động từ "asked" (quá khứ) và cụm "the following weekend" (chuyển từ "next weekend"), thì tương lai đơn "will go" lùi thành "would go".',
  },
  {
    id: 12,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Cấu trúc Used to',
    prompt: 'My grandfather _____ walk five kilometers to school when he was young.',
    options: [
      { key: 'A', text: 'used to' },
      { key: 'B', text: 'is used to' },
      { key: 'C', text: 'uses to' },
      { key: 'D', text: 'was used to' },
    ],
    correctAnswer: 'A',
    explanation:
      'Diễn tả thói quen trong quá khứ (nay không còn nữa) dùng: S + used to + V (nguyên mẫu). "be used to + V-ing/N" mới có nghĩa là quen với việc gì.',
  },
  {
    id: 13,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Liên từ chỉ sự nhượng bộ',
    prompt: '_____ the heavy rain, they arrived at the airport on time.',
    options: [
      { key: 'A', text: 'Although' },
      { key: 'B', text: 'Even though' },
      { key: 'C', text: 'Because' },
      { key: 'D', text: 'Despite' },
    ],
    correctAnswer: 'D',
    explanation:
      '"the heavy rain" là một cụm danh từ, không phải mệnh đề (S + V), đồng thời hai vế mang nghĩa tương phản nên dùng "Despite" (Mặc dù).',
  },
  {
    id: 14,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Cụm động từ (Phrasal Verbs)',
    prompt: 'Please _____ the lights before you leave the classroom to save electricity.',
    options: [
      { key: 'A', text: 'turn on' },
      { key: 'B', text: 'turn off' },
      { key: 'C', text: 'look after' },
      { key: 'D', text: 'put on' },
    ],
    correctAnswer: 'B',
    explanation:
      '"turn off" nghĩa là tắt (điện, thiết bị) để tiết kiệm điện ("to save electricity"). "turn on" là bật, "look after" là chăm sóc, "put on" là mặc vào.',
  },
  {
    id: 15,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Câu hỏi đuôi (Tag Question)',
    prompt: "You haven't visited Ha Long Bay before, _____?",
    options: [
      { key: 'A', text: 'have you' },
      { key: 'B', text: "haven't you" },
      { key: 'C', text: 'did you' },
      { key: 'D', text: "didn't you" },
    ],
    correctAnswer: 'A',
    explanation:
      'Mệnh đề chính ở thể phủ định thì hiện tại hoàn thành ("haven\'t visited") nên phần hỏi đuôi phải ở thể khẳng định với trợ động từ tương ứng: "have you?".',
  },
  {
    id: 16,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'So sánh kép (Double Comparative)',
    prompt: 'The _____ the city gets, the more crowded the streets become.',
    options: [
      { key: 'A', text: 'modern' },
      { key: 'B', text: 'most modern' },
      { key: 'C', text: 'more modern' },
      { key: 'D', text: 'modernest' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cấu trúc so sánh kép ("càng... càng..."): The + so sánh hơn + S + V, the + so sánh hơn + S + V. Với tính từ dài "modern", so sánh hơn là "more modern".',
  },
  {
    id: 17,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Phối hợp thì (Quá khứ tiếp diễn & Quá khứ đơn)',
    prompt: 'While we _____ dinner last night, the power suddenly went out.',
    options: [
      { key: 'A', text: 'had' },
      { key: 'B', text: 'are having' },
      { key: 'C', text: 'were having' },
      { key: 'D', text: 'have had' },
    ],
    correctAnswer: 'C',
    explanation:
      'Hành động đang diễn ra trong quá khứ ("While we were having dinner") thì có một hành động khác xen vào ("the power suddenly went out"). Dùng thì quá khứ tiếp diễn "were having".',
  },
  {
    id: 18,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Từ vựng (Kỳ quan thiên nhiên)',
    prompt: 'Son Doong Cave is considered one of the most magnificent natural _____ in the world.',
    options: [
      { key: 'A', text: 'traditions' },
      { key: 'B', text: 'wonders' },
      { key: 'C', text: 'customs' },
      { key: 'D', text: 'habits' },
    ],
    correctAnswer: 'B',
    explanation:
      '"natural wonders" nghĩa là kỳ quan thiên nhiên. Các phương án khác: traditions (truyền thống), customs (phong tục), habits (thói quen).',
  },
  {
    id: 19,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Cấu trúc với Suggest',
    prompt: 'Minh suggested _____ a bicycle to school to reduce air pollution.',
    options: [
      { key: 'A', text: 'ride' },
      { key: 'B', text: 'to ride' },
      { key: 'C', text: 'riding' },
      { key: 'D', text: 'rode' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cấu trúc đề nghị: suggest + V-ing (đề nghị làm gì). Do đó điền "riding".',
  },
  {
    id: 20,
    section: 'grammar',
    type: 'multiple-choice',
    topic: 'Từ để hỏi + to-infinitive',
    prompt: 'Could you tell me _____ to get to the nearest bus stop?',
    options: [
      { key: 'A', text: 'what' },
      { key: 'B', text: 'how' },
      { key: 'C', text: 'who' },
      { key: 'D', text: 'why' },
    ],
    correctAnswer: 'B',
    explanation:
      'Khi hỏi đường đi hoặc cách thức di chuyển đến một địa điểm, ta dùng "how to get to..." (làm thế nào để đi đến...).',
  },

  // PHẦN 3: ĐIỀN VÀO CHỖ TRỐNG — CHIA ĐỘNG TỪ & TỪ LOẠI (21 - 32)
  {
    id: 21,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Thì Hiện tại hoàn thành',
    prompt: 'She _____ (live) in Ho Chi Minh City since she was ten years old.',
    blankHint: 'Chia động từ "live"',
    correctAnswer: 'has lived',
    acceptedAnswers: ['has lived', "'s lived"],
    explanation:
      'Dấu hiệu "since she was ten years old" (kể từ khi 10 tuổi) chỉ hành động bắt đầu trong quá khứ và kéo dài đến hiện tại -> chia thì hiện tại hoàn thành với chủ ngữ "She": "has lived".',
  },
  {
    id: 22,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Danh động từ sau Enjoy',
    prompt: 'Most teenagers enjoy _____ (chat) with their friends online after school.',
    blankHint: 'Chia động từ "chat"',
    correctAnswer: 'chatting',
    acceptedAnswers: ['chatting'],
    explanation:
      'Sau động từ "enjoy" dùng V-ing. Động từ "chat" kết thúc bằng 1 nguyên âm + 1 phụ âm (CVC) nên nhân đôi chữ "t" trước khi thêm "-ing": "chatting".',
  },
  {
    id: 23,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Câu điều kiện loại 1',
    prompt: 'If we plant more trees, the air in our city _____ (become) fresher.',
    blankHint: 'Chia động từ "become"',
    correctAnswer: 'will become',
    acceptedAnswers: ['will become', "'ll become"],
    explanation:
      'Mệnh đề If chia hiện tại đơn ("plant") -> đây là câu điều kiện loại 1 (có thể xảy ra ở hiện tại/tương lai). Mệnh đề chính dùng "will + V": "will become".',
  },
  {
    id: 24,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Từ loại (Word Form)',
    prompt: 'Water _____ (POLLUTE) is one of the biggest environmental problems today.',
    blankHint: 'Dạng danh từ của POLLUTE',
    correctAnswer: 'pollution',
    acceptedAnswers: ['pollution'],
    explanation:
      'Sau danh từ "Water" để tạo thành cụm danh từ làm chủ ngữ ("Ô nhiễm nguồn nước"), ta cần danh từ "pollution" (sự ô nhiễm).',
  },
  {
    id: 25,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Từ loại (Word Form)',
    prompt: 'The Temple of Literature is a popular tourist _____ (ATTRACT) in Hanoi.',
    blankHint: 'Dạng danh từ của ATTRACT',
    correctAnswer: 'attraction',
    acceptedAnswers: ['attraction'],
    explanation:
      'Sau mạo từ "a" và tính từ "popular tourist" cần một danh từ đếm được số ít: "tourist attraction" (điểm thu hút khách du lịch).',
  },
  {
    id: 26,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Từ loại (Word Form)',
    prompt: 'Ao dai is the _____ (TRADITION) dress of Vietnamese women.',
    blankHint: 'Dạng tính từ của TRADITION',
    correctAnswer: 'traditional',
    acceptedAnswers: ['traditional'],
    explanation:
      'Đứng trước danh từ "dress" (trang phục) cần một tính từ bổ nghĩa: "traditional" (truyền thống).',
  },
  {
    id: 27,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Từ loại (Word Form)',
    prompt: 'Students are taking part in an _____ (ENVIRONMENT) campaign to clean up the beach.',
    blankHint: 'Dạng tính từ của ENVIRONMENT',
    correctAnswer: 'environmental',
    acceptedAnswers: ['environmental'],
    explanation:
      'Đứng trước danh từ "campaign" (chiến dịch) cần một tính từ: "environmental" (thuộc về môi trường), phù hợp với mạo từ "an".',
  },
  {
    id: 28,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Giới từ đi với tính từ',
    prompt: 'Lan is very interested _____ learning English through songs and movies.',
    blankHint: 'Điền 1 giới từ',
    correctAnswer: 'in',
    acceptedAnswers: ['in'],
    explanation:
      'Cấu trúc cố định: "be interested in + V-ing / N" (hứng thú, quan tâm đến việc gì).',
  },
  {
    id: 29,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Giới từ đi với tính từ',
    prompt: 'Vietnamese people are always proud _____ their rich cultural heritage.',
    blankHint: 'Điền 1 giới từ',
    correctAnswer: 'of',
    acceptedAnswers: ['of'],
    explanation:
      'Cấu trúc cố định: "be proud of + N / V-ing" (tự hào về điều gì).',
  },
  {
    id: 30,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Trạng từ quan hệ',
    prompt: 'This is the small village _____ my parents were born and grew up.',
    blankHint: 'Điền 1 trạng từ quan hệ',
    correctAnswer: 'where',
    acceptedAnswers: ['where'],
    explanation:
      '"the small village" chỉ nơi chốn và phía sau là mệnh đề đầy đủ ("my parents were born and grew up"), nên dùng trạng từ quan hệ "where" (= in which).',
  },
  {
    id: 31,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Câu bị động (Hiện tại đơn)',
    prompt: 'English _____ (speak) as a second language in many countries around the world.',
    blankHint: 'Chia động từ "speak" dạng bị động',
    correctAnswer: 'is spoken',
    acceptedAnswers: ['is spoken'],
    explanation:
      'Sự thật hiển nhiên ở hiện tại với chủ ngữ số ít "English" mang nghĩa bị động (được nói) -> chia bị động hiện tại đơn: "is spoken".',
  },
  {
    id: 32,
    section: 'fill-in',
    type: 'fill-blank',
    topic: 'Động từ nguyên mẫu có "to"',
    prompt: 'They promised _____ (help) the elderly people in their neighborhood every Sunday.',
    blankHint: 'Chia động từ "help"',
    correctAnswer: 'to help',
    acceptedAnswers: ['to help'],
    explanation:
      'Cấu trúc "promise + to V" (hứa sẽ làm gì). Do đó đáp án là "to help".',
  },

  // PHẦN 4: ĐỌC HIỂU & ĐIỀN TỪ ĐOẠN VĂN (33 - 40)
  {
    id: 33,
    section: 'reading',
    type: 'fill-blank',
    topic: 'Điền từ đoạn văn (Cụm từ cố định)',
    prompt: 'Chỗ trống (33): "...play an important _____ in Vietnamese culture..."',
    blankHint: '1 danh từ (vai trò)',
    correctAnswer: 'role',
    acceptedAnswers: ['role', 'part'],
    explanation:
      'Cụm từ cố định (collocation): "play an important role/part in..." nghĩa là đóng một vai trò quan trọng trong việc gì.',
  },
  {
    id: 34,
    section: 'reading',
    type: 'fill-blank',
    topic: 'Điền từ đoạn văn (Cụm động từ)',
    prompt: 'Chỗ trống (34): "...artisans have passed _____ their special skills from generation to generation..."',
    blankHint: '1 tiểu từ (truyền lại)',
    correctAnswer: 'down',
    acceptedAnswers: ['down'],
    explanation:
      'Cụm động từ lớp 9 (Unit 1): "pass down" nghĩa là truyền lại (kỹ năng, nghề thủ công, truyền thống) từ thế hệ này sang thế hệ khác.',
  },
  {
    id: 35,
    section: 'reading',
    type: 'fill-blank',
    topic: 'Điền từ đoạn văn (Giới từ)',
    prompt: 'Chỗ trống (35): "...Bat Trang is famous _____ its fine ceramic products..."',
    blankHint: '1 giới từ',
    correctAnswer: 'for',
    acceptedAnswers: ['for'],
    explanation:
      'Cấu trúc cố định: "be famous for..." (nổi tiếng về điều gì), tương đồng với "be well-known for" ở vế sau.',
  },
  {
    id: 36,
    section: 'reading',
    type: 'fill-blank',
    topic: 'Điền từ đoạn văn (Ngữ cảnh động từ)',
    prompt: 'Chỗ trống (36): "...helping artisans _____ their products online."',
    blankHint: '1 động từ nguyên mẫu (bán / quảng bá)',
    correctAnswer: 'sell',
    acceptedAnswers: ['sell', 'promote', 'market', 'advertise'],
    explanation:
      'Cấu trúc "help somebody (to) + V": giúp các nghệ nhân bán ("sell") hoặc quảng bá ("promote/market/advertise") sản phẩm trực tuyến.',
  },
  {
    id: 37,
    section: 'reading',
    type: 'fill-blank',
    topic: 'Điền từ đoạn văn (Từ vựng theo ngữ cảnh)',
    prompt: 'Chỗ trống (37): "...these unique villages will not _____ in the modern world."',
    blankHint: '1 động từ nguyên mẫu (biến mất)',
    correctAnswer: 'disappear',
    acceptedAnswers: ['disappear', 'vanish'],
    explanation:
      'Theo mạch câu điều kiện ("Nếu chúng ta tiếp tục ủng hộ nghệ nhân địa phương, những ngôi làng độc đáo này sẽ không biến mất trong thế giới hiện đại"), động từ phù hợp nhất là "disappear" (hoặc "vanish").',
  },
  {
    id: 38,
    section: 'reading',
    type: 'multiple-choice',
    topic: 'Đọc hiểu (Ý chính đoạn văn)',
    prompt: 'What is the main topic of the passage?',
    options: [
      { key: 'A', text: 'How to buy cheap factory goods in big cities' },
      { key: 'B', text: 'The importance, challenges, and preservation of Vietnamese craft villages' },
      { key: 'C', text: 'Why young people prefer living in rural areas' },
      { key: 'D', text: 'The history of silk weaving in Van Phuc' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đoạn 1 nêu vai trò của làng nghề, đoạn 2 nêu thách thức hiện tại và đoạn 3 đề cập giải pháp bảo tồn -> ý chính là tầm quan trọng, thách thức và cách bảo tồn các làng nghề Việt Nam.',
  },
  {
    id: 39,
    section: 'reading',
    type: 'multiple-choice',
    topic: 'Đọc hiểu (Chi tiết)',
    prompt: 'According to the passage, why is it difficult for handmade items to compete?',
    options: [
      { key: 'A', text: 'Artisans refuse to teach young workers' },
      { key: 'B', text: 'Tourists are not allowed to visit craft villages' },
      { key: 'C', text: 'Factory-made products are often less expensive' },
      { key: 'D', text: 'Ceramic products break easily during transport' },
    ],
    correctAnswer: 'C',
    explanation:
      'Thông tin ở cuối đoạn 2: "mass-produced factory goods are usually cheaper, making it harder for handmade items to compete" (hàng sản xuất công nghiệp thường rẻ hơn).',
  },
  {
    id: 40,
    section: 'reading',
    type: 'multiple-choice',
    topic: 'Đọc hiểu (Từ quy chiếu)',
    prompt: 'What does the word "they" in paragraph 3 refer to?',
    options: [
      { key: 'A', text: 'local authorities' },
      { key: 'B', text: 'visitors' },
      { key: 'C', text: 'cultural treasures' },
      { key: 'D', text: 'artisans' },
    ],
    correctAnswer: 'B',
    explanation:
      'Trong câu "When visitors come to experience making pottery or weaving silk themselves, they gain a deeper appreciation...", đại từ "they" thay thế cho chủ ngữ "visitors" ở vế trước.',
  },
];
