(function($) {

	"use strict";


	$(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll'
  });


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

  var carousel = function() {
		$('.carousel-testimony').owlCarousel({
			center: true,
			loop: true,
			items:1,
			margin: 30,
			stagePadding: 0,
			nav: false,
			navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
			responsive:{
				0:{
					items: 1
				},
				600:{
					items: 2
				},
				1000:{
					items: 3
				}
			}
		});
		$('.historias-carousel').owlCarousel({
			loop: true,
			margin: 8,
			nav: false,
			dots: true,
			items: 3,
			responsive: {
				0: { items: 2 },
				576: { items: 3 },
				768: { items: 4 }
			}
		});
		var historiasImages = ['images/frijo-mango-1.png', 'images/frijo-mango-2.png', 'images/frijo-mango-3.png', 'images/frijo-mango-4.png'];
		$('.historias-hero-prev').on('click', function () {
			var $card = $(this).closest('.historias-card');
			var $hero = $card.find('[data-hero-image]');
			var $carousel = $card.find('.historias-carousel');
			var idx = parseInt($hero.attr('data-hero-index') || '0', 10);
			idx = (idx - 1 + historiasImages.length) % historiasImages.length;
			$hero.attr('data-hero-index', idx).css('background-image', 'url(' + historiasImages[idx] + ')');
			if ($carousel.length && $carousel.data('owl.carousel')) $carousel.trigger('to.owl.carousel', idx);
		});
		$('.historias-hero-next').on('click', function () {
			var $card = $(this).closest('.historias-card');
			var $hero = $card.find('[data-hero-image]');
			var $carousel = $card.find('.historias-carousel');
			var idx = parseInt($hero.attr('data-hero-index') || '0', 10);
			idx = (idx + 1) % historiasImages.length;
			$hero.attr('data-hero-index', idx).css('background-image', 'url(' + historiasImages[idx] + ')');
			if ($carousel.length && $carousel.data('owl.carousel')) $carousel.trigger('to.owl.carousel', idx);
		});
		/* Tap/click para desplegar la card (responsive: en móvil se despliega hacia abajo) */
		$('.historias-card-preview').on('click', function () {
			$(this).closest('.historias-card').addClass('is-expanded');
		});
		$('.historias-card-close').on('click', function (e) {
			e.preventDefault();
			e.stopPropagation();
			$(this).closest('.historias-card').removeClass('is-expanded');
		});
	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		// 	 timer;
		// clearTimeout(timer);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		// $this.find('.dropdown-menu').addClass('animated-fast fadeInUp show');
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			// timer;
		// timer = setTimeout(function(){
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			// $this.find('.dropdown-menu').removeClass('animated-fast fadeInUp show');
			$this.find('.dropdown-menu').removeClass('show');
		// }, 100);
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] // Will preload 0 - before current, and 1 after the current image
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300 // don't foget to change the duration also in CSS
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });


  var counter = function() {
		
		$('#section-counter').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
						console.log(num);
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();

	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();

	$('.appointment_date').datepicker({
	  'format': 'm/d/yyyy',
	  'autoclose': true
	});

	$('.appointment_time').timepicker();

})(jQuery);

