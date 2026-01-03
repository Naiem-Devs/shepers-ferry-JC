(function($) {
  "use strict";
  
 // menu 
 $('.siteBar-btn').click( function (event){ 
    event.preventDefault()
    $(this).toggleClass('active');   
    $('.mobile-menu').toggleClass('siteBar');   
  }); 


  // owlCarousel
  $(".memory__slider").owlCarousel({
    loop: true,
    
    margin: 0,
    items: 6,
    navText: [
      '<i class="fa fa-angle-left"></i>',
      '<i class="fa fa-angle-right"></i>'
    ],
    nav: false,
    dots: false,
    center: true,
    responsive: {
      0: {
        items: 1,
        stagePadding: 70
      },
      767: {
        items: 1,
        stagePadding: 140
      },
      992: {
        items: 3
      }
    }
  });


  // owlCarousel
  $(".place__slider").owlCarousel({
    loop: true,
    margin: 10,
    items: 3,
    nav: false,
    dots: true,
    responsive: {
      0: {
        items: 1
      },
      767: {
        items: 3
      },
      992: {
        items: 3
      }
    }
  });


  // page Animation
  AOS.init({
    mirror: true,
    duration: 1500,
    initClassName: 'aos-init',
    once: true,
  });

  // data-aos="fade-up" 
  // data-aos-delay="300" 

 
})(jQuery);
