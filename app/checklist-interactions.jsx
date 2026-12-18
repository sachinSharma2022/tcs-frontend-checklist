"use client";

import { useEffect } from "react";

function csvCell(value) {
  const text = String(value ?? "");
  const safe = /^\s*[=+@-]|^[\r\n\t]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

function downloadReport(answers, checks) {
  const rows = [
    ["Developer", answers.get("developer")],
    ["Email", answers.get("email")],
    ["Project or page", answers.get("project")],
    ["Ticket or PR link", answers.get("ticket")],
    ["Review notes", answers.get("notes")],
    [],
    ["Category", "Check", "Status"],
    ...checks.map(({ category, label, name }) => [category, label, answers.get(name)]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Frontend_WCAG_Review.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function setCheckError(check, invalid) {
  const { row, options, message } = check;
  row.classList.toggle("invalid", invalid);
  message.hidden = !invalid;
  if (invalid) {
    options.setAttribute("aria-invalid", "true");
    options.setAttribute("aria-describedby", message.id);
  } else {
    options.removeAttribute("aria-invalid");
    options.removeAttribute("aria-describedby");
  }
}

export default function ChecklistInteractions() {
  useEffect(() => {
    const form = document.getElementById("review");
    const progress = document.getElementById("progress");
    const metrics = document.getElementById("metrics");
    const feedback = document.getElementById("feedback");
    const submitButton = form.querySelector('button[type="submit"]');
    const navigation = document.getElementById("navigation");
    const sections = Array.from(form.querySelectorAll("[data-checklist-section]"), (panel) => {
      const link = navigation.querySelector(`a[href="#${panel.id}"]`);
      const category = panel.querySelector("h2").textContent;
      const checks = Array.from(panel.querySelectorAll(".check"), (row) => {
        const input = row.querySelector("input");
        return {
          row,
          input,
          name: input.name,
          label: row.querySelector(".check-name").textContent,
          options: row.querySelector(".options"),
          message: row.querySelector(".validation-message"),
          category,
        };
      });
      return { panel, link, checks, counter: link.querySelector(".section-count") };
    });
    const checks = sections.flatMap((section) => section.checks);
    let missingCheck;
    let activeLink = navigation.querySelector("[aria-current]");
    let scheduledFrame = null;

    function setActiveLink(link) {
      if (activeLink === link) return;
      activeLink?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "location");
      activeLink = link;
    }

    function updateActiveSection() {
      const threshold = window.innerHeight * 0.25;
      const current = sections.findLast(({ panel }) => panel.getBoundingClientRect().top <= threshold);
      setActiveLink((current ?? sections[0]).link);
    }

    function scheduleActiveSectionUpdate() {
      if (scheduledFrame !== null) return;
      scheduledFrame = requestAnimationFrame(() => {
        scheduledFrame = null;
        updateActiveSection();
      });
    }

    function selectLinkedSection() {
      const linked = sections.find(({ link }) => link.hash === location.hash);
      if (linked) setActiveLink(linked.link);
      else scheduleActiveSectionUpdate();
    }

    function updateProgress() {
      const totals = { Done: 0, "Needs Fix": 0, "N/A": 0 };
      let answered = 0;
      for (const { panel, checks, counter } of sections) {
        const selected = panel.querySelectorAll('input[type="radio"]:checked');
        for (const input of selected) totals[input.value]++;
        answered += selected.length;
        const count = `${selected.length}/${checks.length}`;
        if (counter.textContent !== count) counter.textContent = count;
      }
      progress.value = answered;
      metrics.textContent = `${answered} of ${checks.length} answered · ${totals.Done} done · ${totals["Needs Fix"]} need a fix · ${totals["N/A"]} N/A`;
    }

    function handleChange(event) {
      feedback.textContent = "";
      if (event.target.type !== "radio") return;
      updateProgress();
      if (missingCheck?.name === event.target.name) {
        setCheckError(missingCheck, false);
        missingCheck = undefined;
      }
    }

    function handleSubmit(event) {
      event.preventDefault();
      const answers = new FormData(form);
      const nextMissing = checks.find(({ name }) => !answers.has(name));
      if (nextMissing) {
        if (missingCheck && missingCheck !== nextMissing) setCheckError(missingCheck, false);
        missingCheck = nextMissing;
        setCheckError(missingCheck, true);
        feedback.textContent = `Choose an option for “${missingCheck.label}”`;
        missingCheck.input.focus();
        return;
      }

      if (missingCheck) {
        setCheckError(missingCheck, false);
        missingCheck = undefined;
      }
      downloadReport(answers, checks);
      feedback.textContent = "Report downloaded.";
    }

    form.addEventListener("change", handleChange);
    form.addEventListener("submit", handleSubmit);
    window.addEventListener("scroll", scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveSectionUpdate);
    window.addEventListener("hashchange", selectLinkedSection);
    window.addEventListener("pageshow", updateProgress);
    selectLinkedSection();
    updateProgress();
    submitButton.disabled = false;

    return () => {
      submitButton.disabled = true;
      form.removeEventListener("change", handleChange);
      form.removeEventListener("submit", handleSubmit);
      window.removeEventListener("scroll", scheduleActiveSectionUpdate);
      window.removeEventListener("resize", scheduleActiveSectionUpdate);
      window.removeEventListener("hashchange", selectLinkedSection);
      window.removeEventListener("pageshow", updateProgress);
      if (scheduledFrame !== null) cancelAnimationFrame(scheduledFrame);
    };
  }, []);

  return null;
}
