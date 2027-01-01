"use strict";

// Each essay keeps its original language until the reader switches it.
for (const essay of document.querySelectorAll(".essay")) {
  const versions = essay.querySelectorAll("article");
  if (versions.length !== 2) continue;

  const art = essay.querySelector('[role="img"]');
  const descriptions = [art.getAttribute("aria-label"), art.dataset.alt];
  versions.forEach((article, index) => {
    article.hidden = index !== 0;
    const button = article.querySelector(".preview button");
    button.hidden = false;
    button.addEventListener("click", () => {
      const next = versions[1 - index];
      article.hidden = true;
      next.hidden = false;
      art.lang = next.lang;
      art.setAttribute("aria-label", descriptions[1 - index]);
      next.querySelector("button").focus({preventScroll: true});
    });
  });
}
