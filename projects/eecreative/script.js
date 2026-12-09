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

const formBtn = document.getElementById("form-btn");
const formDiv = document.getElementById("form-submit");
const connect = document.getElementById("connect-form");
const connectH1 = document.getElementById("connect-h1");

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

if (formBtn) {
    formBtn.addEventListener('click', () => {
    
        formDiv.style.display = 'block';
        connect.style.display = 'none';
        formBtn.style.display = 'none';
        connectH1.style.display = 'none';
    });
};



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
            storyTxt1.textContent = "Working on different books and magazines have inspired me to build my own business creating my own contents.";
            nextCount += 1;
        } else if (nextCount == 1) {
            sHeroImg.src = "images/story-2.jpe";
            storyTxt1.textContent = "I loved observing children's books, and their different styles of illustrations always intrigued me, and led me to explore my own illustration style.";
            nextCount += 1;
        } else if (nextCount == 2) {
            sHeroImg.src = "images/story-1.jpe";
            storyTxt1.textContent = "I tried many different ideas since I was a teenager. And I first came up with this character style about 5 years ago until this final character came to life last year.";
            nextCount += 1;
        } else if (nextCount == 3) {
            sHeroImg.src = "images/story-3.jpe";
            storyTxt1.textContent = "Though I designed my character based on myself, I also wanted other people to see themselves in it.";
            nextCount += 1;
        } else if (nextCount == 4) {
            sHeroImg.src = "images/story-1.jpe";
            storyTxt1.textContent = "This idea came to me when I was working at a print studio long time ago.";
            nextCount = 0;
        }
    })
};


