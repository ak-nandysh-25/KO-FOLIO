const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// THEME SWITCHER
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themePreferenceKey = "portfolio-theme";
let savedTheme = null;

try {
  savedTheme = window.localStorage.getItem(themePreferenceKey);
} catch (error) {
  console.warn("Theme preference could not be read from storage.", error);
}

const initialTheme = savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : "light";

function setTheme(theme, savePreference) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";

  if (savePreference) {
    try {
      window.localStorage.setItem(themePreferenceKey, isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Theme preference could not be saved to storage.", error);
    }
  }
}

setTheme(initialTheme, false);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme, true);
  });
}

// TECHNOLOGY STACK
const technologies = [
  { name: "HTML5", color: "#E34F26", mark: "5", iconColor: "#E34F26" },
  { name: "CSS3", color: "#1572B6", mark: "3", iconColor: "#1572B6" },
  { name: "JavaScript", color: "#1E1E1E", mark: "JS", iconColor: "#F7DF1E" },
  { name: "Angular", color: "#DD0031", mark: "A", iconColor: "#DD0031" },
  { name: "Bootstrap", color: "#7952B3", mark: "B", iconColor: "#7952B3" },
  { name: "React", color: "#149ECA", mark: "⚛", iconColor: "#149ECA" },
  { name: "Figma", color: "#1E1E1E", mark: "F", iconColor: "#FFFFFF", multicolor: true },
  { name: "Node.js", color: "#339933", mark: "⬡", iconColor: "#339933" },
  { name: "Express.js", color: "#1E1E1E", mark: "ex", iconColor: "#1E1E1E" },
  { name: ".NET", color: "#512BD4", mark: ".N", iconColor: "#512BD4" },
  { name: "C#", color: "#68217A", mark: "C#", iconColor: "#68217A" },
  { name: "MongoDB", color: "#47A248", mark: "M", iconColor: "#47A248" },
  { name: "SQL", color: "#00758F", mark: "▤", iconColor: "#00758F" },
  { name: "Git", color: "#F05032", mark: "⑂", iconColor: "#F05032" },
  { name: "GitHub", color: "#181717", mark: "⌂", iconColor: "#181717" },
  { name: "Jenkins", color: "#D24939", mark: "J", iconColor: "#D24939" },
  { name: "Docker", color: "#2496ED", mark: "▥", iconColor: "#2496ED" },
  { name: "Kubernetes", color: "#326CE5", mark: "☸", iconColor: "#326CE5" },
  { name: "Terraform", color: "#7B42BC", mark: "tf", iconColor: "#7B42BC" },
  { name: "CI/CD", color: "#0EA5E9", mark: "∞", iconColor: "#0EA5E9" },
  { name: "AWS", color: "#232F3E", mark: "aws", iconColor: "#232F3E" },
  { name: "Azure", color: "#0078D4", mark: "A", iconColor: "#0078D4" },
  { name: "Azure DevOps", color: "#0078D7", mark: "∞", iconColor: "#0078D7" },
  { name: "Blockster", color: "#4F46E5", mark: "⬢", iconColor: "#4F46E5" },
  { name: "LLM", color: "#8B5CF6", mark: "✦", iconColor: "#8B5CF6" },
  { name: "AI Agent", color: "#EC4899", mark: "◎", iconColor: "#EC4899" },
  { name: "RAG", color: "#10B981", mark: "⌕", iconColor: "#10B981" },
  { name: "Vector DB", color: "#06B6D4", mark: "◇", iconColor: "#06B6D4" }
];

function createTechnologyPill(technology) {
  const pill = document.createElement("span");
  pill.className = "technology-pill";
  pill.style.setProperty("--brand-color", technology.color);

  const icon = document.createElement("span");
  icon.className = `technology-icon${technology.multicolor ? " technology-icon-multicolor" : ""}`;
  icon.setAttribute("aria-hidden", "true");
  if (!technology.multicolor) icon.style.setProperty("--icon-color", technology.iconColor);
  icon.textContent = technology.mark;

  const label = document.createElement("span");
  label.className = "technology-label";
  label.textContent = technology.name;

  pill.append(icon, label);
  return pill;
}

document.querySelectorAll("[data-tech-row]").forEach(row => {
  const start = Number(row.dataset.techRow) * 14;
  const items = technologies.slice(start, start + 14);
  const track = row;
  const original = document.createElement("span");
  original.className = "tech-run";
  items.forEach(technology => original.append(createTechnologyPill(technology)));

  const duplicate = original.cloneNode(true);
  duplicate.setAttribute("aria-hidden", "true");
  track.append(original, duplicate);
});

const physicsStage = document.querySelector(".physics-stage");
if (physicsStage) {
  technologies.forEach((technology, index) => {
    const pill = createTechnologyPill(technology);
    pill.style.setProperty("--drop-delay", `${index * 38}ms`);
    physicsStage.append(pill);
  });

  if (!reducedMotion) {
    if ("IntersectionObserver" in window) {
      const stackObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          physicsStage.classList.add("is-dropping");
          stackObserver.disconnect();
        }
      }, { threshold: 0.15 });
      stackObserver.observe(physicsStage);
    } else {
      physicsStage.classList.add("is-dropping");
    }
  }
}

const stackDropButton = document.querySelector(".stack-drop-button");
if (stackDropButton && physicsStage) {
  stackDropButton.addEventListener("click", () => {
    if (reducedMotion) return;
    physicsStage.classList.remove("is-dropping");
    void physicsStage.offsetWidth;
    physicsStage.classList.add("is-dropping");
  });
}

// SKILL WORKFLOW CANVAS
const workflowCanvas = document.querySelector(".workflow-canvas");
if (workflowCanvas && !reducedMotion) {
  const workflowNodes = [...workflowCanvas.querySelectorAll("[data-node]")];
  const workflowReset = workflowCanvas.querySelector(".workflow-reset");
  const nodeOffsets = new Map();

  workflowNodes.forEach(node => {
    nodeOffsets.set(node, { x: 0, y: 0 });

    node.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" && window.innerWidth <= 650) return;
      const rect = node.getBoundingClientRect();
      const canvasRect = workflowCanvas.getBoundingClientRect();
      const offset = nodeOffsets.get(node) || { x: 0, y: 0 };
      const startX = event.clientX;
      const startY = event.clientY;
      node.classList.add("is-dragging");
      node.setPointerCapture?.(event.pointerId);

      const move = moveEvent => {
        const nextX = offset.x + moveEvent.clientX - startX;
        const nextY = offset.y + moveEvent.clientY - startY;
        const minX = canvasRect.left - rect.left + 8;
        const maxX = canvasRect.right - rect.right - 8;
        const minY = canvasRect.top - rect.top + 8;
        const maxY = canvasRect.bottom - rect.bottom - 8;
        const clampedX = Math.max(minX, Math.min(maxX, nextX));
        const clampedY = Math.max(minY, Math.min(maxY, nextY));
        node.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
        nodeOffsets.set(node, { x: clampedX, y: clampedY });
      };

      const stop = () => {
        node.classList.remove("is-dragging");
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerup", stop);
        node.removeEventListener("pointercancel", stop);
      };

      node.addEventListener("pointermove", move);
      node.addEventListener("pointerup", stop);
      node.addEventListener("pointercancel", stop);
    });
  });

  workflowReset?.addEventListener("click", () => {
    workflowNodes.forEach(node => {
      nodeOffsets.set(node, { x: 0, y: 0 });
      node.style.transform = "";
    });
  });
}

// TARGET CURSOR
const targetCursor = document.querySelector(".target-cursor");
const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");

if (targetCursor) {
  if (finePointer.matches) document.body.classList.add("custom-cursor-enabled");
  const corners = [...targetCursor.querySelectorAll(".target-cursor__corner")];
  const dot = targetCursor.querySelector(".target-cursor__dot");
  const label = targetCursor.querySelector(".target-cursor__label");
  const targetSelector = ".cursor-target, a, button, [role='button']";
  const pointer = { x: 0, y: 0, inside: false, pressed: false };
  let target = null;
  let raf = 0;

  const spring = (state, goal, stiffness = 900, damping = 38) => {
    state.v += (stiffness * (goal - state.x) - damping * state.v) / 60;
    state.x += state.v / 60;
  };

  const findTarget = element => element?.closest?.(targetSelector) || null;
  const setCursorVisibility = () => {
    if (pointer.inside) {
      targetCursor.style.opacity = "1";
    } else {
      targetCursor.style.opacity = "0";
    }
  };

  const frame = () => {
    const rect = target?.getBoundingClientRect();
    const locked = !!rect && pointer.inside;
    let cx = pointer.x;
    let cy = pointer.y;
    let halfW = 18;
    let halfH = 18;
    let angle = 0;
    let radius = 2;

    if (locked) {
      cx = rect.left + rect.width / 2 + (pointer.x - (rect.left + rect.width / 2)) * 0.08;
      cy = rect.top + rect.height / 2 + (pointer.y - (rect.top + rect.height / 2)) * 0.08;
      halfW = rect.width / 2 + 6;
      halfH = rect.height / 2 + 6;
      radius = Math.min(parseFloat(getComputedStyle(target).borderTopLeftRadius) + 6 || 2, 12);
    }

    const squeeze = pointer.pressed ? 0.86 : 1;
    const positions = [
      [-halfW, -halfH],
      [halfW, -halfH],
      [halfW, halfH],
      [-halfW, halfH]
    ];
    let left = Infinity;
    let top = Infinity;

    corners.forEach((corner, i) => {
      const [lx, ly] = positions[i];
      const x = cx + lx * squeeze;
      const y = cy + ly * squeeze;
      left = Math.min(left, x);
      top = Math.min(top, y);
      corner.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${[0, 90, 180, 270][i]}deg)`;
      corner.style.width = "12px";
      corner.style.height = "12px";
      corner.style.borderWidth = "3px 0 0 3px";
      corner.style.borderTopLeftRadius = `${radius}px`;
    });

    dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) scale(${pointer.pressed ? 0.65 : 1})`;

    const text = locked ? target.getAttribute("data-cursor-label") || "" : "";
    label.textContent = text;
    label.style.opacity = text ? "1" : "0";
    label.style.transform = `translate3d(${left}px, ${top - 8}px, 0) translateY(-100%)`;

    raf = 0;
  };

  const wake = () => {
    if (!raf) raf = window.requestAnimationFrame(frame);
  };

  window.addEventListener("pointermove", event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    document.body.classList.add("custom-cursor-enabled");
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.inside = true;
    target = findTarget(event.target);
    setCursorVisibility();
    wake();
  }, { passive: true });

  window.addEventListener("pointerdown", event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    pointer.pressed = true;
    wake();
  }, { passive: true });

  window.addEventListener("pointerup", event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    pointer.pressed = false;
    wake();
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => {
    pointer.inside = false;
    pointer.pressed = false;
    target = null;
    setCursorVisibility();
  });

  window.addEventListener("scroll", () => {
    if (pointer.inside) wake();
  }, { passive: true });
}

// PAGE LOADER
(() => {
  const loader = document.querySelector(".loader");
  if (!loader) return;

  const progressPath = loader.querySelector(".loader-gauge-progress");
  const needle = loader.querySelector(".loader-needle");
  const valueLabel = loader.querySelector(".loader-value");
  const tickMarks = loader.querySelector(".loader-tick-marks");
  const startTime = performance.now();
  const minimumDisplayTime = reducedMotion ? 0 : 900;
  const finishDuration = reducedMotion ? 0 : 360;
  let ready = document.readyState === "complete";
  let lastProgress = 0;
  let finishStartedAt = null;
  let finishStartValue = 0;
  let previousValue = -1;

  if (!ready) {
    window.addEventListener("load", () => {
      ready = true;
    }, { once: true });
  }

  if (tickMarks) {
    const svgNamespace = "http://www.w3.org/2000/svg";

    for (let index = 0; index <= 24; index += 1) {
      const angle = Math.PI - (Math.PI * index / 24);
      const major = index % 4 === 0;
      const innerRadius = major ? 245 : 256;
      const outerRadius = major ? 270 : 265;
      const tick = document.createElementNS(svgNamespace, "line");

      tick.setAttribute("x1", String(320 + Math.cos(angle) * innerRadius));
      tick.setAttribute("y1", String(310 - Math.sin(angle) * innerRadius));
      tick.setAttribute("x2", String(320 + Math.cos(angle) * outerRadius));
      tick.setAttribute("y2", String(310 - Math.sin(angle) * outerRadius));
      if (major) tick.classList.add("loader-tick-major");
      tickMarks.append(tick);
    }
  }

  let gaugeLength = 0;
  if (progressPath && typeof progressPath.getTotalLength === "function") {
    gaugeLength = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = String(gaugeLength);
    progressPath.style.strokeDashoffset = String(gaugeLength);
  }

  function setProgress(progress) {
    lastProgress = Math.max(0, Math.min(100, progress));
    const roundedProgress = Math.round(lastProgress);

    loader.setAttribute("aria-valuenow", String(roundedProgress));
    if (roundedProgress !== previousValue && valueLabel) {
      valueLabel.textContent = String(roundedProgress).padStart(2, "0");
      previousValue = roundedProgress;
    }

    if (progressPath && gaugeLength) {
      progressPath.style.strokeDashoffset = String(gaugeLength * (1 - lastProgress / 100));
    }

    if (needle) {
      needle.setAttribute("transform", `rotate(${180 + lastProgress * 1.8} 320 310)`);
    }
  }

  function finishIntro() {
    loader.classList.add("is-hidden");
    loader.setAttribute("aria-hidden", "true");
    window.dispatchEvent(new Event("portfolio:intro-complete"));
  }

  function animate(now) {
    const elapsed = now - startTime;

    if (!ready || elapsed < minimumDisplayTime) {
      setProgress(99 * (1 - Math.exp(-elapsed / 560)));
      window.requestAnimationFrame(animate);
      return;
    }

    if (finishStartedAt === null) {
      finishStartedAt = now;
      finishStartValue = lastProgress;
    }

    const finishProgress = finishDuration === 0
      ? 1
      : Math.min((now - finishStartedAt) / finishDuration, 1);
    const easedProgress = 1 - (1 - finishProgress) ** 3;
    setProgress(finishStartValue + (100 - finishStartValue) * easedProgress);

    if (finishProgress === 1) {
      window.setTimeout(finishIntro, reducedMotion ? 0 : 120);
      return;
    }

    window.requestAnimationFrame(animate);
  }

  setProgress(0);
  window.requestAnimationFrame(animate);
})();

// MOBILE + COMPACT HEADER NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navMoreToggle = document.querySelector(".nav-more-toggle");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");
const speakWidget = document.querySelector(".speak-widget");

function closeNavigation() {
  navLinks?.classList.remove("active");
  menuToggle?.setAttribute("aria-expanded", "false");
  navMoreToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("active") ?? false;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navMoreToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("active") ?? false;
  navMoreToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks?.classList.contains("active")) {
    closeNavigation();
    (menuToggle || navMoreToggle)?.focus();
  }
});

// SCROLL-TRIGGERED HEADER + SPEAK TO ME
let scrollTicking = false;
function updateScrollUI() {
  const y = window.scrollY || document.documentElement.scrollTop;
  navbar?.classList.toggle("scrolled", y > 100);
  speakWidget?.classList.toggle("is-visible", y > 350);
  if (y <= 100) closeNavigation();
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .details-panel, .contact-section, .process-card, .snapshot-item, .faq-section, .pricing-section, .education-card, .skill-card"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => {
    const siblingIndex = Array.from(element.parentElement.children).indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 3) * 90}ms`);
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// SKILL BAR ANIMATION
const skillBars = document.querySelectorAll(".skill-bar span");

if ("IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));
} else {
  skillBars.forEach(bar => bar.classList.add("active"));
}

// HERO TEXT ENTRANCE
const heroContent = document.querySelector(".hero-content");

if (heroContent && !reducedMotion) {
  heroContent.animate(
    [
      { opacity: 0, transform: "translateY(35px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    {
      duration: 1100,
      easing: "cubic-bezier(.2,.8,.2,1)",
      fill: "forwards"
    }
  );
}

// SIGNATURE WRITING ANIMATION
const heroSignature = document.querySelector(".hero-name");
const signaturePenMotion = heroSignature
  ? heroSignature.querySelector(".signature-pen-motion")
  : null;

if (heroSignature && "IntersectionObserver" in window) {
  let signatureVisible = false;
  let introComplete = false;

  function playSignature() {
    if (!introComplete || !signatureVisible || reducedMotion) return;

    heroSignature.classList.remove("is-writing");
    void heroSignature.getBoundingClientRect();

    window.requestAnimationFrame(() => {
      if (!introComplete || !signatureVisible) return;
      heroSignature.classList.add("is-writing");
      if (signaturePenMotion && typeof signaturePenMotion.beginElement === "function") {
        signaturePenMotion.beginElement();
      }
    });
  }

  window.addEventListener("portfolio:intro-complete", () => {
    introComplete = true;
    playSignature();
  }, { once: true });

  const signatureObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (signatureVisible) return;
        signatureVisible = true;
        playSignature();
      } else {
        signatureVisible = false;
        heroSignature.classList.remove("is-writing");
      }
    });
  }, { threshold: 0.6 });

  signatureObserver.observe(heroSignature);
}

// 3D POINTER TILT
if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll("[data-tilt], .project-preview, .service-card").forEach(element => {
    element.addEventListener("pointermove", event => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      element.style.setProperty("--tilt-x", `${(x - 0.5) * 8}deg`);
      element.style.setProperty("--tilt-y", `${(0.5 - y) * 8}deg`);
      element.style.setProperty("--spot-x", `${x * 100}%`);
      element.style.setProperty("--spot-y", `${y * 100}%`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
    });
  });

}

if (!reducedMotion) {
  const heroContent = document.querySelector(".hero-content");
  const heroTitleRest = document.querySelector(".hero-title-rest");
  const heroArt = document.querySelector(".hero-art");

  if (heroContent && heroTitleRest) {
    heroContent.addEventListener("pointermove", event => {
      const rect = heroContent.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroTitleRest.style.setProperty("--hero-rest-x", `${x * -4}px`);
      heroTitleRest.style.setProperty("--hero-rest-y", `${y * -3}px`);
      if (heroArt) {
        heroArt.style.setProperty("--hero-art-x", `${x * -12}px`);
        heroArt.style.setProperty("--hero-art-y", `${y * -8}px`);
      }
    });

    heroContent.addEventListener("pointerleave", () => {
      heroTitleRest.style.setProperty("--hero-rest-x", "0px");
      heroTitleRest.style.setProperty("--hero-rest-y", "0px");
      if (heroArt) {
        heroArt.style.setProperty("--hero-art-x", "0px");
        heroArt.style.setProperty("--hero-art-y", "0px");
      }
    });
  }
}

// PROJECT SHOWCASE
const projectListItems = [...document.querySelectorAll(".project-list-item")];
const projectPanels = [...document.querySelectorAll(".project-feature-panel")];

function activateProject(projectId) {
  projectListItems.forEach(item => {
    const isActive = item.dataset.project === projectId;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-expanded", String(isActive));
  });

  projectPanels.forEach(panel => {
    panel.classList.toggle("active", panel.dataset.projectPanel === projectId);
  });
}

projectListItems.forEach(item => {
  item.addEventListener("mouseenter", () => activateProject(item.dataset.project));
  item.addEventListener("focus", () => activateProject(item.dataset.project));
  item.addEventListener("click", () => activateProject(item.dataset.project));
});

// PROJECT FILTERS
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card[data-category]");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(item => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// PROJECT DETAILS DIALOG
const projectDialog = document.querySelector(".project-dialog");

if (projectDialog && typeof projectDialog.showModal === "function") {
  const dialogTitle = projectDialog.querySelector("#project-dialog-title");
  const dialogCategory = projectDialog.querySelector(".dialog-category");
  const dialogDescription = projectDialog.querySelector(".dialog-description");
  const dialogStack = projectDialog.querySelector(".dialog-stack");
  const closeDialog = projectDialog.querySelector(".dialog-close");

  document.querySelectorAll(".project-open").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!card) return;

      dialogTitle.textContent = card.querySelector(".project-info h3").textContent;
      dialogCategory.textContent = card.querySelector(".project-index").textContent;
      dialogDescription.textContent = card.querySelector(".project-info p").textContent;
      dialogStack.replaceChildren();

      card.querySelector(".project-info small").textContent
        .split("·")
        .map(item => item.trim())
        .filter(Boolean)
        .forEach(item => {
          const tag = document.createElement("span");
          tag.textContent = item;
          dialogStack.append(tag);
        });

      projectDialog.showModal();
    });
  });

  closeDialog.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      projectDialog.close();
    }
  });
  projectDialog.addEventListener("click", event => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

// FAQ ACCORDION
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const shouldExpand = button.getAttribute("aria-expanded") !== "true";

    document.querySelectorAll(".faq-question").forEach(item => {
      item.setAttribute("aria-expanded", "false");
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = true;
    });

    button.setAttribute("aria-expanded", String(shouldExpand));
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    if (answer) answer.hidden = !shouldExpand;
  });
});

// CONTACT FORM
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const status = contactForm.querySelector(".form-status");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonContent = submitButton?.innerHTML;
    const subjectInput = contactForm.querySelector('[name="_subject"]');
    const replyToInput = contactForm.querySelector('[name="_replyto"]');
    const subject = `Portfolio inquiry from ${name}`;
    const controller = new AbortController();
    const requestTimeout = window.setTimeout(() => controller.abort(), 7000);

    formData.set("_replyto", email);
    formData.set("_subject", subject);
    if (subjectInput) subjectInput.value = subject;
    if (replyToInput) replyToInput.value = email;
    status.textContent = "Sending...";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/konandysh25@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
        signal: controller.signal
      });
      const result = await response.json();
      const resultMessage = String(result.message || "").toLowerCase();
      const needsActivation = resultMessage.includes("activation")
        || resultMessage.includes("activate");

      if (needsActivation) {
        status.textContent = "First-time setup: check konandysh25@gmail.com and activate the form.";
        return;
      }

      if (!response.ok || String(result.success).toLowerCase() !== "true") {
        throw new Error(result.message || "The message could not be sent.");
      }

      status.textContent = "Message sent successfully. Thank you!";
      contactForm.reset();
    } catch (error) {
      console.error("Contact form submission failed.", error);
      contactForm.submit();
    } finally {
      window.clearTimeout(requestTimeout);
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonContent || "Send message";
      }
    }
  });
}

// PORTFOLIO SNAPSHOT COUNTERS
const counters = document.querySelectorAll("[data-count]");

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  if (!Number.isFinite(target)) return;

  if (reducedMotion) {
    counter.textContent = String(target).padStart(2, "0");
    return;
  }

  const duration = 900;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = String(Math.round(target * eased)).padStart(2, "0");
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => counterObserver.observe(counter));
} else {
  counters.forEach(animateCounter);
}

// SCROLL PROGRESS AND ACTIVE NAV LINK
const progressBar = document.querySelector(".scroll-progress");
const sections = document.querySelectorAll("main [id]");
const navItems = document.querySelectorAll(".nav-links a");
const scrollIllustrations = document.querySelectorAll(".scroll-illustration");
let scrollUpdatePending = false;

function updateScrollIllustrations() {
  if (reducedMotion) return;

  const viewportCenter = window.innerHeight * 0.5;
  scrollIllustrations.forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.bottom < -150 || rect.top > window.innerHeight + 150) return;

    const offset = (viewportCenter - (rect.top + rect.height / 2)) * 0.035;
    const shift = Math.max(-28, Math.min(28, offset));
    element.style.setProperty("--scroll-shift", `${shift.toFixed(1)}px`);
  });
}

function updateScrollState() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;

  updateScrollIllustrations();

  let currentSection = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navItems.forEach(link => {
    const isActive = link.getAttribute("href") === `#${currentSection}`;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  scrollUpdatePending = false;
}

window.addEventListener("scroll", () => {
  if (!scrollUpdatePending) {
    window.requestAnimationFrame(updateScrollState);
    scrollUpdatePending = true;
  }
}, { passive: true });

window.addEventListener("resize", updateScrollState);
updateScrollState();

