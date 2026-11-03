import { Card, Deck } from '../types';
import { HSK2_DECK, HSK2_CARDS } from './hsk2Deck';
import { HSK3_DECK, HSK3_CARDS } from './hsk3Deck';

export const INITIAL_DECKS: Deck[] = [
  {
    "id": "deck-hsk1-core",
    "userId": "system",
    "title": "Giáo Trình Chuẩn HSK 1 (15 Bài)",
    "description": "Trọn bộ 334 từ vựng chuẩn HSK 1 đầy đủ 15 bài học, kèm phiên âm, nghĩa tiếng Việt và phân chia tag theo bài.",
    "color": "#dc2626",
    "cardCount": 334,
    "isPublic": true,
    "isSystem": true,
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  HSK2_DECK,
  HSK3_DECK
];

const HSK1_CARDS: Card[] = [
  {
    "id": "card-hsk1-1",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "你好",
    "pinyin": "nǐ hǎo",
    "meaning": "xin chào",
    "contextClue": "Lời chào hỏi mở đầu cuộc gặp gỡ thân thiện và phổ biến nhất khi gặp ai đó.",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.974Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-2",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大家",
    "pinyin": "dàjiā",
    "meaning": "mọi người",
    "contextClue": "Từ dùng để gọi toàn thể những người cùng có mặt trong một tập thể hoặc nhóm.",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-3",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "tốt, khỏe",
    "contextClue": "Tính từ chỉ trạng thái tích cực, tốt lành hoặc sức khỏe ổn thỏa.",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-4",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "学生",
    "pinyin": "xuéshēng",
    "meaning": "học sinh, sinh viên",
    "contextClue": "Người đang học tập tại trường lớp dưới sự dẫn dắt của thầy cô giáo.",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-5",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "meaning": "thầy, cô",
    "contextClue": "Người làm nghề truyền đạt kiến thức, dạy học và giảng bài cho học sinh.",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-6",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "你们",
    "pinyin": "nǐmen",
    "meaning": "các bạn, các anh, các chị,...",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-7",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "meaning": "cảm ơn",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-8",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "meaning": "không có gì / đừng khách sáo",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-9",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "bạn học",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-10",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "meaning": "tạm biệt",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-11",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "王老师",
    "pinyin": "Wáng lǎoshī",
    "meaning": "Cô Vương (Tên riêng)",
    "tags": [
      "Bài 1",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-12",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "请问",
    "pinyin": "qǐngwèn",
    "meaning": "xin hỏi",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-13",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "你",
    "pinyin": "nǐ",
    "meaning": "bạn, anh, chị, em...",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-14",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "叫",
    "pinyin": "jiào",
    "meaning": "gọi là, tên là",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-15",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "gì, cái gì",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-16",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "meaning": "tên",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-17",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "我",
    "pinyin": "wǒ",
    "meaning": "tôi, mình...",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-18",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "不",
    "pinyin": "bù",
    "meaning": "không",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-19",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "是",
    "pinyin": "shì",
    "meaning": "là",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-20",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "meaning": "xin lỗi",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-21",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "meaning": "không sao, không có gì",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-22",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "没事",
    "pinyin": "méishì",
    "meaning": "không sao, không có gì",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-23",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "很",
    "pinyin": "hěn",
    "meaning": "rất",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-24",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "meaning": "vui, vui vẻ",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-25",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "meaning": "quen, làm quen",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-26",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "也",
    "pinyin": "yě",
    "meaning": "cũng",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-27",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "李文",
    "pinyin": "Lǐ Wén",
    "meaning": "Lý Văn (Tên riêng)",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-28",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "白家月",
    "pinyin": "Bái Jiāyuè",
    "meaning": "Bạch Gia Nguyệt (Tên riêng)",
    "tags": [
      "Bài 2",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-29",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "人",
    "pinyin": "rén",
    "meaning": "người",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-30",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "的",
    "pinyin": "de",
    "meaning": "của (trợ từ kết cấu)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-31",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "này, đây",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-32",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "谁",
    "pinyin": "shéi / shuí",
    "meaning": "ai",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-33",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "女朋友",
    "pinyin": "nǚpéngyou",
    "meaning": "bạn gái, người yêu",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-34",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "nào",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-35",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "国",
    "pinyin": "guó",
    "meaning": "quốc gia, đất nước",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-36",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "她",
    "pinyin": "tā",
    "meaning": "cô ấy, chị ấy, bạn ấy...",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-37",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "喂",
    "pinyin": "wèi",
    "meaning": "a lô",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-38",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "姐姐",
    "pinyin": "jiějie",
    "meaning": "chị gái",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-39",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "công việc, làm việc",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-40",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "还",
    "pinyin": "hái",
    "meaning": "vẫn",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-41",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "忙",
    "pinyin": "máng",
    "meaning": "bận, bận rộn",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-42",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "吗",
    "pinyin": "ma",
    "meaning": "phải không? (trợ từ nghi vấn)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-43",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "对",
    "pinyin": "duì",
    "meaning": "đúng",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-44",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "太",
    "pinyin": "tài",
    "meaning": "quá, lắm",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-45",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "meaning": "chúng tôi, chúng ta",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-46",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "nhớ / muốn",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-47",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "meaning": "Trung Quốc (Tên riêng)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-48",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "法国",
    "pinyin": "Fǎguó",
    "meaning": "nước Pháp (Tên riêng)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-49",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中文",
    "pinyin": "Zhōngwén",
    "meaning": "tiếng Trung Quốc (Tên riêng)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-50",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "泰国",
    "pinyin": "Tàiguó",
    "meaning": "Thái Lan (Tên riêng)",
    "tags": [
      "Bài 3",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-51",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "有",
    "pinyin": "yǒu",
    "meaning": "có",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-52",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "bao nhiêu",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-53",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "cái, chiếc, người, con... (lượng từ)",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-54",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哥哥",
    "pinyin": "gēge",
    "meaning": "anh trai",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-55",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "呢",
    "pinyin": "ne",
    "meaning": "thì sao (trợ từ cuối câu hỏi)",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-56",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "没有",
    "pinyin": "méiyǒu",
    "meaning": "không có",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-57",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "gia đình, nhà",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-58",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "mấy",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-59",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "口",
    "pinyin": "kǒu",
    "meaning": "lượng từ chỉ người trong gia đình",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-60",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "meaning": "bố, ba",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-61",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "meaning": "mẹ",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-62",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "妹妹",
    "pinyin": "mèimei",
    "meaning": "em gái",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-63",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "và",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-64",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "meaning": "con trai",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-65",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "孩子",
    "pinyin": "háizi",
    "meaning": "con, trẻ con, trẻ em",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-66",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "女儿",
    "pinyin": "nǚ'ér",
    "meaning": "con gái",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-67",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "tuổi",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-68",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "他",
    "pinyin": "tā",
    "meaning": "anh ấy, cậu ấy, ông ấy...",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-69",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "今年",
    "pinyin": "jīnnián",
    "meaning": "năm nay",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-70",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "bao nhiêu (phó từ chỉ mức độ)",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-71",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "lớn (chỉ tuổi tác)",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-72",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一百",
    "pinyin": "yībǎi",
    "meaning": "một trăm",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-73",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一千",
    "pinyin": "yīqiān",
    "meaning": "một nghìn",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-74",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "số 0",
    "tags": [
      "Bài 4",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.975Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.975Z",
    "updatedAt": "2026-10-04T09:44:17.975Z"
  },
  {
    "id": "card-hsk1-75",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "meaning": "hôm nay",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-76",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "号",
    "pinyin": "hào",
    "meaning": "ngày, mùng",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-77",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "月",
    "pinyin": "yuè",
    "meaning": "tháng",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-78",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "日",
    "pinyin": "rì",
    "meaning": "ngày",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-79",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "meaning": "thứ, tuần",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-80",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "星期日",
    "pinyin": "Xīngqīrì",
    "meaning": "Chủ nhật",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-81",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "星期天",
    "pinyin": "Xīngqītiān",
    "meaning": "Chủ nhật",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-82",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "meaning": "nghỉ, nghỉ ngơi",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-83",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "会",
    "pinyin": "huì",
    "meaning": "biết, có thể",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-84",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "做饭",
    "pinyin": "zuò fàn",
    "meaning": "nấu ăn",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-85",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "做",
    "pinyin": "zuò",
    "meaning": "làm, nấu",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-86",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "面条儿",
    "pinyin": "miàntiáor",
    "meaning": "mì, mì sợi",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-87",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "饺子",
    "pinyin": "jiǎozi",
    "meaning": "sủi cảo",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-88",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一些",
    "pinyin": "yīxiē",
    "meaning": "một số, một vài",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-89",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "菜",
    "pinyin": "cài",
    "meaning": "món ăn, rau",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-90",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下班",
    "pinyin": "xiàbān",
    "meaning": "tan làm, tan ca",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-91",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "新",
    "pinyin": "xīn",
    "meaning": "mới",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-92",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "máy tính, máy vi tính",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-93",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "真",
    "pinyin": "zhēn",
    "meaning": "thật, thực sự",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-94",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "好看",
    "pinyin": "hǎokàn",
    "meaning": "đẹp",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-95",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "meaning": "thích",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-96",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "它",
    "pinyin": "tā",
    "meaning": "nó (chỉ đồ vật, sự vật)",
    "tags": [
      "Bài 5",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-97",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "meaning": "điện thoại di động",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-98",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "电话",
    "pinyin": "diànhuà",
    "meaning": "điện thoại (máy cố định)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-99",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "号",
    "pinyin": "hào",
    "meaning": "số",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-100",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "meaning": "ngày mai",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-101",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "去",
    "pinyin": "qù",
    "meaning": "đi",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-102",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "meaning": "đâu, chỗ nào, nơi nào",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-103",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "muốn",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-104",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "超市",
    "pinyin": "chāoshì",
    "meaning": "siêu thị",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-105",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "买",
    "pinyin": "mǎi",
    "meaning": "mua",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-106",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "meaning": "đồ, đồ đạc",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-107",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "một ít, một vài",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-108",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "meaning": "sữa (bò)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-109",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "吃",
    "pinyin": "chī",
    "meaning": "ăn",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-110",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "晚饭",
    "pinyin": "wǎnfàn",
    "meaning": "bữa tối",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-111",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那边",
    "pinyin": "nàbian",
    "meaning": "bên kia, chỗ đó",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-112",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "包子",
    "pinyin": "bāozi",
    "meaning": "bánh bao (có nhân)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-113",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "meaning": "rất, vô cùng, cực kỳ",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-114",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "meaning": "ngon",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-115",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "meaning": "cơm (cơm trắng)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-116",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "thế nào, bằng cách nào",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-117",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "坐",
    "pinyin": "zuò",
    "meaning": "ngồi, đi (xe, tàu...)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-118",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "xe taxi",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-119",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "西安饭店",
    "pinyin": "Xī'ān Fàndiàn",
    "meaning": "Nhà hàng Tây An (Tên riêng)",
    "tags": [
      "Bài 6",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-120",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "现在",
    "pinyin": "xiànzài",
    "meaning": "bây giờ, hiện tại",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-121",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "点",
    "pinyin": "diǎn",
    "meaning": "giờ",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-122",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "早上",
    "pinyin": "zǎoshang",
    "meaning": "buổi sáng (sáng sớm)",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-123",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "meaning": "buổi sáng",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-124",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "分",
    "pinyin": "fēn",
    "meaning": "phút",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-125",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "课",
    "pinyin": "kè",
    "meaning": "tiết học, giờ học",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-126",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "meaning": "buổi chiều",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-127",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "见",
    "pinyin": "jiàn",
    "meaning": "gặp, gặp mặt",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-128",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "吧",
    "pinyin": "ba",
    "meaning": "nhé (trợ từ ngữ khí đề nghị)",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-129",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "电影院",
    "pinyin": "diànyǐngyuàn",
    "meaning": "rạp chiếu phim",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-130",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "看",
    "pinyin": "kàn",
    "meaning": "xem, nhìn, đọc",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-131",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "phim, điện ảnh",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-132",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "事",
    "pinyin": "shì",
    "meaning": "việc, sự việc",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-133",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上课",
    "pinyin": "shàngkè",
    "meaning": "lên lớp, đi học",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-134",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "呢",
    "pinyin": "ne",
    "meaning": "trợ từ ngữ khí trần thuật",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-135",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "半",
    "pinyin": "bàn",
    "meaning": "một nửa, rưỡi",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-136",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下课",
    "pinyin": "xiàkè",
    "meaning": "tan học",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-137",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "ở, tại",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-138",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "nhà",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-139",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "里",
    "pinyin": "lǐ / li",
    "meaning": "trong, bên trong",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-140",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "晚上",
    "pinyin": "wǎnshang",
    "meaning": "buổi tối",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-141",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "meaning": "bệnh viện",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-142",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "meaning": "đi làm, vào ca",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-143",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "店",
    "pinyin": "diàn",
    "meaning": "cửa hàng, cửa tiệm",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-144",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "菜",
    "pinyin": "cài",
    "meaning": "thức ăn, món ăn, rau",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-145",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "分钟",
    "pinyin": "fēnzhōng",
    "meaning": "phút",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-146",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "后",
    "pinyin": "hòu",
    "meaning": "sau, sau đó",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-147",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "buổi trưa",
    "tags": [
      "Bài 7",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-148",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "căn phòng",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-149",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "外",
    "pinyin": "wài",
    "meaning": "ngoài, bên ngoài",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-150",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "只",
    "pinyin": "zhī",
    "meaning": "con (lượng từ con vật)",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-151",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "meaning": "nhỏ, bé",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-152",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "猫",
    "pinyin": "māo",
    "meaning": "mèo",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-153",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "没",
    "pinyin": "méi",
    "meaning": "không, chưa",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-154",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "meaning": "nhìn thấy, trông thấy",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-155",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "桌子",
    "pinyin": "zhuōzi",
    "meaning": "bàn, cái bàn",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-156",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下",
    "pinyin": "xià",
    "meaning": "dưới, bên dưới",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-157",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "meaning": "đẹp, xinh đẹp",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-158",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "ở, tại",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-159",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "meaning": "trường học",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-160",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "书店",
    "pinyin": "shūdiàn",
    "meaning": "hiệu sách, nhà sách",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-161",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "前",
    "pinyin": "qián",
    "meaning": "phía trước",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-162",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "能",
    "pinyin": "néng",
    "meaning": "có thể",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-163",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "到",
    "pinyin": "dào",
    "meaning": "đến",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-164",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "午饭",
    "pinyin": "wǔfàn",
    "meaning": "bữa trưa",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-165",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "饭",
    "pinyin": "fàn",
    "meaning": "cơm",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-166",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "lớn, to",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-167",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "病人",
    "pinyin": "bìngrén",
    "meaning": "bệnh nhân",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-168",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "nhiều",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-169",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "meaning": "bác sĩ",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-170",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "làm việc",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-171",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "胡医生",
    "pinyin": "Hú yīshēng",
    "meaning": "Bác sĩ Hồ (Tên riêng)",
    "tags": [
      "Bài 8",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-172",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "前边",
    "pinyin": "qiánbian",
    "meaning": "phía trước",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-173",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "边",
    "pinyin": "bian / biān",
    "meaning": "phía, bên",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-174",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "lượng từ cho cửa hàng, doanh nghiệp",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-175",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那个",
    "pinyin": "nàge",
    "meaning": "đó, cái đó",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-176",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "外边",
    "pinyin": "wàibian",
    "meaning": "phía ngoài, bên ngoài",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-177",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "椅子",
    "pinyin": "yǐzi",
    "meaning": "ghế",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-178",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上",
    "pinyin": "shang / shàng",
    "meaning": "trên, trước",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-179",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "quyển, cuốn",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-180",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "书",
    "pinyin": "shū",
    "meaning": "sách",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-181",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "kia, đó",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-182",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "第",
    "pinyin": "dì",
    "meaning": "thứ (biểu thị số thứ tự)",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-183",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "meaning": "học, học tập",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-184",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "做",
    "pinyin": "zuò",
    "meaning": "làm",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-185",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "白天",
    "pinyin": "báitiān",
    "meaning": "ban ngày",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-186",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "读书",
    "pinyin": "dúshū",
    "meaning": "đọc sách, xem sách",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-187",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "với, cùng",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-188",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "meaning": "bạn, bạn bè",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-189",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "唱",
    "pinyin": "chàng",
    "meaning": "hát",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-190",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "歌",
    "pinyin": "gē",
    "meaning": "bài hát",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-191",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "好听",
    "pinyin": "hǎotīng",
    "meaning": "hay, nghe hay",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-192",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "ti vi, vô tuyến",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-193",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "meaning": "chó",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-194",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "玩",
    "pinyin": "wán",
    "meaning": "chơi",
    "tags": [
      "Bài 9",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-195",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "杯子",
    "pinyin": "bēizi",
    "meaning": "cốc, ly",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-196",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "售货员",
    "pinyin": "shòuhuòyuán",
    "meaning": "nhân viên bán hàng",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-197",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这边",
    "pinyin": "zhèbiān",
    "meaning": "bên này, phía này",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-198",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "钱",
    "pinyin": "qián",
    "meaning": "tiền",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-199",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这些",
    "pinyin": "zhèxiē",
    "meaning": "những cái này",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-200",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "đồng (đơn vị tiền tệ khẩu ngữ)",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-201",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那些",
    "pinyin": "nàxiē",
    "meaning": "những cái kia",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-202",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这儿",
    "pinyin": "zhèr",
    "meaning": "ở đây, chỗ này",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-203",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "水果",
    "pinyin": "shuǐguǒ",
    "meaning": "hoa quả, trái cây",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-204",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "少",
    "pinyin": "shǎo",
    "meaning": "ít",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-205",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "斤",
    "pinyin": "jīn",
    "meaning": "cân (đơn vị đo TQ = 0.5kg)",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-206",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "meaning": "táo",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-207",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "meaning": "rẻ",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-208",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "meaning": "cửa hàng",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-209",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "quần áo",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-210",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "件",
    "pinyin": "jiàn",
    "meaning": "chiếc, cái (lượng từ quần áo)",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-211",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "元",
    "pinyin": "yuán",
    "meaning": "đồng (nhân dân tệ)",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-212",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "thế nào, như thế nào",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-213",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "đắt",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-214",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "mặc",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-215",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "女",
    "pinyin": "nǚ",
    "meaning": "nữ, con gái",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-216",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "男",
    "pinyin": "nán",
    "meaning": "nam, con trai",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-217",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那儿",
    "pinyin": "nàr",
    "meaning": "ở kia, chỗ đó",
    "tags": [
      "Bài 10",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-218",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "时候",
    "pinyin": "shíhou",
    "meaning": "lúc, khi",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-219",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "饭店",
    "pinyin": "fàndiàn",
    "meaning": "nhà hàng, khách sạn",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-220",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "meaning": "biết, nhận ra",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-221",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "正在",
    "pinyin": "zhèngzài",
    "meaning": "đang (làm gì)",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-222",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "meaning": "tìm, kiếm",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-223",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "开车",
    "pinyin": "kāichē",
    "meaning": "lái xe (ô tô)",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-224",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "车",
    "pinyin": "chē",
    "meaning": "xe",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-225",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "đang",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-226",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "读",
    "pinyin": "dú",
    "meaning": "học, đọc",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-227",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大学",
    "pinyin": "dàxué",
    "meaning": "đại học",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-228",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大学生",
    "pinyin": "dàxuéshēng",
    "meaning": "sinh viên",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-229",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "学",
    "pinyin": "xué",
    "meaning": "học",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-230",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "医",
    "pinyin": "yī",
    "meaning": "y, y học, y khoa",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-231",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "弟弟",
    "pinyin": "dìdi",
    "meaning": "em trai",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-232",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "起床",
    "pinyin": "qǐchuáng",
    "meaning": "thức dậy, ngủ dậy, dậy",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-233",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "睡觉",
    "pinyin": "shuìjiào",
    "meaning": "ngủ",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-234",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "睡",
    "pinyin": "shuì",
    "meaning": "ngủ",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-235",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那里",
    "pinyin": "nàlǐ",
    "meaning": "chỗ kia, đằng kia, nơi đó, chỗ đó",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-236",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "meaning": "đâu, chỗ nào, nơi nào",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-237",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "meaning": "hôm qua",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-238",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "问",
    "pinyin": "wèn",
    "meaning": "hỏi",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-239",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "对",
    "pinyin": "duì",
    "meaning": "với, đối với",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-240",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "说",
    "pinyin": "shuō",
    "meaning": "nói",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-241",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "cần, muốn, phải",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.976Z",
    "updatedAt": "2026-10-04T09:44:17.976Z"
  },
  {
    "id": "card-hsk1-242",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "小朋友",
    "pinyin": "xiǎopéngyou",
    "meaning": "bạn nhỏ",
    "tags": [
      "Bài 11",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.976Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-243",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "meaning": "thời tiết",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-244",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这里",
    "pinyin": "zhèlǐ",
    "meaning": "ở đây, chỗ này",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-245",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "天",
    "pinyin": "tiān",
    "meaning": "thời tiết, trời",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-246",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下雨",
    "pinyin": "xià yǔ",
    "meaning": "mưa, mưa rơi",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-247",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "了",
    "pinyin": "le",
    "meaning": "rồi (trợ từ ngữ khí đổi trạng thái)",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-248",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "雨",
    "pinyin": "yǔ",
    "meaning": "mưa",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-249",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "有点儿",
    "pinyin": "yǒudiǎnr",
    "meaning": "hơi, hơi... một chút",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-250",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "cảm thấy",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-251",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "冷",
    "pinyin": "lěng",
    "meaning": "lạnh",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-252",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "下",
    "pinyin": "xià",
    "meaning": "(mưa, tuyết...) rơi",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-253",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "雪",
    "pinyin": "xuě",
    "meaning": "tuyết",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-254",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "来",
    "pinyin": "lái",
    "meaning": "đến",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-255",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "公司",
    "pinyin": "gōngsī",
    "meaning": "công ty",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-256",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "meaning": "ốm, bị ốm, bệnh, bị bệnh",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-257",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "看病",
    "pinyin": "kànbìng",
    "meaning": "khám bệnh",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-258",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "病",
    "pinyin": "bìng",
    "meaning": "ốm, bị ốm, bệnh, bị bệnh",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-259",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一点儿",
    "pinyin": "yīdiǎnr",
    "meaning": "một chút, một ít",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-260",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "药",
    "pinyin": "yào",
    "meaning": "thuốc",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-261",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "天",
    "pinyin": "tiān",
    "meaning": "ngày",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-262",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "回",
    "pinyin": "huí",
    "meaning": "về, quay về",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-263",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "sau đó, mới (chỉ trình tự)",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-264",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "喝",
    "pinyin": "hē",
    "meaning": "uống",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-265",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "热",
    "pinyin": "rè",
    "meaning": "nóng, ấm",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-266",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "nước",
    "tags": [
      "Bài 12",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-267",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "meaning": "có thể, được (cho phép làm gì)",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-268",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "lại, thêm lần nữa",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-269",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "问题",
    "pinyin": "wèntí",
    "meaning": "câu hỏi, vấn đề",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-270",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "卖",
    "pinyin": "mài",
    "meaning": "bán",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-271",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "打电话",
    "pinyin": "dǎ diànhuà",
    "meaning": "gọi điện thoại",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-272",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一下",
    "pinyin": "yīxià",
    "meaning": "một chút, thử (hành động nhanh)",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-273",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "服务员",
    "pinyin": "fúwùyuán",
    "meaning": "nhân viên phục vụ, người phục vụ",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-274",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "女士",
    "pinyin": "nǚshì",
    "meaning": "bà, cô, quý bà, quý cô",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-275",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "请",
    "pinyin": "qǐng",
    "meaning": "mời, xin, hãy",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-276",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "座",
    "pinyin": "zuò",
    "meaning": "ngồi",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-277",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "đưa cho, cho",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-278",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "杯",
    "pinyin": "bēi",
    "meaning": "ly, cốc, tách",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-279",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "cần, muốn",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-280",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "早饭",
    "pinyin": "zǎofàn",
    "meaning": "bữa sáng",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-281",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "这个",
    "pinyin": "zhè ge",
    "meaning": "cái này",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-282",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "meaning": "bánh mì",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-283",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "trứng gà",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-284",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "anh, ông, ngài, quý ông",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-285",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "一半",
    "pinyin": "yībàn",
    "meaning": "một nửa",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-286",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "trà, chè",
    "tags": [
      "Bài 13",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-287",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上",
    "pinyin": "shàng",
    "meaning": "lên (xe, tàu...)",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-288",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "火车",
    "pinyin": "huǒchē",
    "meaning": "tàu, tàu hoả, xe lửa",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-289",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "buổi trưa",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-290",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "开",
    "pinyin": "kāi",
    "meaning": "lái, chạy, khởi hành",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-291",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "有些",
    "pinyin": "yǒuxiē",
    "meaning": "có một số, có một vài",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-292",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "有的",
    "pinyin": "yǒude",
    "meaning": "có người, có cái",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-293",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "了",
    "pinyin": "le",
    "meaning": "rồi (trợ từ hoàn thành động tác)",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-294",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "写",
    "pinyin": "xiě",
    "meaning": "viết",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-295",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "都",
    "pinyin": "dōu",
    "meaning": "đều",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-296",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "听见",
    "pinyin": "tīngjiàn",
    "meaning": "nghe thấy",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-297",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "不要",
    "pinyin": "búyào",
    "meaning": "đừng, không được",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-298",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "meaning": "nói chuyện",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-299",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "听",
    "pinyin": "tīng",
    "meaning": "nghe",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-300",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哪些",
    "pinyin": "nǎxiē",
    "meaning": "những... nào",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-301",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "字",
    "pinyin": "zì",
    "meaning": "chữ",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-302",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "汉语",
    "pinyin": "Hànyǔ",
    "meaning": "tiếng Trung Quốc, tiếng Hán",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-303",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "汉字",
    "pinyin": "Hànzì",
    "meaning": "chữ Hán",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-304",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "明年",
    "pinyin": "míngnián",
    "meaning": "sang năm, năm tới",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-305",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上",
    "pinyin": "shàng",
    "meaning": "lên, bắt đầu vào mốc cố định",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-306",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中学",
    "pinyin": "zhōngxué",
    "meaning": "trường trung học, trung học",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-307",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "小学",
    "pinyin": "xiǎoxué",
    "meaning": "trường tiểu học, tiểu học",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-308",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "中学生",
    "pinyin": "zhōngxuéshēng",
    "meaning": "học sinh trung học / cấp hai",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-309",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "小学生",
    "pinyin": "xiǎoxuéshēng",
    "meaning": "học sinh tiểu học / cấp một",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-310",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "上学",
    "pinyin": "shàngxué",
    "meaning": "đi học, bắt đầu đi học",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-311",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "他们",
    "pinyin": "tāmen",
    "meaning": "họ, chúng, bọn họ (nam/chung)",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-312",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "她们",
    "pinyin": "tāmen",
    "meaning": "họ, chúng, bọn họ (toàn nữ)",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-313",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "它们",
    "pinyin": "tāmen",
    "meaning": "chúng, chúng nó (loài vật/đồ vật)",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-314",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "晚",
    "pinyin": "wǎn",
    "meaning": "muộn, trễ",
    "tags": [
      "Bài 14",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-315",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "爱",
    "pinyin": "ài",
    "meaning": "thích, yêu thích",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-316",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "哪个",
    "pinyin": "nǎge",
    "meaning": "cái nào, nào",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-317",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "去年",
    "pinyin": "qùnián",
    "meaning": "năm ngoái",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-318",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "男朋友",
    "pinyin": "nánpéngyou",
    "meaning": "bạn trai, người yêu",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-319",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "vài, mấy",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-320",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "年",
    "pinyin": "nián",
    "meaning": "năm",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-321",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "好玩儿",
    "pinyin": "hǎowánr",
    "meaning": "vui, thích, thú vị",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-322",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "西安",
    "pinyin": "Xī'ān",
    "meaning": "Tây An (Tên riêng)",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-323",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "北京",
    "pinyin": "Běijīng",
    "meaning": "Bắc Kinh (Tên riêng)",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-324",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "máy bay",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-325",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "cần, mất (thời gian)",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-326",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "小时",
    "pinyin": "xiǎoshí",
    "meaning": "tiếng đồng hồ, giờ",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-327",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "家人",
    "pinyin": "jiārén",
    "meaning": "người nhà",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-328",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "时间",
    "pinyin": "shíjiān",
    "meaning": "thời gian",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-329",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "meaning": "sân bay",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-330",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "接",
    "pinyin": "jiē",
    "meaning": "đón, tiếp đón",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-331",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "住",
    "pinyin": "zhù",
    "meaning": "ở",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-332",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "早",
    "pinyin": "zǎo",
    "meaning": "sớm",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-333",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "vậy thì, thế thì",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  },
  {
    "id": "card-hsk1-334",
    "deckId": "deck-hsk1-core",
    "userId": "system",
    "hanzi": "大兴机场",
    "pinyin": "Dàxīng Jīchǎng",
    "meaning": "sân bay Đại Hưng (Tên riêng)",
    "tags": [
      "Bài 15",
      "HSK 1"
    ],
    "interval": 0,
    "repetitions": 0,
    "easeFactor": 2.5,
    "dueDate": "2026-10-04T09:44:17.977Z",
    "status": "new",
    "createdAt": "2026-10-04T09:44:17.977Z",
    "updatedAt": "2026-10-04T09:44:17.977Z"
  }
];

export const INITIAL_CARDS: Card[] = [...HSK1_CARDS, ...HSK2_CARDS, ...HSK3_CARDS];
