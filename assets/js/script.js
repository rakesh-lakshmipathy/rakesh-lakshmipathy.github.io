'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

function copyEmail() {
    const email = "lakshmipathy.rakesh@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        showToast("Email copied to clipboard!");
    }).catch(err => {
        console.error("Failed to copy email: ", err);
    });
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.visibility = "visible";
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.visibility = "hidden";
    }, 2000); // toast disappears after 2 seconds
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// Match navigation labels to page names so menu order can differ from DOM order.
const activatePage = function (targetPage) {
  const activePage = [...pages].find((page) => page.dataset.page === targetPage);
  if (!activePage) return false;

  pages.forEach((page) => page.classList.toggle("active", page === activePage));
  navigationLinks.forEach((link) => {
    link.classList.toggle("active", link.textContent.trim().toLowerCase() === targetPage);
  });

  return true;
};

const pageFromHash = () => window.location.hash.slice(1).toLowerCase();

navigationLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const targetPage = this.textContent.trim().toLowerCase();
    if (!activatePage(targetPage)) return;

    if (window.location.hash !== `#${targetPage}`) {
      window.history.pushState(null, "", `#${targetPage}`);
    }
    window.scrollTo(0, 0);
  });
});

const restorePageFromUrl = () => activatePage(pageFromHash() || "about");
window.addEventListener("popstate", restorePageFromUrl);
window.addEventListener("hashchange", restorePageFromUrl);
restorePageFromUrl();

// Articles category filters
const articleFilterButtons = document.querySelectorAll("[data-article-filter]");
const articleList = document.querySelector(".article-posts-list");
const articleFilterItems = [...document.querySelectorAll(".article-post-item[data-article-category]")];
const articleFilterStatus = document.querySelector(".article-filter-status");
const articleKeywordSearch = document.querySelector("#article-keyword-search");
let selectedArticleCategory = "all";

articleFilterItems.sort((first, second) => {
  const firstDate = Date.parse(first.querySelector("time")?.getAttribute("datetime") || "") || 0;
  const secondDate = Date.parse(second.querySelector("time")?.getAttribute("datetime") || "") || 0;
  return secondDate - firstDate;
});
articleFilterItems.forEach((item) => articleList.append(item));

const applyArticleFilters = function () {
  const keyword = articleKeywordSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  articleFilterItems.forEach((item) => {
    const categoryMatches = selectedArticleCategory === "all" || item.dataset.articleCategory === selectedArticleCategory;
    const searchableText = `${item.querySelector(".blog-item-title").textContent} ${item.querySelector(".blog-category").textContent}`.toLowerCase();
    const keywordMatches = keyword === "" || searchableText.includes(keyword);
    const matches = categoryMatches && keywordMatches;

    item.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  const activeButton = [...articleFilterButtons].find((button) => button.dataset.articleFilter === selectedArticleCategory);
  const categoryLabel = activeButton?.textContent.trim() || "All";

  if (keyword) {
    const scope = selectedArticleCategory === "all" ? "" : ` in ${categoryLabel}`;
    articleFilterStatus.textContent = `Showing ${visibleCount} result${visibleCount === 1 ? "" : "s"} for "${articleKeywordSearch.value.trim()}"${scope}`;
  } else if (selectedArticleCategory === "all") {
    articleFilterStatus.textContent = `Showing all ${visibleCount} articles`;
  } else {
    articleFilterStatus.textContent = `Showing ${visibleCount} ${categoryLabel} article${visibleCount === 1 ? "" : "s"}`;
  }
};

articleFilterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    selectedArticleCategory = this.dataset.articleFilter;

    articleFilterButtons.forEach((filterButton) => {
      const isSelected = filterButton === this;
      filterButton.classList.toggle("active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });

    applyArticleFilters();
  });
});

articleKeywordSearch.addEventListener("input", applyArticleFilters);

function openImageModal(imageSrc) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    modal.style.display = "block";
    modalImg.src = imageSrc;
}

function closeImageModal() {
    document.getElementById("imageModal").style.display = "none";
}

document.addEventListener("DOMContentLoaded", function () {
    const experienceItems = document.querySelectorAll("section.timeline .timeline-item span[data-from]");

    experienceItems.forEach((item) => {
        const from = item.getAttribute("data-from");
        const to = item.getAttribute("data-to");

        const [fromYear, fromMonth] = from.split("-").map(Number);
        const fromDate = new Date(fromYear, fromMonth - 1);

        let toDate;
        if (to.toLowerCase() === "present") {
            toDate = new Date();
        } else {
            const [toYear, toMonth] = to.split("-").map(Number);
            toDate = new Date(toYear, toMonth - 1);
        }

        let years = toDate.getFullYear() - fromDate.getFullYear();
        let months = toDate.getMonth() - fromDate.getMonth();

        if (months < 0) {
            years -= 1;
            months += 12;
        }

        const durationText = ` (${years} year${years !== 1 ? 's' : ''}${months > 0 ? `, ${months} month${months !== 1 ? 's' : ''}` : ''})`;
        const durationSpan = item.querySelector(".duration");
        if (durationSpan) {
            durationSpan.textContent = durationText;
        }
    });
});
