const vocabData = [
  { fr: "bonjour", vi: "xin chào", type: "Danh từ", gender: "", topic: "Chào hỏi" },
  { fr: "merci", vi: "cảm ơn", type: "Danh từ", gender: "", topic: "Chào hỏi" },
  { fr: "au revoir", vi: "tạm biệt", type: "Cụm từ", gender: "", topic: "Chào hỏi" },
  { fr: "s'appeler", vi: "tên là", type: "Động từ", gender: "", topic: "Giới thiệu" },
  { fr: "je m'appelle", vi: "tôi tên là", type: "Cụm từ", gender: "", topic: "Giới thiệu" },
  { fr: "habiter", vi: "sống, cư trú", type: "Động từ", gender: "", topic: "Giới thiệu" },
  { fr: "étudiant", vi: "sinh viên nam", type: "Danh từ", gender: "Đực", topic: "Trường lớp" },
  { fr: "étudiante", vi: "sinh viên nữ", type: "Danh từ", gender: "Cái", topic: "Trường lớp" },
  { fr: "université", vi: "trường đại học", type: "Danh từ", gender: "Cái", topic: "Trường lớp" },
  { fr: "logement", vi: "chỗ ở", type: "Danh từ", gender: "Đực", topic: "Nơi ở" },
  { fr: "maison", vi: "ngôi nhà", type: "Danh từ", gender: "Cái", topic: "Nơi ở" },
  { fr: "famille", vi: "gia đình", type: "Danh từ", gender: "Cái", topic: "Gia đình" },
  { fr: "père", vi: "bố", type: "Danh từ", gender: "Đực", topic: "Gia đình" },
  { fr: "mère", vi: "mẹ", type: "Danh từ", gender: "Cái", topic: "Gia đình" },
  { fr: "ami", vi: "bạn nam", type: "Danh từ", gender: "Đực", topic: "Gia đình" },
  { fr: "amie", vi: "bạn nữ", type: "Danh từ", gender: "Cái", topic: "Gia đình" },
  { fr: "eau", vi: "nước", type: "Danh từ", gender: "Cái", topic: "Thức ăn" },
  { fr: "pain", vi: "bánh mì", type: "Danh từ", gender: "Đực", topic: "Thức ăn" },
  { fr: "pomme", vi: "quả táo", type: "Danh từ", gender: "Cái", topic: "Thức ăn" },
  { fr: "café", vi: "cà phê", type: "Danh từ", gender: "Đực", topic: "Thức ăn" },
  { fr: "petit", vi: "nhỏ", type: "Tính từ", gender: "Đực", topic: "Tính từ" },
  { fr: "petite", vi: "nhỏ", type: "Tính từ", gender: "Cái", topic: "Tính từ" },
  { fr: "bon", vi: "tốt", type: "Tính từ", gender: "Đực", topic: "Tính từ" },
  { fr: "bonne", vi: "tốt", type: "Tính từ", gender: "Cái", topic: "Tính từ" },
  { fr: "agréable", vi: "dễ chịu", type: "Tính từ", gender: "", topic: "Tính từ" },
  { fr: "travailler", vi: "làm việc", type: "Động từ", gender: "", topic: "Công việc" },
  { fr: "voyage", vi: "chuyến đi", type: "Danh từ", gender: "Đực", topic: "Du lịch" }
];

const searchInput = document.getElementById("searchInput");
const topicFilter = document.getElementById("topicFilter");
const vocabList = document.getElementById("vocabList");
const resultCount = document.getElementById("resultCount");

function initTopics() {
  const topics = [...new Set(vocabData.map(item => item.topic))];

  topics.forEach(topic => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    topicFilter.appendChild(option);
  });
}

function renderVocab(data) {
  vocabList.innerHTML = "";

  data.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.fr} = ${item.vi} | ${item.type} | ${item.gender || "—"}`;
    vocabList.appendChild(li);
  });

  resultCount.textContent = `Có ${data.length} từ`;
}

function filterVocab() {
  const keyword = searchInput.value.toLowerCase();
  const topic = topicFilter.value;

  const filtered = vocabData.filter(item => {
    const matchKeyword =
      item.fr.toLowerCase().includes(keyword) ||
      item.vi.toLowerCase().includes(keyword);

    const matchTopic = !topic || item.topic === topic;

    return matchKeyword && matchTopic;
  });

  renderVocab(filtered);
}

document.addEventListener("DOMContentLoaded", function () {
  initTopics();
  renderVocab(vocabData);

  searchInput.addEventListener("input", filterVocab);
  topicFilter.addEventListener("change", filterVocab);
});
