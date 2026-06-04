export const questions = [
  {
    id: 1,
    studentName: "Аружан Сейтова",
    studentPhone: "**** 9284",
    level: "A2",
    status: "Новый",
    time: "12:30",
    message: "Здравствуйте! У меня вопрос по теме Present Perfect...",
    messages: [
      { sender: "student", text: "Здравствуйте! У меня вопрос по теме Present Perfect. Не совсем понимаю, когда использовать just, а когда already.", time: "12:30" },
      { sender: "teacher", text: "Привет, Аружан! Давай разберем. Just мы используем, когда действие только что произошло. Already — когда оно произошло раньше, чем ожидалось.", time: "12:45" },
      { sender: "student", text: "Ааа, поняла! Спасибо большое.", time: "12:50" }
    ],
    topic: "Present Perfect",
    materials: [{ name: "Грамматика - Present Perfect.pdf", size: "1.2 MB" }]
  },
  {
    id: 2,
    studentName: "Арман Сулейманов",
    studentPhone: "**** 7153",
    level: "A2",
    status: "В работе",
    time: "Вчера",
    message: "Не могу открыть файл с домашним заданием...",
    messages: [],
    topic: "Домашнее задание"
  }
];
