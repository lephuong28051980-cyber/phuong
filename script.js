const questions = [
    // CHẶNG 1: KHÁI NIỆM (1-5)
    { q: "Bản chất ăn mòn kim loại là quá trình gì?", options: ["Khử KL", "Oxi hóa KL", "Hòa tan", "Thủy phân"], correct: 1, stage: 1 },
    { q: "Gỉ sắt (Hình 22.1a) có màu gì?", options: ["Xanh lá", "Vàng", "Nâu đỏ", "Trắng"], correct: 2, stage: 1 },
    { q: "Ăn mòn hóa học có đặc điểm gì?", options: ["Phát sinh dòng điện", "Không phát sinh dòng điện", "Cần 2 cực", "Chỉ xảy ra trong axit"], correct: 1, stage: 1 },
    { q: "Sự phá hủy kim loại do tác dụng môi trường là?", options: ["Sự điện phân", "Sự ăn mòn", "Sự khử", "Sự kết tinh"], correct: 1, stage: 1 },
    { q: "Điều kiện ăn mòn hóa học là kim loại tiếp xúc với?", options: ["Chất điện li", "Chất oxi hóa", "KL khác", "Nước cất"], correct: 1, stage: 1 },

    // CHẶNG 2: PHÂN BIỆT (6-13)
    { q: "Trong ăn mòn điện hóa, tại Anode xảy ra quá trình?", options: ["Khử ion KL", "Khử H+", "Oxi hóa KL", "Oxi hóa OH-"], correct: 2, stage: 2 },
    { q: "Để xảy ra ăn mòn điện hóa cần mấy điều kiện đủ?", options: ["1", "2", "3", "4"], correct: 2, stage: 2 },
    { q: "Thép bị mòn trong không khí ẩm thuộc loại nào?", options: ["Ăn mòn hóa học", "Ăn mòn điện hóa", "Cả hai", "Không bị mòn"], correct: 1, stage: 2 },
    { q: "Sắt tiếp xúc Đồng trong chất điện li, KL bị mòn là?", options: ["Đồng", "Sắt", "Cả hai", "Không có"], correct: 1, stage: 2 },
    { q: "Vật bằng gang trong không khí ẩm, cực âm là?", options: ["Carbon", "Sắt", "Nước", "Oxy"], correct: 1, stage: 2 },
    { q: "Sự ăn mòn điện hóa phát sinh dòng điện nào?", options: ["Xoay chiều", "Một chiều", "Không có", "Cao áp"], correct: 1, stage: 2 },
    { q: "Đốt sắt trong oxy khô (Hình 22.2) là ăn mòn gì?", options: ["Điện hóa", "Hóa học", "Điện phân", "Không bị mòn"], correct: 1, stage: 2 },
    { q: "Điểm chung của ăn mòn HH và điện hóa là KL bị?", options: ["Khử", "Oxi hóa", "Hòa tan", "Bốc hơi"], correct: 1, stage: 2 },

    // CHẶNG 3: BẢO VỆ (14-18)
    { q: "Sơn, mạ là phương pháp bảo vệ gì?", options: ["Điện hóa", "Phủ bề mặt", "Hợp kim hóa", "Ức chế"], correct: 1, stage: 3 },
    { q: "Mạ vàng vỏ đồng hồ giúp bảo vệ KL bằng cách?", options: ["Vật hy sinh", "Cách ly bề mặt", "Tạo dòng điện", "Hòa tan"], correct: 1, stage: 3 },
    { q: "Gắn Kẽm vào vỏ tàu thép là phương pháp?", options: ["Phủ bề mặt", "Bảo vệ điện hóa", "Sơn", "Mạ điện"], correct: 1, stage: 3 },
    { q: "Vật hy sinh trong bảo vệ điện hóa phải có?", options: ["Khử yếu hơn", "Khử mạnh hơn", "Rẻ hơn", "Cứng hơn"], correct: 1, stage: 3 },
    { q: "Sắt tráng thiếc bảo vệ sắt vì?", options: ["Cách ly môi trường", "Thiếc mòn thay", "Thiếc là cực âm", "Sắt cứng hơn"], correct: 0, stage: 3 },

    // CHẶNG 4: THÍ NGHIỆM (19-22)
    { q: "Trong thí nghiệm Hình 22.3, bọt khí thoát ra ở?", options: ["Thanh sắt", "Thanh carbon", "Đáy ống", "Không có khí"], correct: 1, stage: 4 },
    { q: "Khi gắn Zn vào sắt, sắt sẽ mòn như thế nào?", options: ["Nhanh hơn", "Chậm hơn/Không mòn", "Ngay lập tức", "Cháy"], correct: 1, stage: 4 },
    { q: "Đinh sắt trong dung dịch muối bị mòn nhanh hơn vì?", options: ["Muối làm mềm sắt", "Muối là chất điện li", "Muối chứa oxy", "Muối nóng"], correct: 1, stage: 4 },
    { q: "Sau khi dùng dao sắt, nên làm gì để tránh gỉ?", options: ["Ngâm nước", "Rửa sạch, lau khô", "Để ngoài trời", "Hơ lửa"], correct: 1, stage: 4 }
];

let currentQuestionIndex = 0;
let timer = 0;
let interval;
const stageStartIndices = [0, 5, 13, 18]; 

function startGame() {
    const name = document.getElementById('student-name').value;
    const clazz = document.getElementById('student-class').value;
    if(!name || !clazz) return alert("Nhập Tên và Lớp nhé!");
    document.getElementById('display-info').innerText = name + " - " + clazz;
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    interval = setInterval(() => { timer++; document.getElementById('timer').innerText = timer; }, 1000);
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById('question-text').innerText = "Câu " + (currentQuestionIndex + 1) + ": " + q.q;
    const btns = document.querySelectorAll('.option-btn');
    q.options.forEach((opt, i) => { btns[i].innerText = opt; });
    document.getElementById('stage-info').innerText = "CHẶNG " + q.stage + " / 4";
}

function checkAnswer(choice) {
    const q = questions[currentQuestionIndex];
    if (choice === q.correct) {
        document.getElementById('snd-correct')?.play(); // Phát tiếng "Ting"
        currentQuestionIndex++;
        if (currentQuestionIndex >= questions.length) { victory(); }
        else if (questions[currentQuestionIndex].stage !== q.stage) { showEndStage(q.stage); }
        else { showQuestion(); }
    } else {
        document.getElementById('snd-wrong')?.play(); // Phát tiếng "Buzz"
        alert("✨ Ồ! Lối đi bị chặn. Quay lại đầu Chặng " + q.stage + " nhé!");
        currentQuestionIndex = stageStartIndices[q.stage - 1];
        showQuestion();
    }
}

function victory() {
    clearInterval(interval);
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    document.getElementById('end-title').innerText = "CHIẾN THẮNG!";
    document.getElementById('end-msg').innerText = "Bạn đã thoát khỏi mê cung trong " + timer + " giây.";
    document.getElementById('next-stage-btn').style.display = 'none';
}

function showEndStage(stage) {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.remove('hidden');
    document.getElementById('end-msg').innerText = "Chúc mừng! Bạn đã hoàn thành Chặng " + stage;
}

function nextStage() {
    document.getElementById('end-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    showQuestion();
}