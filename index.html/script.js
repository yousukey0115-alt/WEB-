// HTMLの要素を取得
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

// ハンバーガーメニュー
menuButton.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});


// READ MOREボタン
const changeButton = document.getElementById("changeButton");
const message = document.getElementById("message");

changeButton.addEventListener("click", function() {
    message.textContent = "新しい価値と体験を、ここから創造します。";
});


// サービス情報
const serviceList = [
    {
        title: "WEB DESIGN",
        description: "美しく使いやすいWebサイトを制作します。"
    },
    {
        title: "BRANDING",
        description: "ブランドの魅力を最大限に引き出します。"
    },
    {
        title: "DEVELOPMENT",
        description: "最新技術でWebサイトを構築します。"
    },
    {
        title: "SEO",
        description: "検索エンジンからの集客をサポートします。"
    }
];


// カードを自動生成
const serviceGrid = document.getElementById("serviceGrid");

serviceList.forEach(function(service) {

    const card = document.createElement("div");

    card.className = "service-card reveal";

    card.innerHTML = `
        <h3>${service.title}</h3>
        <p>${service.description}</p>
    `;

    serviceGrid.appendChild(card);

});


// スクロールアニメーション
const reveals = document.querySelectorAll(".reveal");

function showElements() {

    reveals.forEach(function(element) {

        const position = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", showElements);

showElements();


// 3Dマウスアニメーション
const cards = document.querySelectorAll(".service-card");

cards.forEach(function(card) {

    card.addEventListener("mousemove", function(e) {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", function() {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});
// カードをクリックすると詳細を表示
cards.forEach(function(card) {

    card.addEventListener("click", function() {

        const title = card.querySelector("h3").textContent;

        alert(title + " の詳細ページへようこそ！");

    });

});
// モーダルの要素を取得
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

// カードをクリックしたとき
cards.forEach(function(card) {

    card.addEventListener("click", function() {

        const title = card.querySelector("h3").textContent;
        const description = card.querySelector("p").textContent;

        modalTitle.textContent = title;
        modalDescription.textContent = description;

        modal.classList.add("active");

    });

});

// 閉じるボタン
modalClose.addEventListener("click", function() {
    modal.classList.remove("active");
});

// 背景をクリックして閉じる
modal.addEventListener("click", function(e) {

    if (e.target === modal) {
        modal.classList.remove("active");
    }

});
// お問い合わせフォーム
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");


// お問い合わせフォームの入力チェック
contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const message = document.getElementById("userMessage").value.trim();

    if (name === "") {
        formMessage.textContent = "お名前を入力してください。";
        return;
    }

    if (email === "") {
        formMessage.textContent = "メールアドレスを入力してください。";
        return;
    }

    if (message === "") {
        formMessage.textContent = "お問い合わせ内容を入力してください。";
        return;
    }

    formMessage.textContent =
        name + " さん、お問い合わせありがとうございます！";

    contactForm.reset();

});
// ローディング画面
window.addEventListener("load", function() {

    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.classList.add("hidden");
    }, 1000);

});