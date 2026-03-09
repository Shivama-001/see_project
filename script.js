




    /////animation for container a1 start






///////sidebar open close javascript

  let menuopenbtn = document.querySelector('.navbar .bx-menu')
  let closebtn = document.querySelector("nav .navbar .nav-links .links .sidebar-logo .x")


let NavLinks = document.querySelector('nav .navbar .nav-links .links')

 menuopenbtn.addEventListener('click', ()=>{
    NavLinks.style.left= "0"
    // alert("click")
 })

 closebtn.addEventListener('click', ()=>{
    NavLinks.style.left= "-100%"
    // alert("click")
 })




        var tlaside1 = gsap.timeline();

        tlaside1.from('.navbar',{
                y:-100,
                duration:1.5,
                delay:2,
                opacity:0
            })


        tlaside1.from(".clg-bg-img",{

            duration:2,
            opacity:0,
            delay:.1


        })


        tlaside1.from('aside h2',{
            y:100,
            duration:2,
            delay:.1,

            scale:10,
            opacity:0


        })







  function breakText(){
    var h1 = document.querySelector("aside h1");
      var h1Text =  h1.textContent;


     var splittedText  = h1Text.split("");
     console.log(splittedText);

     console.log(splittedText.length);

  var clutter = " "
 var halfvalue = Math.floor(splittedText.length/2);


  console.log(halfvalue)
    splittedText.forEach(function(elem,idx){

       if(idx<halfvalue)
       {
        clutter += `<span class="a">${elem}</span>`
       }
       else
       {
        clutter += `<span class="b">${elem}</span>`
       }


    })

         h1.innerHTML = clutter

  }

            breakText();
            gsap.from("h1 .a",{
                y:50,
                duration:0.6,
                delay:0.1,
                stagger:0.15,
                opacity:0


            })
            gsap.from("h1 .b",{
                y:80,
                duration:0.6,
                delay:0.1,
                stagger:-0.15,
                opacity:0


            })



        tlaside1.from('aside h3',{
            y:100,
            duration:2,
            opacity:0


        })


        tlaside1.from(".see-move-text",{

                duration:1.5,
                opacity:0,
                delay:.2


            })

























const lenis = new Lenis({

});


function raf(t) {
  lenis.raf(t);
  requestAnimationFrame(raf);
}


requestAnimationFrame(raf);






//    const hamburger = document.querySelector('.hamburger');
//         const nav = document.querySelector('nav');

//         hamburger.addEventListener('click', () => {
//             hamburger.classList.toggle('active');
//             nav.classList.toggle('active');
//         });


const head = document.querySelector(".box-text");
        const range = 70;
        const caclValue = (a, b) => (a / b * range - range / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yValue = caclValue(y, innerHeight);
            const xValue = caclValue(x, innerWidth);

            head.style.transform = ` rotateX(${yValue}deg) rotateY(${xValue}deg) `
        })


        const head1 = document.querySelector(".box1-text");
        const rangee = 70;
        const caclValuee = (a, b) => (a / b * rangee - rangee / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yValue = caclValue(y, innerHeight);
            const xValue = caclValue(x, innerWidth);

            head1.style.transform = ` rotateX(${yValue}deg) rotateY(${xValue}deg) `
        })
        const head2 = document.querySelector(".box2-text");
        const rangeee = 70;
        const caclValueee = (a, b) => (a / b * rangeee - rangeee / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yValue = caclValue(y, innerHeight);
            const xValue = caclValue(x, innerWidth);

            head2.style.transform = ` rotateX(${yValue}deg) rotateY(${xValue}deg) `
        })













































       /////animation for container a1 end







        function marqueAnimation() {
            window.addEventListener("wheel", function (dets) {
                if (dets.deltaY > 0) {
                    gsap.to('.marque', {
                        transform: 'translateX(-300%)',
                        duration: 10,
                        ease: "none",
                        repeat: -1
                    })
                    gsap.to('.marque img', {
                        rotate: 180
                    })
                } else {
                    gsap.to('.marque ', {
                        transform: 'translateX(0%)',
                        duration: 10,
                        ease: "none",
                        repeat: -1
                    })
                    gsap.to('.marque img', {
                        rotate: 0
                    })
                }
            });
        }
        marqueAnimation();

        function marqueAnimationa() {
            window.addEventListener("wheel", function (dets) {
                if (dets.deltaY > 0) {
                    gsap.to('.marquea ', {
                        transform: 'translateX(0%)',
                        duration: 10,
                        ease: "none",
                        repeat: -1
                    })
                    gsap.to('.marquea img', {
                        rotate: 0
                    })
                } else {
                    gsap.to('.marquea', {
                        transform: 'translateX(-300%)',
                        duration: 10,
                        ease: "none",
                        repeat: -1
                    })
                    gsap.to('.marquea img', {
                        rotate: 180
                    })
                }
            });
        }
        marqueAnimationa();




        const words = "Electronics Enginerring";
const ANIMATION_DURATION = 4000;

const characters = words.split("").forEach((char, i) => {
    function createElement(offset) {
        const div = document.createElement("div");
        div.innerText = char;
        div.classList.add("character");
        div.style.animationDelay = `-${i * (ANIMATION_DURATION / 16) - offset}ms`;
        return div;
    }
    document.getElementById("spiral1").append(createElement(0));
    document
        .getElementById("spiral2")
        .append(createElement(-1 * (ANIMATION_DURATION / 2)));
});

gsap.to('.ctn3a h1', {
    opacity: 1,
    scale: 7,
    delay: 0,
    duration: 3,
    scrollTrigger: {
        trigger: ".ctn3a h1",
        scroller: "body",

        start: "top 85%",
        end: "top 35%",
        scrub: 3
    }
})















document.querySelectorAll(".cards-content-text").forEach(card => {

gsap.to(card, {
    scale: 0.7,
    opacity: 0,
    scrollTrigger: {
        trigger: card,
        start: 'top 15%',
        end: "bottom 15%",
        // markers: true,
        scrub: 2
    }
})

})




let cards = document.querySelectorAll('.text-ctn-card1');

        cards.forEach(card => {
            card.onmousemove = function (e) {
                let x = e.pageX - card.offsetLeft;
                let y = e.pageY - card.offsetTop;

                card.style.setProperty('--x', x + 'px');
                card.style.setProperty('--y', y + 'px');


            }
        })
        let cards1 = document.querySelectorAll('.text-ctn-card2');

        cards1.forEach(card => {
            card.onmousemove = function (e) {
                let x = e.pageX - card.offsetLeft;
                let y = e.pageY - card.offsetTop;

                card.style.setProperty('--x', x + 'px');
                card.style.setProperty('--y', y + 'px');


            }
        })
        let cards2 = document.querySelectorAll('.text-ctn-card4');

        cards2.forEach(card => {
            card.onmousemove = function (e) {
                let x = e.pageX - card.offsetLeft;
                let y = e.pageY - card.offsetTop;

                card.style.setProperty('--x', x + 'px');
                card.style.setProperty('--y', y + 'px');


            }
        })
        let cards3 = document.querySelectorAll('.text-ctn-card5');

        cards3.forEach(card => {
            card.onmousemove = function (e) {
                let x = e.pageX - card.offsetLeft;
                let y = e.pageY - card.offsetTop;

                card.style.setProperty('--x', x + 'px');
                card.style.setProperty('--y', y + 'px');


            }
        })




        const cardmotion = document.querySelector(".text-ctn-card1");
        const rangemotion = 20;
        const caclValuemotion = (aa, bb) => (aa / bb * rangemotion - rangemotion / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yMValue = caclValue(y, innerHeight) / 2.5;
            const xMValue = caclValue(x, innerWidth) / 2.5;

            cardmotion.style.transform = `rotateX(${yMValue}deg) rotateY(${xMValue}deg) `
        })


        const cardmotion1 = document.querySelector(".text-ctn-card2");
        const rangemotion1 = 20;
        const caclValuemotion1 = (aa, bb) => (aa / bb * rangemotion1 - rangemotion1 / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yMValue = caclValue(y, innerHeight) / 2.5;
            const xMValue = caclValue(x, innerWidth) / 2.5;

            cardmotion1.style.transform = `rotateX(${yMValue}deg) rotateY(${xMValue}deg) `
        })




        const cardmotion2 = document.querySelector(".text-ctn-card4");
        const rangemotion2 = 20;
        const caclValuemotion2 = (a, b) => (a / b * rangemotion2 - rangemotion2 / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yMValue = caclValue(y, innerHeight) / 2.5;
            const xMValue = caclValue(x, innerWidth) / 2.5;

            cardmotion2.style.transform = `rotateX(${yMValue}deg) rotateY(${xMValue}deg) `
        })
        const cardmotion3 = document.querySelector(".text-ctn-card5");
        const rangemotion3 = 20;
        const caclValuemotion3 = (a, b) => (a / b * rangemotion3 - rangemotion3 / 1.5).toFixed(1);


        // let timeout;
        document.addEventListener('mousemove', ({ x, y }) => {
            const yMValue = caclValue(y, innerHeight) / 2.5;
            const xMValue = caclValue(x, innerWidth) / 2.5;

            cardmotion3.style.transform = `rotateX(${yMValue}deg) rotateY(${xMValue}deg) `
        })
