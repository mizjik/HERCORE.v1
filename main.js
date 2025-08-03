<!DOCTYPE html><html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HERCORE.v1</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background: linear-gradient(to bottom right, #75c2f6, #f4f9ff);
      font-family: 'Courier New', Courier, monospace;
      display: flex;
           justify-content: center;
      align-items: center;
      height: 100vh;
      overflow: hidden;
    }
    .button-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .open-btn {
      padding: 16px 30px;
      font-size: 20px;
      background-color: #4aa9ff;
      color: white;
      border: none;
      border-radius: 30px;
      cursor: pointer;
      transition: 0.3s ease;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    }
    .open-btn:hover {
      background-color: #3293e6;
    }
    .container {
      max-width: 800px;
      background-color: rgba(255, 255, 255, 0.9);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.1);
      display: none;
      animation: fadeIn 1s ease-in-out forwards;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .letter {
      white-space: pre-wrap;
      line-height: 1.7;
      font-size: 18px;
      color: #333;
    }
    .signature {
      margin-top: 30px;
      text-align: right;
      font-weight: bold;
      color: #007bbf;
    }
    audio {
      display: none;
    }
  </style>
</head>
<body>
  <div class="button-container">
    <button class="open-btn" onclick="openLetter()">For My Babyy</button>
  </div>
  <div class="container" id="letterBox">
    <div class="letter">
Happy Birthday, babyy.I honestly don’t know how to start this perfectly, because I know I’ve made mistakes, and I know that lately, I haven’t always made you feel as loved or as appreciated as you truly deserve.

There were times I was distant… times I forgot the little things that mattered to you… and maybe even times I made you feel like you were asking for too much, when in reality, you were just asking for me.

I’m sorry for the moments I fell short. I’m sorry for not showing up the way you needed me to. I’m sorry for letting my moods, or pride, or distractions ever come between us.

But today… I want this to be different. I want you to feel celebrated, not just because it’s your birthday, but because you exist.

Because you are worth loving in your loudest moments and your quietest ones. Because you are rare. You are real. You’re someone I don’t ever want to lose.

This may just be a message, and I know I can’t fix everything with words, but I hope you see that this is me trying. Trying to make you feel the way you’ve always deserved to feel: Special. Chosen. Loved.

You are more than worth it. And even if I stumble again, I’ll keep choosing to grow, to show up, and to be better... for you.

And just in case you ever forget,

I love you 3000 — and that’s just today. From the one who always chooses you, even in alternate timelines.

Jeka </div> <div class="signature"></div>

  </div>
  <audio autoplay loop>
    <source src="best-part.mp3" type="audio/mp3" />
  </audio>  <script>
    function openLetter() {
      document.querySelector(".button-container").style.display = "none";
      document.getElementById("letterBox").style.display = "block";
    }
  </script></body>
</html> 
