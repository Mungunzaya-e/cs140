const brgr = document.getElementById("brgr");
const navLi = document.getElementById("nav-btn");
const homeBtn = document.getElementById("next");
const heroImg = document.getElementById("home-hero");
const homeTxt1 = document.getElementById("home-text");
const homeTxt2 = document.getElementById("home-text2");
const navItems = document.querySelectorAll(".nav-items");
const storyBtn = document.getElementById("s-next");
const sHeroImg = document.getElementById("story-hero");
const storyTxt1 = document.getElementById("story-text");
const storyTxt2 = document.getElementById("story-text2");
let brgrCount = 0;

brgr.addEventListener('click', () => {
    const isOpen = navLi.classList.toggle('active');
    brgr.src = isOpen ? "images/close.jpe" : "images/brgr.jpe";

    navItems.forEach((item) => {
        item.style.backgroundImage = isOpen ? "none" : "";
        item.style.textAlign = isOpen ? "left" : "";
        item.style.paddingLeft = isOpen ? "80px" : "";
        item.addEventListener('mouseenter', () => {
            item.style.paddingLeft = "90px";
        })
        item.addEventListener('mouseleave', () => {
            item.style.paddingLeft = "80px";
        })
    });
    
});

if (homeBtn && heroImg && homeTxt1 && homeTxt2) {
    homeBtn.addEventListener('click', () => {

        const clicked = homeBtn.classList.toggle('active');
        if (clicked == true) {
            heroImg.src = "images/home-2.jpe";
            homeTxt1.style.display = "none";
            homeTxt2.style.display = "block";
            clicked = false;
        } else {
            heroImg.src = "images/home-1.jpe";
            homeTxt2.style.display = "none";
            homeTxt1.style.display = "block";
        }
        
    })
};


if (storyBtn && sHeroImg && storyTxt1) {

    let nextCount = 0;

    storyBtn.addEventListener('click', () => {


        // let clicked = storyBtn.classList.toggle('active');
        if (nextCount == 0) {
            sHeroImg.src = "images/story-2.jpe";
            storyTxt1.textContent = "Working on different materials such as books, magazines, and all kinds of paper materials from different customers have inspired me to build my own business creating my own contents.";
            nextCount += 1;
        } else if (nextCount == 1) {
            sHeroImg.src = "images/story-2.jpe";
            storyTxt1.textContent = "...";
            nextCount += 1;
        } else if (nextCount == 2) {
            sHeroImg.src = "images/story-1.jpe";
            storyTxt1.textContent = "..1";
            nextCount += 1;
        } else if (nextCount == 3) {
            sHeroImg.src = "images/story-3.jpe";
            storyTxt1.textContent = "..2";
            nextCount += 1;
        } else if (nextCount == 4) {
            sHeroImg.src = "images/story-1.jpe";
            storyTxt1.textContent = "This idea came to me when I was working at a print studio long time ago.";
            nextCount = 0;
        }
    })
};

