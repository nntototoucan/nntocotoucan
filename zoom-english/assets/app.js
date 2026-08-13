(function () {
  "use strict";

  const DAY_COUNT = 14;
  const START_DAY = "2026-08-12";
  const SEOUL_OFFSET = "+09:00";
  const STATE_VERSION = "v1";
  const app = document.getElementById("app");
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.href = "data:,";
  document.head.append(favicon);

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function unlockIso(day) {
    const start = new Date(`${START_DAY}T00:00:00${SEOUL_OFFSET}`);
    const target = new Date(start.getTime() + (day - 1) * 86400000);
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(target).reduce((result, part) => {
      result[part.type] = part.value;
      return result;
    }, {});
    return `${parts.year}-${parts.month}-${parts.day}T18:30:00${SEOUL_OFFSET}`;
  }

  function isUnlocked(day, nowMs = Date.now()) {
    return nowMs >= Date.parse(unlockIso(day));
  }

  function formatUnlock(day, long = false) {
    const date = new Date(unlockIso(day));
    return new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      month: long ? "long" : "numeric",
      day: "numeric",
      weekday: long ? "short" : undefined,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(date) + " KST";
  }

  function stateKey(day) {
    return `zoom-english-${STATE_VERSION}-day${pad(day)}`;
  }

  function readState(day) {
    try {
      const parsed = JSON.parse(localStorage.getItem(stateKey(day)) || "{}");
      return {
        checks: Array.isArray(parsed.checks) ? parsed.checks.map(Boolean) : [],
        note: typeof parsed.note === "string" ? parsed.note : ""
      };
    } catch (_) {
      return { checks: [], note: "" };
    }
  }

  function completion(day) {
    const state = readState(day);
    return state.checks.length ? state.checks.filter(Boolean).length / state.checks.length : 0;
  }

  function renderDashboard() {
    const unlockedCount = window.ZOOM_DAYS.filter(item => isUnlocked(item.day)).length;
    const completedCount = window.ZOOM_DAYS.filter(item => completion(item.day) === 1).length;
    const cards = window.ZOOM_DAYS.map(item => {
      const open = isUnlocked(item.day);
      const percent = Math.round(completion(item.day) * 100);
      return `
        <article class="card day-card ${open ? "unlocked" : "locked"}">
          <div class="day-badge">DAY ${item.day}</div>
          <div>
            <h2>${item.title}</h2>
            <p class="sub">${item.structure}</p>
          </div>
          <span class="status-pill">${open ? (percent === 100 ? "완료" : "OPEN") : "LOCKED"}</span>
          <div class="mini-progress" aria-label="Day ${item.day} 진행률 ${percent}%"><span style="width:${percent}%"></span></div>
          ${open
            ? `<a class="button" href="day${pad(item.day)}.html">${percent ? "이어서 연습" : "오늘 연습 시작"}</a>`
            : `<span class="button secondary disabled" aria-disabled="true">${formatUnlock(item.day)} 해제</span>`}
        </article>`;
    }).join("");

    app.innerHTML = `
      <div class="shell">
        <header class="hero">
          <div class="eyebrow">Zoom English · 14-Day Sprint</div>
          <h1>짧게 생각하고,<br>완결해서 말하기</h1>
          <p class="hero-copy">매일 18:30 KST에 한 Day씩 열립니다. 하루 약 20분, 모바일에서 바로 말해보세요.</p>
          <div class="dashboard-summary">
            <div class="summary-box"><span class="summary-number">${unlockedCount} / 14</span><span class="summary-label">열린 Day</span></div>
            <div class="summary-box"><span class="summary-number">${completedCount} / 14</span><span class="summary-label">완료한 Day</span></div>
          </div>
        </header>
        <section class="card">
          <h2>14일 공통 규칙</h2>
          ${window.ZOOM_GLOBAL_RULES.map(rule => `<div class="rule">${rule}</div>`).join("")}
        </section>
        <section aria-labelledby="schedule-title">
          <h2 id="schedule-title" class="section-kicker">DAY별 일정</h2>
          <div class="day-list">${cards}</div>
        </section>
      </div>`;
  }

  function check(label, className = "task") {
    return `<label class="check"><input type="checkbox" class="${className}"><span>${label}</span></label>`;
  }

  function sectionHead(number, title, sub) {
    return `<div class="step-head"><div class="step-num">${number}</div><div><h2>${title}</h2><div class="sub">${sub}</div></div></div>`;
  }

  function renderLocked(dayData) {
    app.innerHTML = `
      <div class="shell locked-screen">
        <section class="hero">
          <div class="lock-icon" aria-hidden="true">🔒</div>
          <div class="eyebrow">Day ${dayData.day} · 아직 잠김</div>
          <h1>${dayData.title}</h1>
          <p class="hero-copy">하루에 하나씩 연습할 수 있도록 순서대로 열립니다. 이전 Day를 복습하며 기다려주세요.</p>
          <div class="unlock-time">${formatUnlock(dayData.day, true)}에 열립니다.</div>
          <a class="button" href="index.html">14일 대시보드로</a>
        </section>
      </div>`;
  }

  function renderDay(dayData) {
    if (!isUnlocked(dayData.day)) {
      renderLocked(dayData);
      return;
    }

    const previous = dayData.day > 1 ? `day${pad(dayData.day - 1)}.html` : "index.html";
    const previousLabel = dayData.day > 1 ? `Day ${dayData.day - 1}` : "대시보드";
    const next = dayData.day < DAY_COUNT ? `day${pad(dayData.day + 1)}.html` : "index.html";
    const nextLabel = dayData.day < DAY_COUNT ? `Day ${dayData.day + 1}` : "대시보드";
    const model = dayData.model.map((line, index) => `<div class="phrase"><span class="phrase-label">${index + 1}</span>${line}</div>`).join("");
    const substitutions = dayData.substitutions.map(item => `
      <div class="topic">
        <strong>${item[0]}</strong>
        ${item.slice(1).map(line => `<div>${line}</div>`).join("")}
      </div>`).join("");
    const prompts = dayData.prompts.map((item, index) => `
      <div class="prompt-card">
        <span class="prompt-label">Prompt ${index + 1}</span>
        <span class="prompt-ko">${item[0]}</span>
        <span class="prompt-hint">${item[1]}</span>
      </div>`).join("");

    app.innerHTML = `
      <div class="shell">
        <header class="hero">
          <div class="eyebrow">Day ${dayData.day} · Zoom English Sprint</div>
          <h1>${dayData.title}</h1>
          <p class="hero-copy">오늘 한 가지 목표: <strong>${dayData.objective}</strong></p>
          <div class="goal">20분 루틴 · 자동화 3분 → 모델 4분 → 바꿔 말하기 4분 → 즉흥 5분 → 최종 테스트·점검 4분</div>
        </header>

        <div class="progress-wrap">
          <div class="progress"><div class="progress-bar" id="progressBar"></div></div>
          <div class="progress-label" id="progressLabel">0 완료</div>
        </div>

        <section class="card">
          ${sectionHead("1", "자동화 chunks · 3분", "각 표현을 보지 않고 나올 때까지 3회씩")}
          <div class="section-kicker">각 문장 3번씩 소리 내기</div>
          ${dayData.chunks.map(chunk => `<div class="phrase">${chunk}</div>`).join("")}
          ${check("모든 chunk를 각각 3회씩 말했다.")}
        </section>

        <section class="card">
          ${sectionHead("2", "Guided model · 4분", dayData.structure)}
          <div class="section-kicker">짧은 완결 문장 사이에 멈춤을 넣어 2–3회</div>
          ${model}
          ${check("모델을 보면서 2회 말했다.")}
          ${check("문장 첫 단어만 보고 1회 말했다.")}
        </section>

        <section class="card">
          ${sectionHead("3", "Substitution drill · 4분", "구조는 유지하고 업무 주제만 교체")}
          <div class="grid">${substitutions}</div>
          ${dayData.substitutions.map(item => check(`${item[0]} 주제로 2회 말했다.`)).join("")}
        </section>

        <section class="card">
          ${sectionHead("4", "Spontaneous cards · 5분", "한국어 키워드만 보고 10초 안에 시작")}
          <div class="grid">${prompts}</div>
          <div class="rule repair"><strong>Repair rule:</strong> 문장이 꼬이면 안에서 고치지 말고 “Let me rephrase that.” 후 새 문장으로 시작.</div>
          ${check("모든 prompt를 준비 없이 20초 이내로 말했다.")}
        </section>

        <section class="card final" id="finalTest">
          ${sectionHead("✓", "Final 15–20 second test", "휴대폰 녹음을 켜고 대본 없이 한 번")}
          <div class="phrase"><span class="phrase-label">Final prompt</span>${dayData.finalQuestion}</div>
          <div class="rule">구조 힌트: ${dayData.finalHint}</div>
          <div class="actions"><button class="ghost" id="toggleModel" type="button">모델 다시 보기</button></div>
          <div id="modelReveal" class="hidden">${model}</div>
          ${check("최종 테스트를 1회 녹음했다.")}
          <div class="section-kicker">5-item self-check</div>
          ${dayData.checks.map(item => check(item)).join("")}
          <div class="section-kicker">오늘 무엇이 꼬였나요?</div>
          <textarea id="dailyNote" maxlength="800" placeholder="대본을 쓰지 말고, 말한 뒤 문제만 짧게 기록하세요. 예: 두 번째 문장에서 주어 변경 / 같은 이유 반복"></textarea>
          <p class="micro">체크와 메모는 이 기기의 브라우저에만 저장됩니다.</p>
        </section>

        <section class="card">
          <h2>오늘도 유지할 공통 규칙</h2>
          ${window.ZOOM_GLOBAL_RULES.map(rule => `<div class="rule">${rule}</div>`).join("")}
          <div class="actions"><button class="secondary" id="resetDay" type="button">Day ${dayData.day} 기록 초기화</button></div>
        </section>
      </div>

      <aside class="timer-panel" aria-label="20초 말하기 타이머">
        <span class="micro">SPEAKING TIMER</span>
        <div class="timer-row"><span class="timer-value" id="timerValue">00:20</span><button id="timerToggle" type="button">시작</button><button class="timer-reset" id="timerReset" type="button">초기화</button></div>
      </aside>

      <nav class="bottom-bar" aria-label="Day 이동">
        <div class="bottom-inner">
          <a class="button secondary" href="${previous}">← ${previousLabel}</a>
          <a class="button" href="${next}">${nextLabel} →</a>
        </div>
      </nav>`;

    document.querySelector(".progress-wrap").append(document.querySelector(".timer-panel"));
    bindDay(dayData.day);
  }

  function bindDay(day) {
    const tasks = Array.from(document.querySelectorAll(".task"));
    const note = document.getElementById("dailyNote");
    const progressBar = document.getElementById("progressBar");
    const progressLabel = document.getElementById("progressLabel");

    function updateProgress() {
      const done = tasks.filter(item => item.checked).length;
      const percent = tasks.length ? done / tasks.length * 100 : 0;
      progressBar.style.width = `${percent}%`;
      progressLabel.textContent = `${done} / ${tasks.length} 완료`;
    }

    function save() {
      localStorage.setItem(stateKey(day), JSON.stringify({
        checks: tasks.map(item => item.checked),
        note: note.value
      }));
      updateProgress();
    }

    const state = readState(day);
    tasks.forEach((item, index) => {
      item.checked = Boolean(state.checks[index]);
      item.addEventListener("change", save);
    });
    note.value = state.note;
    note.addEventListener("input", save);
    updateProgress();

    document.getElementById("toggleModel").addEventListener("click", event => {
      const reveal = document.getElementById("modelReveal");
      reveal.classList.toggle("hidden");
      event.currentTarget.textContent = reveal.classList.contains("hidden") ? "모델 다시 보기" : "모델 숨기기";
    });

    document.getElementById("resetDay").addEventListener("click", () => {
      if (!window.confirm(`Day ${day} 체크와 메모를 모두 초기화할까요?`)) return;
      localStorage.removeItem(stateKey(day));
      tasks.forEach(item => { item.checked = false; });
      note.value = "";
      updateProgress();
    });

    bindTimer();
  }

  function bindTimer() {
    const value = document.getElementById("timerValue");
    const toggle = document.getElementById("timerToggle");
    const reset = document.getElementById("timerReset");
    let remaining = 20;
    let interval = null;

    function paint() {
      value.textContent = `00:${pad(Math.max(0, remaining))}`;
    }

    function stop(label) {
      if (interval) window.clearInterval(interval);
      interval = null;
      toggle.textContent = label;
    }

    toggle.addEventListener("click", () => {
      if (interval) {
        stop("계속");
        return;
      }
      if (remaining <= 0) remaining = 20;
      toggle.textContent = "일시정지";
      interval = window.setInterval(() => {
        remaining -= 1;
        paint();
        if (remaining <= 0) {
          stop("다시");
          if (navigator.vibrate) navigator.vibrate([150, 70, 150]);
        }
      }, 1000);
    });

    reset.addEventListener("click", () => {
      remaining = 20;
      stop("시작");
      paint();
    });
  }

  function pageDay() {
    const match = document.body.dataset.day || location.pathname.match(/day(\d{2})\.html$/)?.[1];
    return match ? Number(match) : null;
  }

  window.ZoomEnglish = { unlockIso, isUnlocked, stateKey };

  if (document.body.dataset.page === "dashboard") {
    renderDashboard();
  } else {
    const day = pageDay();
    const data = window.ZOOM_DAYS.find(item => item.day === day);
    if (!data) {
      app.innerHTML = `<div class="shell"><section class="hero"><h1>Day를 찾을 수 없습니다.</h1><a class="button" href="index.html">대시보드로</a></section></div>`;
    } else {
      renderDay(data);
    }
  }
})();
