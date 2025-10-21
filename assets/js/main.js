(function() {
    "use strict";

    window.onload = function() {

        //Header Sticky
        const getHeaderId = document.querySelector(".navbar-area");
        if (getHeaderId) {
            window.addEventListener('scroll', event => {
                const height = 150;
                const {
                    scrollTop
                } = event.target.scrollingElement;
                document.querySelector('#navbar').classList.toggle('sticky', scrollTop >= height);
            });
        }

        // Back to Top
        let progressPath = document.getElementById("progress-path");
        let progressWrap = document.getElementById("progress-wrap");
        let pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.webkitTransition = "none";
        progressPath.style.strokeDasharray = pathLength + " " + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.webkitTransition =
            "stroke-dashoffset 10ms linear";

        const onScollEvent = function(event) {
            let scroll = window.scrollY;
            let height = document.body.scrollHeight - window.innerHeight;
            let progress = pathLength - (scroll * pathLength) / height;
            progressPath.style.strokeDashoffset = progress;

            let offset = 50;
            if (window.scrollY > offset) {
                progressWrap.classList.add("active-progress");
            } else {
                progressWrap.classList.remove("active-progress");
            }
        };

        onScollEvent();
        window.onscroll = onScollEvent;
        progressWrap.onclick = function(event) {
            window.scroll({
                top: 0,
                behavior: "smooth"
            });
            return false;
        };

        // Preloader
        const getPreloaderId = document.getElementById('preloader');
        if (getPreloaderId) {
            getPreloaderId.style.display = 'none';
        }

    };

    //Hero Slider
    var hero_sliderOne = new Swiper(".hero-slider-one", {
        loop: false,
        speed: 1500,
        slidesPerView: 1,
        fadeEffect: {
            crossFade: true
        },
        effect: "fade",
        spaceBetween: 25,
        autoHeight: true,
        centeredSlides: true,
        navigation: {
            nextEl: ".hero-next",
            prevEl: ".hero-prev",
        },
        pagination: {
            el: ".hero-pagination",
            type: "fraction",
        },
    });
    var hero_sliderThumb = new Swiper(".hero-thumbSlider", {
        slidesPerView: 3,
        freeMode: true,
        watchSlidesProgress: true,
        breakpoints: {
            0: {
                spaceBetween: 10
            },
            1200: {
                spaceBetween: 16
            },
            1920: {
                spaceBetween: 20
            }
        },
    });
    var hero_sliderTwo = new Swiper(".hero-slider-two", {
        spaceBetween: 10,
        fadeEffect: {
            crossFade: true
        },
        effect: "fade",
        autoplay: 3500,
        speed: 1000,
        slidersPerView: 1,
        thumbs: {
            swiper: hero_sliderThumb,
        },
        pagination: {
            el: ".hero-pagination",
            type: "progressbar",
        },
    });

    //Service Slider
    var Service_sliderOne = new Swiper(".service-slider-one", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        navigation: {
            nextEl: ".service-next",
            prevEl: ".service-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 2.5
            },
            1200: {
                slidesPerView: 2.8
            },
            1400: {
                slidesPerView: 3.2
            },
            1600: {
                slidesPerView: 3.65
            }
        },
    });
    var service_sliderTwo = new Swiper(".service-slider-two", {
        loop: true,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        centeredSlides: true,
        navigation: {
            nextEl: ".service-next",
            prevEl: ".service-prev",
        },
        pagination: {
            el: ".service-pagination",
            type: "fraction",
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 1.32,
                spaceBetween: 0,
            },
            992: {
                slidesPerView: 1.5,
                spaceBetween: 25,
            },
            1200: {
                slidesPerView: 1.7,
                spaceBetween: 35,
            },
            1400: {
                slidesPerView: 1.8,
                spaceBetween: 35,
            },
            1920: {
                slidesPerView: 2.1,
                spaceBetween: 95,
            }
        },
    });
    var service_slider = new Swiper(".service-slider-three", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".service-pagination",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 2
            },
            1200: {
                slidesPerView: 3
            },
            1400: {
                slidesPerView: 4
            }
        },
    });
    var service_slider = new Swiper(".service-slider-four", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        navigation: {
            nextEl: ".service-five-next",
            prevEl: ".service-five-prev",
        },
        scrollbar: {
            el: ".swiper-scrollbar",
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 2.2
            },
            1200: {
                slidesPerView: 2.8
            },
            1300: {
                slidesPerView: 3
            },
            1400: {
                slidesPerView: 3.2
            },
            1600: {
                slidesPerView: 3.4
            },
            1920: {
                slidesPerView: 3.65
            }
        },
    });

    //Brand Slider
    var brand_slider = new Swiper(".brand-slider", {
        loop: false,
        speed: 15000,
        freemode: false,
        spaceBetween: 45,
        simulateTouch: false,
        autoplay: {
            delay: 1,
            disableOnInteraction: false
        },
        breakpoints: {
            0: {
                slidesPerView: 1.8
            },
            768: {
                slidesPerView: 2.5
            },
            992: {
                slidesPerView: 3.5
            },
            1200: {
                slidesPerView: 4.2
            },
            1400: {
                slidesPerView: 5
            }
        }
    });

    //Testimonial Slider
    var testimonial_sliderThumb = new Swiper(".testimonial-thumbslider-one", {
        spaceBetween: 30,
        slidesPerView: 3,
        loop: true,
        speed: 1500,
        loopedSlides: 3,
        centeredSlides: true,
        slideToClickedSlide: true,
        watchSlidesVisibility: true,
        breakpoints: {
            0: {
                spaceBetween: 20
            },
            768: {
                spaceBetween: 20
            },
            992: {
                spaceBetween: 30
            }
        },
    });
    var testimonial_sliderOne = new Swiper(".testimonial-slider-one", {
        loop: true,
        loopedSlides: 3,
        speed: 1500,
        fadeEffect: {
            crossFade: true
        },
        effect: "fade",
        spaceBetween: 25,
        slidesPerView: 1,
        autoHeight: true,
        navigation: {
            prevEl: ".testimonial_prev",
            nextEl: ".testimonial_next"
        },
    });
    testimonial_sliderOne.controller.control = testimonial_sliderThumb;
    testimonial_sliderThumb.controller.control = testimonial_sliderOne;

    var testimonial_sliderThumbTwo = new Swiper(".testimonial-thumbslider-two", {
        spaceBetween: 30,
        slidesPerView: 3,
        loop: true,
        speed: 1500,
        autoplay: {
            delay: 3500,
            disableOnInteraction: true
        },
        loopedSlides: 3,
        centeredSlides: true,
        slideToClickedSlide: true,
        watchSlidesVisibility: true,
        breakpoints: {
            0: {
                spaceBetween: 20
            },
            768: {
                spaceBetween: 20
            },
            992: {
                spaceBetween: 30
            }
        },
    });
    var testimonial_sliderTwo = new Swiper(".testimonial-slider-three", {
        loop: true,
        loopedSlides: 3,
        speed: 1500,
        fadeEffect: {
            crossFade: true
        },
        effect: "fade",
        spaceBetween: 25,
        slidesPerView: 1,
        autoHeight: true,
        navigation: {
            prevEl: ".testimonial-prev",
            nextEl: ".testimonial-next"
        },
    });
    testimonial_sliderTwo.controller.control = testimonial_sliderThumbTwo;
    testimonial_sliderThumbTwo.controller.control = testimonial_sliderTwo;

    var testimonial_sliderTwo = new Swiper(".testimonial-slider-two", {
        loop: true,
        speed: 1500,
        spaceBetween: 25,
        slidesPerView: 1,
        autoHeight: true,
        pagination: {
            el: ".testimonial-pagination",
            type: "fraction",
        },
        navigation: {
            prevEl: ".testimonial-prev",
            nextEl: ".testimonial-next"
        },
    });
    var testimonial_sliderfour = new Swiper(".testimonial-slider-four", {
        loop: true,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".testimonial-pagination-four",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 1
            },
            992: {
                slidesPerView: 1.7
            },
            1200: {
                slidesPerView: 2
            }
        },
    });
    var testimonial_sliderfive = new Swiper(".testimonial-slider-five", {
        loop: true,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".testimonial-pagination-five",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 1.2
            },
            992: {
                slidesPerView: 1.7
            },
            1200: {
                slidesPerView: 2
            },
            1300: {
                slidesPerView: 2.15
            },
            1400: {
                slidesPerView: 2.15
            },
            1600: {
                slidesPerView: 2.23
            },
            1920: {
                slidesPerView: 2.43
            }
        },
    });

    //Blog Slider
    var service_slider = new Swiper(".blog-slider-one", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".blog_pagination",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 2.2
            },
            1200: {
                slidesPerView: 2.8
            },
            1300: {
                slidesPerView: 3.1
            },
            1400: {
                slidesPerView: 3.3
            },
            1600: {
                slidesPerView: 3.6
            },
            1920: {
                slidesPerView: 3.64
            }
        },
    });
    var service_slider = new Swiper(".blog-slider-two", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".blog-pagination",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 1.15
            },
            992: {
                slidesPerView: 1.6
            },
            1200: {
                slidesPerView: 2
            },
            1400: {
                slidesPerView: 2.1
            },
            1600: {
                slidesPerView: 2.4
            },
            1920: {
                slidesPerView: 2.42
            }
        },
    });

    //Team Slider
    var team_sliderone = new Swiper(".team-slider-one", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        scrollbar: {
            el: ".team-scrollbar",
            hide: false,
            draggable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 2.8
            },
            1200: {
                slidesPerView: 3.2
            },
            1400: {
                slidesPerView: 3.7
            }
        },
    });
    var team_sliderTwo = new Swiper(".team-slider-two", {
        loop: false,
        speed: 1500,
        spaceBetween: 25,
        autoHeight: true,
        pagination: {
            el: ".team-pagination",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 3
            },
            1200: {
                slidesPerView: 4
            }
        },
    });

    // Counter Js
    if ("IntersectionObserver" in window) {
        let counterObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let counter = entry.target;
                    let target = parseInt(counter.innerText);
                    let step = target / 200;
                    let current = 0;
                    let timer = setInterval(function() {
                        current += step;
                        counter.innerText = Math.floor(current);
                        if (parseInt(counter.innerText) >= target) {
                            clearInterval(timer);
                        }
                    }, 10);
                    counterObserver.unobserve(counter);
                }
            });
        });
        let counters = document.querySelectorAll(".counter");
        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }

    //Gsap Mousemove Animation
    document.addEventListener("mousemove", mouseMoveFunc);
    let moveonmouse = gsap.utils.toArray(".moveContent");

    function mouseMoveFunc(e) {
        moveonmouse.forEach((circle, index) => {
            const depth = 65;
            const moveX = (e.pageX - window.innerWidth / 2) / depth;
            const moveY = (e.pageY - window.innerHeight / 2) / depth;
            index++

            gsap.to(circle, {
                x: moveX * index,
                y: moveY * index,
            });
        });
    }

    //Title Animation With SplitText 
    let splitTitleLines = gsap.utils.toArray(".title-anim");

    splitTitleLines.forEach(splitTextLine => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: splitTextLine,
                start: 'top 90%',
                end: 'bottom 60%',
                scrub: false,
                markers: false,
                toggleActions: 'play none none none'
            }
        });

        const itemSplitted = new SplitText(splitTextLine, {
            type: "words, lines"
        });
        gsap.set(splitTextLine, {
            perspective: 400
        });
        itemSplitted.split({
            type: "lines"
        })
        tl.from(itemSplitted.lines, {
            duration: 1,
            delay: 0.3,
            opacity: 0,
            rotationX: -80,
            force3D: true,
            transformOrigin: "top center -50",
            stagger: 0.1
        });
    });

    //Text Reveal Animation
    window.addEventListener("load", function() {
        gsap.registerPlugin(CustomEase);

        // Wrap every letter
        const textRevealElements = document.querySelectorAll(".reveal-text");

        textRevealElements.forEach((element) => {
            element.innerHTML = element.textContent.replace(
                /([-A-Za-z0-9!$#%^&*@()_+|~=`{}\[\]:";'<>?,.\/]+)/g,
                '<div class="word">$1</div>'
            );

            let words = element.querySelectorAll(".word");
            words.forEach((word) => {
                word.innerHTML = word.textContent.replace(
                    /[-A-Za-z0-9!$#%^&*@()_+|~=`{}\[\]:";'<>?,.\/]/g,
                    "<div class='perspective'><div class='letter'><div>$&</div></div></div>"
                );
            });

            const letters = element.querySelectorAll(".letter");

            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: element,
                    toggleActions: "restart none none reset"
                }
            });
            tl.set(element, {
                autoAlpha: 1
            });
            tl.fromTo(
                letters,
                0.6, {
                    transformOrigin: "center",
                    rotationY: 90,
                    x: 30
                }, {
                    rotationY: 0.1,
                    x: 0,
                    stagger: 0.025,
                    ease: CustomEase.create("custom", "M0,0 C0.425,0.005 0,1 1,1 ")
                }
            );
        });
    });

    // AOS js
    AOS.init({
        startEvent: 'load'
    });

})();

//Custom Cursor
var cursor = document.querySelector('.cursor');
var cursorinner = document.querySelector('.cursor-inner');
var a = document.querySelectorAll('a');

document.addEventListener('mousemove', function(e) {
    var x = e.clientX;
    var y = e.clientY;
    cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`
});

document.addEventListener('mousemove', function(e) {
    var x = e.clientX;
    var y = e.clientY;
    cursorinner.style.left = x + 'px';
    cursorinner.style.top = y + 'px';
});

document.addEventListener('mousedown', function() {
    cursor.classList.add('click');
    cursorinner.classList.add('cursorinnerhover')
});

document.addEventListener('mouseup', function() {
    cursor.classList.remove('click')
    cursorinner.classList.remove('cursorinnerhover')
});

a.forEach(item => {
    item.addEventListener('mouseover', () => {
        cursor.classList.add('hover');
    });
    item.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
})
try {

    // function to set a given theme/color-scheme
    function setTheme(themeName) {
        localStorage.setItem('seguro_theme', themeName);
        document.documentElement.className = themeName;
    }
    // function to toggle between light and dark theme
    function toggleTheme() {
        if (localStorage.getItem('seguro_theme') === 'theme-dark') {
            setTheme('theme-light');
        } else {
            setTheme('theme-dark');
        }
    }
    // Immediately invoked function to set the theme on initial load
    (function() {
        if (localStorage.getItem('seguro_theme') === 'theme-dark') {
            setTheme('theme-dark');
            document.querySelector('.slider-btn').checked = false;
        } else {
            setTheme('theme-light');
            document.querySelector('.slider-btn').checked = true;
        }
    })();

} catch (err) {}

//Pricing Card Toggle
function check() {
    var checkBox = document.getElementById("togBtn");
    var text1 = document.getElementsByClassName("text1");
    var text2 = document.getElementsByClassName("text2");

    for (var i = 0; i < text1.length; i++) {
        if (checkBox.checked == true) {
            text1[i].style.display = "block";
            text2[i].style.display = "none";
        } else if (checkBox.checked == false) {
            text1[i].style.display = "none";
            text2[i].style.display = "block";
        }
    }
}
check();