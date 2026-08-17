/* =====================================================
   EDUNOVA AI
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   SHORTCUTS
===================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


/* =====================================================
   ELEMENTS
===================================================== */

const loader = $("#loader");
const app = $("#app");

const sidebar = $("#sidebar");
const sidebarOverlay = $("#sidebarOverlay");
const menuButton = $("#menuButton");

const globalSearch = $("#globalSearch");
const sendSearch = $("#sendSearch");
const voiceButton = $("#voiceButton");

const chatInput = $("#chatInput");
const chatSend = $("#chatSend");
const chatMessages = $("#chatMessages");

const toast = $("#toast");
const toastText = $("#toastText");
const toastIcon = $("#toastIcon");

const notificationModal = $("#notificationModal");
const profileModal = $("#profileModal");


/* =====================================================
   LOADER
===================================================== */

window.addEventListener("load", () => {

  setTimeout(() => {

    loader.style.opacity = "0";
    loader.style.transition = "opacity .5s ease";

    setTimeout(() => {
      loader.classList.add("hidden");
      app.classList.remove("hidden");
    }, 500);

  }, 1800);

});


/* =====================================================
   TOAST
===================================================== */

let toastTimer;

function showToast(message, icon = "?") {

  toastText.textContent = message;
  toastIcon.textContent = icon;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);

}


/* =====================================================
   SIDEBAR
===================================================== */

function openSidebar() {

  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");

}

function closeSidebar() {

  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");

}

menuButton?.addEventListener("click", openSidebar);

sidebarOverlay?.addEventListener("click", closeSidebar);


/* =====================================================
   SECTION NAVIGATION
===================================================== */

function openSection(sectionName) {

  const sections = $$(".section");

  sections.forEach(section => {
    section.classList.remove("active-section");
  });

  const target = document.getElementById(sectionName);

  if (target) {
    target.classList.add("active-section");
  }

  $$(".nav-item[data-section], .bottom-item[data-section]")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.section === sectionName
      );

    });

  closeSidebar();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


$$("[data-section]").forEach(button => {

  button.addEventListener("click", () => {

    const section = button.dataset.section;

    if (section) {
      openSection(section);
    }

  });

});


/* =====================================================
   SEARCH
===================================================== */

function performSearch() {

  const query = globalSearch.value.trim();

  if (!query) {

    showToast(
      "Type a question for Eiki first.",
      "??"
    );

    globalSearch.focus();

    return;
  }

  openSection("chat");

  chatInput.value = query;

  sendChatMessage();

  globalSearch.value = "";

}


sendSearch?.addEventListener(
  "click",
  performSearch
);


globalSearch?.addEventListener(
  "keydown",
  event => {

    if (event.key === "Enter") {
      performSearch();
    }

  }
);


/* =====================================================
   CHAT
===================================================== */

function addMessage(text, sender = "assistant") {

  const wrapper = document.createElement("div");

  wrapper.className =
    sender === "user"
      ? "message user-message"
      : "message assistant-message";


  if (sender === "user") {

    wrapper.innerHTML = `
      <div class="message-avatar">U</div>

      <div class="message-content">
        <p>${escapeHTML(text)}</p>
      </div>
    `;

  } else {

    wrapper.innerHTML = `
      <div class="message-avatar">??</div>

      <div class="message-content">
        <strong>Eiki</strong>
        <p>${text}</p>
      </div>
    `;

  }


  chatMessages.appendChild(wrapper);

  chatMessages.scrollTop =
    chatMessages.scrollHeight;

}


function sendChatMessage() {

  const message = chatInput.value.trim();

  if (!message) {

    showToast(
      "Type something first.",
      "??"
    );

    return;
  }


  addMessage(message, "user");

  chatInput.value = "";


  saveRecentChat(message);


  showTyping();


  setTimeout(() => {

    removeTyping();

    const answer =
      generateDemoResponse(message);

    addMessage(answer, "assistant");

  }, 900);

}


chatSend?.addEventListener(
  "click",
  sendChatMessage
);


chatInput?.addEventListener(
  "keydown",
  event => {

    if (event.key === "Enter") {
      sendChatMessage();
    }

  }
);


/* =====================================================
   DEMO AI RESPONSE
===================================================== */

function generateDemoResponse(question) {

  const text = question.toLowerCase();


  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("hey")
  ) {

    return `
      Hello! ?? I'm <strong>Eiki</strong>,
      your EduNova AI assistant.
      What would you like to learn or create?
    `;

  }


  if (
    text.includes("math") ||
    text.includes("calculate")
  ) {

    return `
      Sure! ?? Send me the maths problem and
      I'll help you solve it step by step.
      <br><br>
      <em>Real AI solving can be connected through an AI API.</em>
    `;

  }


  if (
    text.includes("study") ||
    text.includes("exam")
  ) {

    return `
      Let's study! ??
      Tell me your subject and topic,
      and I can help you create notes,
      questions and a revision plan.
    `;

  }


  if (
    text.includes("image") ||
    text.includes("picture")
  ) {

    return `
      ?? You can use EduNova's AI Image section
      to describe the picture you want to create.
    `;

  }


  return `
    That's a great question! ??
    In this prototype, Eiki is demonstrating
    the chat experience.
    <br><br>
    Connect an AI API to make Eiki generate
    real-time answers to any question.
  `;

}


/* =====================================================
   TYPING INDICATOR
===================================================== */

function showTyping() {

  if ($("#typingIndicator")) {
    return;
  }


  const typing = document.createElement("div");

  typing.id = "typingIndicator";

  typing.className =
    "message assistant-message";


  typing.innerHTML = `
    <div class="message-avatar">??</div>

    <div class="message-content">
      <strong>Eiki</strong>
      <p>Thinking... ?</p>
    </div>
  `;


  chatMessages.appendChild(typing);

  chatMessages.scrollTop =
    chatMessages.scrollHeight;

}


function removeTyping() {

  const typing =
    $("#typingIndicator");

  typing?.remove();

}


/* =====================================================
   HTML SAFETY
===================================================== */

function escapeHTML(value) {

  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

}


/* =====================================================
   RECENT CHATS
===================================================== */

const recentChats = [];


function saveRecentChat(message) {

  recentChats.unshift({
    message,
    time: new Date().toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    )
  });


  if (recentChats.length > 6) {
    recentChats.pop();
  }


  renderRecentChats();

}


function renderRecentChats() {

  const container =
    $("#recentChats");

  if (!container) {
    return;
  }


  if (!recentChats.length) {

    container.innerHTML = `
      <div class="empty-history">
        <span>??</span>
        <p>Your recent conversations will appear here.</p>
      </div>
    `;

    return;

  }


  container.innerHTML =
    recentChats.map(item => `

      <button
        class="recent-chat-item"
        style="
          width:100%;
          display:flex;
          gap:12px;
          align-items:center;
          padding:15px;
          color:white;
          background:transparent;
          border:0;
          border-bottom:1px solid rgba(255,255,255,.06);
          text-align:left;
        "
      >

        <span>??</span>

        <span style="flex:1;min-width:0;">
          <strong
            style="
              display:block;
              white-space:nowrap;
              overflow:hidden;
              text-overflow:ellipsis;
            "
          >
            ${escapeHTML(item.message)}
          </strong>

          <small style="color:#64748b;">
            ${item.time}
          </small>
        </span>

      </button>

    `).join("");

}


$("#clearChats")?.addEventListener(
  "click",
  () => {

    recentChats.length = 0;

    renderRecentChats();

    showToast(
      "Recent chats cleared.",
      "???"
    );

  }
);


/* =====================================================
   VOICE ASSISTANT
===================================================== */

let recognition = null;


function setupVoiceRecognition() {

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


  if (!SpeechRecognition) {
    return null;
  }


  const recognizer =
    new SpeechRecognition();

  recognizer.lang = "en-IN";

  recognizer.interimResults = false;

  recognizer.continuous = false;


  recognizer.onstart = () => {

    showToast(
      "Eiki is listening...",
      "??"
    );

  };


  recognizer.onresult = event => {

    const transcript =
      event.results[0][0].transcript;

    globalSearch.value = transcript;

    openSection("chat");

    chatInput.value = transcript;

    sendChatMessage();

  };


  recognizer.onerror = () => {

    showToast(
      "Voice input could not start.",
      "??"
    );

  };


  return recognizer;

}


recognition =
  setupVoiceRecognition();


function startVoice() {

  if (!recognition) {

    showToast(
      "Voice recognition is not supported in this browser.",
      "??"
    );

    return;
  }


  try {
    recognition.start();
  } catch {
    showToast(
      "Voice assistant is already listening.",
      "??"
    );
  }

}


voiceButton?.addEventListener(
  "click",
  startVoice
);


$("#chatVoice")?.addEventListener(
  "click",
  startVoice
);


/* =====================================================
   "HEY EIKI"
===================================================== */

let eikiListening = false;


function activateEiki() {

  if (eikiListening) {
    return;
  }

  eikiListening = true;

  showToast(
    "Eiki is listening...",
    "??"
  );


  setTimeout(() => {

    eikiListening = false;

    startVoice();

  }, 700);

}


/*
  Demo keyboard shortcut:
  Press Ctrl + E to activate Eiki.
*/

document.addEventListener(
  "keydown",
  event => {

    if (
      event.ctrlKey &&
      event.key.toLowerCase() === "e"
    ) {

      event.preventDefault();

      activateEiki();

    }

  }
);


/* =====================================================
   CAMERA
===================================================== */

let cameraStream = null;


const startCameraButton =
  $("#startCamera");

const captureButton =
  $("#capturePhoto");

const cameraVideo =
  $("#cameraVideo");

const cameraCanvas =
  $("#cameraCanvas");

const imageUpload =
  $("#imageUpload");


startCameraButton?.addEventListener(
  "click",
  async () => {

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

      showToast(
        "Camera is not supported.",
        "??"
      );

      return;
    }


    try {

      cameraStream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "environment"
          },
          audio: false
        });


      cameraVideo.srcObject =
        cameraStream;

      cameraVideo.style.display =
        "block";


      $(".camera-placeholder").style.display =
        "none";


      showToast(
        "Camera started.",
        "??"
      );

    } catch (error) {

      showToast(
        "Camera permission was denied.",
        "??"
      );

    }

  }
);


captureButton?.addEventListener(
  "click",
  () => {

    if (!cameraStream) {

      showToast(
        "Start the camera first.",
        "??"
      );

      return;
    }


    cameraCanvas.width =
      cameraVideo.videoWidth;

    cameraCanvas.height =
      cameraVideo.videoHeight;


    const context =
      cameraCanvas.getContext("2d");


    context.drawImage(
      cameraVideo,
      0,
      0,
      cameraCanvas.width,
      cameraCanvas.height
    );


    cameraCanvas.style.display =
      "block";

    cameraVideo.style.display =
      "none";


    cameraStream
      .getTracks()
      .forEach(track => track.stop());


    showToast(
      "Photo captured.",
      "??"
    );

  }
);


/* =====================================================
   IMAGE UPLOAD
===================================================== */

imageUpload?.addEventListener(
  "change",
  event => {

    const file =
      event.target.files[0];

    if (!file) {
      return;
    }


    const reader =
      new FileReader();


    reader.onload = event => {

      const preview =
        $("#cameraPreview");


      preview.innerHTML = `
        <img
          src="${event.target.result}"
          alt="Uploaded image"
          style="
            width:100%;
            height:100%;
            max-height:500px;
            object-fit:contain;
            border-radius:20px;
          "
        >
      `;


      showToast(
        "Image uploaded.",
        "???"
      );

    };


    reader.readAsDataURL(file);

  }
);


/* =====================================================
   CAMERA QUESTION
===================================================== */

$("#askCamera")?.addEventListener(
  "click",
  () => {

    const question =
      $("#cameraQuestion").value.trim();


    if (!question) {

      showToast(
        "Ask Eiki a question about the image.",
        "??"
      );

      return;
    }


    showToast(
      "Eiki is analyzing the image...",
      "??"
    );


    setTimeout(() => {

      showToast(
        "Connect an AI Vision API for real image analysis.",
        "?"
      );

    }, 1000);

  }
);


/* =====================================================
   AI IMAGE GENERATOR DEMO
===================================================== */

$("#generateImage")?.addEventListener(
  "click",
  () => {

    const prompt =
      $("#imagePrompt").value.trim();


    if (!prompt) {

      showToast(
        "Describe the image first.",
        "??"
      );

      return;
    }


    const preview =
      $("#imagePreview");


    preview.innerHTML = `
      <div style="font-size:45px;">
        ?
      </div>

      <h2 style="margin-top:12px;">
        Creating your idea...
      </h2>

      <p style="margin-top:8px;color:#94a3b8;">
        "${escapeHTML(prompt)}"
      </p>

      <div
        style="
          width:180px;
          height:5px;
          margin-top:20px;
          overflow:hidden;
          border-radius:10px;
          background:rgba(255,255,255,.08);
        "
      >
        <div
          style="
            width:40%;
            height:100%;
            background:linear-gradient(90deg,#3b82f6,#8b5cf6);
            animation:loading 1.2s infinite;
          "
        ></div>
      </div>
    `;


    showToast(
      "Image generation started.",
      "??"
    );


    setTimeout(() => {

      preview.innerHTML = `
        <div style="font-size:50px;">
          ???
        </div>

        <h2 style="margin-top:12px;">
          Prototype Complete
        </h2>

        <p style="margin-top:8px;color:#94a3b8;">
          Connect an image-generation API
          to generate the actual image.
        </p>

        <button
          class="primary-button"
          style="margin-top:18px;"
          onclick="showToast('Image API can be connected here.', '??')"
        >
          Connect AI
        </button>
      `;

    }, 1800);

  }
);


/* =====================================================
   CREATE TOOLS
===================================================== */

$$("[data-tool]").forEach(button => {

  button.addEventListener(
    "click",
    () => {

      const tool =
        button.dataset.tool;


      const names = {

        document:
          "AI Document Creator",

        presentation:
          "AI Presentation Maker",

        spreadsheet:
          "AI Spreadsheet",

        notes:
          "AI Smart Notes",

        poster:
          "AI Poster Maker",

        resume:
          "AI Resume Builder"

      };


      showToast(
        `${names[tool] || "AI Tool"} opened.`,
        "?"
      );

    }
  );

});


/* =====================================================
   STUDY TOOLS
===================================================== */

$$("[data-study]").forEach(button => {

  button.addEventListener(
    "click",
    () => {

      const type =
        button.dataset.study;


      const names = {

        notes:
          "Smart Notes",

        quiz:
          "Quiz Generator",

        flashcards:
          "Flashcards",

        planner:
          "Study Planner"

      };


      showToast(
        `${names[type]} prototype opened.`,
        "??"
      );

    }
  );

});


/* =====================================================
   NOTIFICATIONS
===================================================== */

$("#notificationButton")?.addEventListener(
  "click",
  () => {

    notificationModal.classList.add("show");

  }
);


/* =====================================================
   PROFILE
===================================================== */

$("#profileButton")?.addEventListener(
  "click",
  () => {

    profileModal.classList.add("show");

  }
);


/* =====================================================
   CLOSE MODALS
===================================================== */

$$("[data-close]").forEach(button => {

  button.addEventListener(
    "click",
    () => {

      const id =
        button.dataset.close;

      document
        .getElementById(id)
        ?.classList.remove("show");

    }
  );

});


[notificationModal, profileModal]
  .forEach(modal => {

    modal?.addEventListener(
      "click",
      event => {

        if (event.target === modal) {
          modal.classList.remove("show");
        }

      }
    );

  });


/* =====================================================
   DARK MODE BUTTON
===================================================== */

$("#darkModeButton")?.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "light-mode"
    );


    if (
      document.body.classList.contains(
        "light-mode"
      )
    ) {

      showToast(
        "Light mode prototype enabled.",
        "??"
      );

    } else {

      showToast(
        "Dark mode enabled.",
        "??"
      );

    }

  }
);


/* =====================================================
   UPGRADE
===================================================== */

$("#upgradeButton")?.addEventListener(
  "click",
  () => {

    showToast(
      "Pro subscription coming so