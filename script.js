const tlLoad = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 }});

tlLoad.to(".headline", {
    opacity: 1,
    y: 0,
    startAt: { y: 50 },
})
.to(".metric-item", {
    opacity: 1,
    y: 0,
    stagger: 0.2,
    startAt: { y: 30 },
}) 
.to(".car-container", {
    y: "0%",
    duration: 2,
    ease: "expo.out"
});

const tlScroll = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",      
        end: "bottom top",    
        scrub: 1.5,           
        pin: true,            
    }
});

tlScroll.to(".main-car", {
    scale: 1.5,
    y: -100,
    rotate: -5,
    duration: 2
})
.to(".hero-bg", {
    scale: 1.2,
    filter: "brightness(0.2)",
    duration: 2
}, 0)
.to(".content", {
    opacity: 0,
    y: -100,
    duration: 1
}, 0);