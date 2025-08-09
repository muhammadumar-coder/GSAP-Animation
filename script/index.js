window.addEventListener('scroll',function(){
    gsap.from('.about-content', {
	x:280,
    duration:2,
    })


   gsap.from('.about-image', {
	x:-280,
    duration:2,
  
    })
});