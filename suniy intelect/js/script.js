// ===============================
// Mahalliy AI Chat - script.js
// ===============================

// IT kodlari uchun knowledge base
const knowledgeBase = {
  html: `
<!DOCTYPE html>
<html>
<head>
  <title>Salom HTML</title>
</head>
<body>
  <h1>Salom, dunyo!</h1>
</body>
</html>
  `,
  css: `
body {
  background: #222;
  color: white;
  font-family: Arial;
}
h1 {
  color: cyan;
}
  `,
  javascript: `
function salom() {
  console.log("Salom, JavaScript!");
}
salom();
  `,
  python: `
def salom():
    print("Salom, Python!")

salom()
  `,
  c: `
#include <stdio.h>
int main() {
    printf("Salom, C!\\n");
    return 0;
}
  `,
  cpp: `
#include <iostream>
using namespace std;
int main() {
    cout << "Salom, C++!" << endl;
    return 0;
}
  `,
  java: `
public class Salom {
    public static void main(String[] args) {
        System.out.println("Salom, Java!");
    }
}
  `,
  php: `
<?php
echo "Salom, PHP!";
?>
  `,
  sql: `
CREATE TABLE foydalanuvchilar (
  id INTEGER PRIMARY KEY,
  ism TEXT,
  yosh INTEGER
);
INSERT INTO foydalanuvchilar (ism, yosh) VALUES ('Shaxzod', 15);
  `
};

// Foydalanuvchi so‘rovini tekshirish va knowledgeBase’dan javob qaytarish
function getKnowledgeAnswer(userInput) {
  const lower = userInput.toLowerCase();

  if (lower.includes("html")) return knowledgeBase.html;
  if (lower.includes("css")) return knowledgeBase.css;
  if (lower.includes("js") || lower.includes("javascript")) return knowledgeBase.javascript;
  if (lower.includes("python")) return knowledgeBase.python;
  if (lower.includes("c++") || lower.includes("cpp")) return knowledgeBase.cpp;
  if (lower.includes("c ")) return knowledgeBase.c;
  if (lower.includes("java")) return knowledgeBase.java;
  if (lower.includes("php")) return knowledgeBase.php;
  if (lower.includes("sql")) return knowledgeBase.sql;

  return null; // Agar mos kelmasa
}

// Chat javobini generatsiya qilish
function generateResponse(userInput) {
  // Avval knowledgeBase’dan tekshiramiz
  const knowledgeAnswer = getKnowledgeAnswer(userInput);
  if (knowledgeAnswer) {
    return "Mana senga kerakli kod:\n\n" + knowledgeAnswer;
  }

  // Agar topilmasa oddiy javob qaytaradi
  return "Siz: '" + userInput + "' deb yozdingiz. Men asta-sekin ko‘proq narsalarni o‘rganaman.🔊";
}

// Chat oynasiga xabar qo‘shish
function addMessage(sender, text) {
  const chatBox = document.getElementById("chat-box");
  const message = document.createElement("div");
  message.className = sender;
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Foydalanuvchi xabar yuborishi
function sendMessage() {
  const input = document.getElementById("user-input");
  const userText = input.value.trim();
  if (!userText) return;

  addMessage("user", "👤: " + userText);

  const botResponse = generateResponse(userText);
  addMessage("bot", "🤖: " + botResponse);

  input.value = "";
}
