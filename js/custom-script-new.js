/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

//For Responsive Table Start
jQuery('.table-div table').basictable({
    breakpoint: 767,
    forceResponsive: true
});
jQuery('.table-div table').each(function (index, element) {
    if ((jQuery(this).find('th').length > 0) || jQuery(this).find('thead').length > 0) {
        jQuery(this).basictable({
            breakpoint: 767,
            forceResponsive: true
        });

    }
});
//For Responsive Table End
var baseurl = window.location.origin + '/';
$(function () {

    $(".proceed").click(function () {
        $('.home-page-popup').fadeOut();
    });


    $(".moon").slice(0, 16).show();
    $("#loadMore").on('click', function (e) {
        e.preventDefault();
        $(".moon:hidden").slice(0, 50).slideDown();
        $(this).fadeOut();
//        if ($(".moon:hidden").length == 0) {
//            $("#load").fadeOut('slow');
//        };
//        $('html,body').animate({
//            scrollTop: $(this).offset().top
//        }, 1500);
    });



    $('.left-container p').removeAttr('style');
    $('div table tbody thead td th tr').removeAttr('style');
    $('.datepicker').datepicker({format: 'mm/dd/yyyy', });


    // When interacting with a li that has a sub menu
    $('li:has(ul)').on('mouseover keyup click mouseleave', function (e) {

        // console.log("test")

        // If either -
        // tabbing into the li that has a sub menu
        // hovering over the li that has a sub menu
        if (e.keyCode === 9 | e.type === 'mouseover') {

            // Show sub menu
            $(this).children('ul').removeClass('js-hideElement');
            $(this).children('ul').addClass('js-showElement');
        }

        // If mouse leaves li that has sub menu
        if (e.type === 'mouseleave') {

            // hide sub menu
            $(this).children('ul').removeClass('js-showElement');
            $(this).children('ul').addClass('js-hideElement');
        }


        // If clicking on li that has a sub menu
        if (e.type === 'click') {

            // If sub menu is already open
            if ($(this).children('a').hasClass('js-openSubMenu')) {

                // remove Open class
                $(this).children('a').removeClass('js-openSubMenu');

                // Hide sub menu
                $(this).children('ul').removeClass('js-showElement');
                $(this).children('ul').addClass('js-hideElement');


                // If sub menu is closed
            } else {

                // add Open class
                $(this).children('a').addClass('js-openSubMenu');

                // Show sub menu
                $(this).children('ul').removeClass('js-hideElement');
                $(this).children('ul').addClass('js-showElement');

            }

        } // end click event

    });


    // Tabbing through Levels of sub menu
    // ------------------------

    // If key is pressed while on the last link in a sub menu
    $('li > ul > li:last-child > a').on('keydown', function (e) {


        // If tabbing out of the last link in a sub menu AND not tabbing into another sub menu
        if ((e.keyCode == 9) && $(this).parent('li').children('ul').length == 0) {

            // Close this sub menu
            $(this).parent('li').parent('ul').removeClass('js-showElement');
            $(this).parent('li').parent('ul').addClass('js-hideElement');


            // If tabbing out of a third level sub menu and there are no other links in the parent (level 2) sub menu
            if ($(this).parent('li').parent('ul').parent('li').parent('ul').parent('li').children('ul').length > 0
                    && $(this).parent('li').parent('ul').parent('li').is(':last-child')) {

                // Close the parent sub menu (level 2) as well
                $(this).parent('li').parent('ul').parent('li').parent('ul').removeClass('js-showElement');
                $(this).parent('li').parent('ul').parent('li').parent('ul').addClass('js-hideElement');
            }

        }

    });

    //menu and sidebar active start
    var url = window.location.href;
    $('.main-ul li a[href="' + url + '"]').closest('li').addClass('menu-active');
    $('.main-ul li a[href="' + url + '"]').closest('ul').closest('li').addClass('menu-active');
    $('.right-side-menu li a[href="' + url + '"]').closest('li').addClass('menu-active');
    //menu and sidebar active end

    /* Check for external links */
    
    var linkurl;
    /*console.log(baseurl);*/
    $('a').each(function () {
        if (location.hostname === this.hostname || !this.hostname.length) {
            //$(this).addClass('local');
        } else {
            $(this).addClass('external');
        }
    });






    $("a.external").on("click", function (e) {
        e.preventDefault();
        $("#external").modal("show");
        var external_link = $(this).attr("href");
        $("#external").find("a").attr("href", external_link);
    });

    $("#external a").on("click", function () {
        $("#external").modal("hide");
    });


    $(".arrows").click(function () {
        $(".absolute-case-status").toggleClass("availed-new-slideout");
    });

    $("#arrows").click(function () {
        $(".banner-sidebar-new").toggleClass("banner-sidebar-new-slideout");
    });


//    var el = $('#blink');
//    setInterval(function () {
//        el.toggleClass('blinking');
//    }, 500);


//    setInterval(function () {
//        if (window.blink) {
//            $('.blinkk').css('color', '#000');
//            window.blink = false;
//        } else {
//            $('.blinkk').css('color', '#F00');
//            window.blink = true;
//        }
//    }, 500);

//Announcement Start
    var $mwo = $('.marquee');
    $('.marquee').marquee({
        allowCss3Support: true,
        css3easing: 'linear',
        easing: 'linear',
        delayBeforeStart: 1000,
        direction: 'left',
        duplicated: false,
        duration: 14000,
        gap: 20,
        pauseOnCycle: false,
        pauseOnHover: true,
        startVisible: false
    });
//pause and resume links
    $('.play-pause-option').on('click', function (e) {
        e.preventDefault();

        if ($(this).hasClass('pause')) {
            $mwo.trigger('pause');
        } else {
            $mwo.trigger('resume');
        }


    });


    $(".play-pause-option").on("click", function () {

        if ($(this).hasClass('pause')) {
            $(this).addClass('resume');
            $(this).removeClass('pause');
        } else {
            $(this).addClass('pause');
            $(this).removeClass('resume');
        }


    });


//Announcement End



//$('#inlineDatepicker').datepick({onSelect: showDate});

    $('#lightgallery').lightGallery();


    $(".hidden-bar-opener").on("click", function () {
        $('body').addClass('open-menu-bar');
    });
    $(".hidden-bar-closer").on("click", function () {
        $('body').removeClass('open-menu-bar');
    });
///Scroll to Top
    $(window).scroll(function () {
        if ($(this).scrollTop() > 450) {
            $('#gotoTop').fadeIn();
        } else {
            $('#gotoTop').fadeOut();
        }
    });
    $('#gotoTop').click(function () {
        $('body,html').animate({scrollTop: 0}, 400);
        return false;
    });
    $("div.holder").jPages({
        containerID: "search-container",
        perPage: 10
    });

    $("div.holder").jPages({
        containerID: "gallery-container",
        perPage: 10
    });
//    $(".skiper").click(function () {
//        $('html,body').animate({
//            scrollTop: 110
//        },
//                'slow');
//        var mk = $(location).attr('href');
//        $('.skiper').attr('href', mk + "#skip-to-main");
//    });

    //$('#skip-to-main').attr('tabindex','-1');

    $(".skiper").click(function () {
        $('html,body').animate({
            scrollTop: $("#skip-to-main").offset().top},
                'slow');
    });
    wow = new WOW(
            {
                boxClass: 'wow', // default
                animateClass: 'animated', // default
                offset: 0, // default
                mobile: true, // default
                live: true        // default
            }
    )
    wow.init();


    //infographic slider start
    var owl50 = $(".cases-slider");
    owl50.owlCarousel({
        loop: true,
        margin: 30,
        autoWidth: false,
        items: 3,
        autoplay: false,
        dots: false,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        responsiveClass: true,
        //animateOut: 'slideOutDown',
        animateIn: 'flipInX',
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: true,
                loop: true
            },
            600: {
                items: 1,
                nav: true,
                loop: true
            },
            1000: {
                items: 1,
                nav: true,
                loop: true
            }
        }
    });
//    $('.play-btn').on('click', function () {
//        owl50.trigger('play.owl.autoplay');
//    });
//    $('.stop-btn').on('click', function () {
//        owl50.trigger('stop.owl.autoplay');
//    });

    $(".play-pause-option3").on("click", function () {

        if ($(this).hasClass('play-btn')) {
            $(this).addClass('stop-btn');
            $(this).removeClass('play-btn');


            owl50.trigger('play.owl.autoplay');

        } else {
            $(this).addClass('play-btn');
            $(this).removeClass('stop-btn');
            owl50.trigger('stop.owl.autoplay');
        }
    });





    /* Banner Carousel */
    var bannerslider = $(".banner-slider");
    bannerslider.owlCarousel({
        loop: true,
        autoplay: true,
        dots: false,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsiveClass: true,
        animateOut: 'fadeOut',
        autoHeight: 'true',
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: true,
                loop: true
            },
            600: {
                items: 1,
                nav: true,
                loop: true
            },
            1000: {
                items: 1,
                nav: true,
                loop: true
            }
        }
    });

//    $('.kb_control_right').click(function () {
//        bannerslider.trigger('next.owl.carousel');
//    });
//    $('.kb_control_left').click(function () {
//        bannerslider.trigger('prev.owl.carousel');
//    });

$(".banner-control-new").on("click", function () {

    if ($(this).hasClass('pauseButton')) {
        $(this).addClass('playButton');
        $(this).removeClass('pauseButton');
        bannerslider.trigger('stop.owl.autoplay');
    } else {
        $(this).addClass('pauseButton');
        $(this).removeClass('playButton');
        bannerslider.trigger('play.owl.autoplay');
    }
});


// $(".banner-control-new").on("click", function () {

//     if ($(this).hasClass('playButton')) {
//         $(this).addClass('pauseButton');
//         $(this).removeClass('playButton');
//         bannerslider.trigger('play.owl.autoplay');
//     } else {
//         $(this).addClass('playButton');
//         $(this).removeClass('pauseButton');
//         bannerslider.trigger('stop.owl.autoplay');
//     }
// });


    /* Banner Carousel Ends */















    $(".banner-control").on("click", function () {

        if ($(this).hasClass('pauseButton')) {
            $(this).addClass('playButton');
            $(this).removeClass('pauseButton');
            $('#kb').carousel('pause');

        } else {
            $(this).addClass('pauseButton');
            $(this).removeClass('playButton');
            $('#kb').carousel('cycle');
        }





        $('.playButton').click(function () {
            $('#kb').carousel('cycle');
        });
        $('.pauseButton').click(function () {
            $('#kb').carousel('pause');
        });

    });









    //infographic slider start
    var owl100 = $(".cases-slider2");
    owl100.owlCarousel({
        loop: true,
        margin: 30,
        autoWidth: false,
        items: 3,
        autoplay: false,
        dots: false,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        responsiveClass: true,
        //animateOut: 'slideOutDown',
        //animateIn: 'flipInX',
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: true,
                loop: true
            },
            600: {
                items: 1,
                nav: true,
                loop: true
            },
            1000: {
                items: 1,
                nav: true,
                loop: true
            }
        }
    });
//    $('.play').on('click', function () {
//        owl.trigger('play.owl.autoplay', [1000]);
//    });
//    $('.stop').on('click', function () {
//        owl.trigger('stop.owl.autoplay');
//    });


    $(".play-pause-option2").on("click", function () {

        if ($(this).hasClass('play-btn')) {
            $(this).addClass('stop-btn');
            $(this).removeClass('play-btn');


            owl100.trigger('play.owl.autoplay');

        } else {
            $(this).addClass('play-btn');
            $(this).removeClass('stop-btn');
            owl100.trigger('stop.owl.autoplay');
        }
    });
//infographic slider end
//
//infographic slider start
    var owl1 = $(".infographic-slider");
    owl1.owlCarousel({
        loop: true,
        margin: 30,
        autoWidth: false,
        items: 1,
        autoplay: true,
        dots: false,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        responsiveClass: true,
        //animateOut: 'fadeOut',
        touchDrag: false,
        mouseDrag: false,
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: false,
                loop: true
            },
            600: {
                items: 1,
                nav: false,
                loop: true
            },
            1000: {
                items: 1,
                nav: false,
                loop: true
            }
        }
    });
    $('.c-nav1 .next1').click(function () {
        owl1.trigger('next.owl.carousel');
    });
    $('.c-nav1 .prev1').click(function () {
        owl1.trigger('prev.owl.carousel');
    });
//infographic slider end
//infographic slider start
    var owl3 = $(".gallery-slider");
    owl3.owlCarousel({
        loop: true,
        margin: 30,
        autoWidth: false,
        items: 3,
        autoplay: true,
        dots: false,
        autoplayTimeout: 6000,
        autoplayHoverPause: false,
        responsiveClass: true,
        //animateOut: 'fadeOut',
        touchDrag: false,
        mouseDrag: false,
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: false,
                loop: true
            },
            600: {
                items: 2,
                nav: false,
                loop: true
            },
            1000: {
                items: 3,
                nav: false,
                loop: true
            }
        }
    });
    $('.c-nav2 .next2').click(function () {
        owl3.trigger('next.owl.carousel');
    });
    $('.c-nav2 .prev2').click(function () {
        owl3.trigger('prev.owl.carousel');
    });
//infographic slider end


    $("._2p3a").removeAttr("style");
//Banner slider start
    var owl2 = $(".banner-slider");
    owl2.owlCarousel({
        loop: true,
        margin: 0,
        autoWidth: false,
        items: 1,
        autoplay: true,
        dots: false,
        autoplayTimeout: 6000,
        autoplayHoverPause: false,
        responsiveClass: true,
        animateOut: 'fadeOut',
        touchDrag: true,
        mouseDrag: true,
        navigation: true,
        responsive: {
            0: {
                items: 1,
                nav: false,
                loop: true
            },
            600: {
                items: 1,
                nav: false,
                loop: true
            },
            1000: {
                items: 1,
                nav: false,
                loop: true
            }
        }
    });
    $('.banner-navigation .nabber-prev').click(function () {
        owl2.trigger('next.owl.carousel');
    });
    $('.banner-navigation .nabber-next').click(function () {
        owl2.trigger('prev.owl.carousel');
    });
//Banner slider end
    $(".tooltip-button").on("click", function () {
        $(".setting-responsive").slideToggle(400);
    });
    //news ticker start

    var nt_example1 = $('#news-events-vertical-ticker').newsTicker({
        row_height: 85,
        max_rows: 4,
        duration: 6000,
        prevButton: $('#ticker-previous'),
        nextButton: $('#ticker-next')
    });
    var nt_example1 = $('#announcements-vertical-news').newsTicker({
        row_height: 90,
        max_rows: 3,
        duration: 2500,
        prevButton: $('#ticker-previous-a'),
        nextButton: $('#ticker-next-a'),
        stopButton: $('#ticker-pause'),
        startButton: $('#ticker-play ')
    });

    var nt_example2 = $('#announcements-vertical-news-new').newsTicker({
        row_height: 94,
        max_rows: 3,
        duration: 2500,
        prevButton: $('#ticker-previous-a'),
        nextButton: $('#ticker-next-a'),
        stopButton: $('#ticker-pause'),
        startButton: $('#ticker-play')
    });

    $(".control-icon-pause").on("click", function () {
        $(this).closest('.c-navigation').addClass('zindex-high');
    });
    $(".control-icon-play").on("click", function () {
        $(this).closest('.c-navigation').removeClass('zindex-high');
    });
    //news ticker end

    //gallery Start
    $('.popup-gallery').magnificPopup({
        delegate: 'a',
        type: 'image',
        tLoading: 'Loading image #%curr%...',
        mainClass: 'mfp-img-mobile',
        gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
            tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
            titleSrc: function (item) {
                return item.el.attr('title');
            }
        }
    });
//gallery End


    $(".set > a").on("click", function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this)
                    .siblings(".content")
                    .slideUp(200);
            $(".set > a i")
                    .removeClass("fa-minus")
                    .addClass("fa-plus");
        } else {
            $(".set > a i")
                    .removeClass("fa-minus")
                    .addClass("fa-plus");
            $(this)
                    .find("i")
                    .removeClass("fa-plus")
                    .addClass("fa-minus");
            $(".set > a").removeClass("active");
            $(this).addClass("active");
            $(".content").slideUp(200);
            $(this)
                    .siblings(".content")
                    .slideDown(200);
        }
    });





//Inner Bar Active Start
//    var url = window.location.href;
//    $('.inner-sidebar ul li a[href="' + url + '"]').closest('li').addClass('active');
//Inner Bar Active End

//Scroll to Top
//    $(window).scroll(function () {
//        if ($(this).scrollTop() > 450) {
//            $('#gotoTop').fadeIn();
//        } else {
//            $('#gotoTop').fadeOut();
//        }
//    });
//    $('#gotoTop').click(function () {
//        $('body,html').animate({scrollTop: 0}, 400);
//        return false;
//    });
//Scroll to Top





//Sticky Start
//    jQuery(window).on('scroll', function () {
//        (function ($) {
//            stickyHeader();
//        })(jQuery);
//    });
//Sticky End









//START SMOTH SCROOL JS 
//    $('a[href*="#"]:not([href="#"])').click(function () {
//        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
//            var target = $(this.hash);
//            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
//            if (target.length) {
//                $('html, body').animate({
//                    scrollTop: (target.offset().top) - 80
//                }, 1000);
//                return false;
//            }
//        }
//    });
// 03. END SMOTH SCROOL JS 




//Increase and Decrease font size start
    var $affectedElements = $("section th,section td,section p,section h1,section li,section a"); // Can be extended, ex. $("div, p, span.someClass")
// Storing the original size in a data attribute so size can be reset
    $affectedElements.each(function () {
        var $this = $(this);
        $this.data("orig-size", $this.css("font-size"));
    });
    $("#btn-increase").click(function () {
        changeFontSize(1);
    });
    $("#btn-decrease").click(function () {
        changeFontSize(-1);
    });
    $("#btn-orig").click(function () {
        $affectedElements.each(function () {
            var $this = $(this);
            $this.css("font-size", $this.data("orig-size"));
        });
    });
    function changeFontSize(direction) {
        $affectedElements.each(function () {
            var $this = $(this);
            if (direction > 0) {
                if ($this.css("font-size").slice(0, -2) < 19) {
                    $this.css("font-size", parseInt($this.css("font-size")) + direction);
                }
                ;
            } else {
                if ($this.css("font-size").slice(0, -2) > 12) {
                    $this.css("font-size", parseInt($this.css("font-size")) + direction);
                }
                ;
            }
        });
    }
//Increase and Decrease font size end



//  Main menu
    mainmenu();
    $('.hidden-bar-opener').click(function () {
        console.log("click hela");
        $('.menu-overlay').fadeIn();
    });
    $('.hidden-bar-closer').click(function () {
        $('.menu-overlay').fadeOut();
    });
    $('.menu-overlay').click(function () {
        $('.menu-overlay').fadeOut();
    });
    function mainmenu() {
//Submenu Dropdown Toggle
        if ($('.main-menu li.dropdown ul').length) {
            $('.main-menu li.dropdown').append('<div class="dropdown-btn"></div>');
            //Dropdown Button

            $('.main-menu li.dropdown').on('click', function () {
                debugger
                $(this).prev('ul').slideToggle(500);
                //console.log('clicked');
            });
        }

    }

//Submenu Dropdown Toggle
    if ($('.site-header .navigation li.dropdown ul').length) {
        $('.site-header .navigation li.dropdown').append('<div class="dropdown-btn"></div>');
        //Dropdown Button
        $('.site-header li.dropdown .dropdown-btn').on('click', function () {
            debugger
            $(this).prev('ul').slideToggle(500);
        });
//Disable dropdown parent link
        $('.site-header .navigation li.dropdown > a').on('click', function (e) {
            e.preventDefault();
        });
    }


//Add One Page Nav
    if ($('ul.one-page-nav').length) {
        $('ul.one-page-nav').onePageNav();
    }


// Scroll to Navigation
    if ($('.scroll-to-navigation').length) {

        $(".scroll-to-navigation > li > a").on('click', function (e) {
            var targetSection = $(this).attr('href');
            e.preventDefault();
            var outerParent = $('.scroll-to-navigation > li');
            var targetParent = $(this).parent('li');
            // animate
            $('html, body').animate({
                scrollTop: $(targetSection).offset().top
            }, 1000);
            outerParent.removeClass('current');
            targetParent.addClass('current');
        });
    }


//Hidden Bar Menu Config
    function hiddenBarMenuConfig() {
        var menuWrap = $('.hidden-bar .side-menu');
        // appending expander button
        menuWrap.find('.dropdown').children('a').append(function () {
            return '<button type="button" class="btn expander"><i class="fa fa-angle-down"></i><span class="display-none">a</span></button>';
        });
// hidding submenu
        menuWrap.find('.dropdown').children('ul').hide();
// toggling child ul
        menuWrap.find('.btn.expander').each(function () {
            $(this).on('click', function () {
                debugger
                $(this).parent() // return parent of .btn.expander (a)
                        .parent() // return parent of a (li)
                        .children('ul').slideToggle();
                $(this).closest('li').siblings().children('ul').slideUp();
                $(this).closest('li').siblings().find('i').removeClass('fa-angle-up').addClass('fa-angle-down');
                // adding class to expander container
                $(this).parent().toggleClass('current');
                // toggling arrow of expander
                $(this).find('i').toggleClass('fa-angle-up fa-angle-down');
                return false;
            });
        });
    }

    hiddenBarMenuConfig();
//Hidden Sidebar
    if ($('.hidden-bar').length) {
        var hiddenBar = $('.hidden-bar');
        var hiddenBarOpener = $('.hidden-bar-opener');
        var hiddenBarCloser = $('.hidden-bar-closer, .menu-overlay');
        $('.hidden-bar-wrapper').mCustomScrollbar();
        //Show Sidebar
        hiddenBarOpener.on('click', function () {
            hiddenBar.addClass('visible-sidebar');
        });
//Hide Sidebar
        hiddenBarCloser.on('click', function () {
            hiddenBar.removeClass('visible-sidebar');
        });
    }
//main-menu end

//Popup Video Player Start
    $('.popup-youtube').magnificPopup({
        disableOn: 700,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });
//Popup Video Player End





    $(initlink);
	
	//device checker
    var isMobile = {
        Android: function () {
            return navigator.userAgent.match(/Android/i);
        },
        BlackBerry: function () {
            return navigator.userAgent.match(/BlackBerry/i);
        },
        iOS: function () {
            return navigator.userAgent.match(/iPhone|iPad|iPod/i);
        },
        Opera: function () {
            return navigator.userAgent.match(/Opera Mini/i);
        },
        Windows: function () {
            return navigator.userAgent.match(/IEMobile/i);
        },
        any: function () {
            return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
        }
    };

    if (isMobile.iOS()) {
        //ios code.
        $('#pdf_object').hide();
        $('#pdf_link').show();
    } else {
        $('#pdf_link').hide();
        $('#pdf_object').show();
    }

    //device checker
	
	
	

});

function initlink() {
    $('a').attr('rel', 'noopener noreferrer');
}



//
//
//$(window).on("load", function () {
//    $(".loader").addClass('hideLoader');
//    setTimeout(function () {
//        $(".loader").fadeOut();
//    }, 1500);
//
//    setTimeout(function () {
//        $("#theme-options-left").addClass("active");
//        $("#theme-options").addClass("active");
//    }, 15000);
//
//
//    setTimeout(function () {
//        $("#theme-options-left").removeClass("active");
//        $("#theme-options").removeClass("active");
//    }, 20000);
//
//});


/* Change Contrast */
function changeContrast(contrast) {

    if (contrast === 'inactivate') {
        $('body').removeClass('contrast-active');
    } else {
        $('body').addClass('contrast-active');
    }

}

if ($(".full-bar-search-toggle").length) {
    $(document).on('click', '.full-bar-search-toggle', function () {
        $('.full-bar-search-wrap').toggleClass('active');
//        return false;
    });
}



/* Check for sticky header */
//function stickyHeader() {
//    if ($('.stricky').length) {
//        var strickyScrollPos = 100;
//        if ($(window).scrollTop() > strickyScrollPos) {
//            $('.stricky').removeClass('slideIn animated');
//            $('.stricky').addClass('stricky-fixed slideInDown animated');
//            $('.scroll-to-top').fadeIn(500);
//        } else if ($(this).scrollTop() <= strickyScrollPos) {
//            $('.stricky').removeClass('stricky-fixed slideInDown animated');
//            $('.stricky').addClass('slideIn animated');
//            $('.scroll-to-top').fadeOut(500);
//        }
//    }
//    ;
//}


$(".alpha_num_space").bind('keypress paste', function (event) {
    var regex = new RegExp("^[a-zA-Z ]+$");
    var key = String.fromCharCode(!event.charCode ? event.which : event.charCode);
    if (!regex.test(key)) {
        event.preventDefault();
        return false;
    }
});


/* Date Picker */
function showDate(date) {
    alert('The date chosen is ' + date);
}

/* Script for calender */
var eventinfo = "";
var event = "";

var request = $.ajax({
    type: "POST",
    url: baseurl+"calVal.php",
    data: {pname: "eventname"}
});

request.done(function (data1) {
    eventinfo = JSON.parse(data1);
    getevents();
});

function getevents() {
    var request2 = $.ajax({
        type: "POST",
        url: baseurl+"calVal.php",
        data: {pname: "dateValue"}
    });

    request2.done(function (data2) {
        event = JSON.parse(data2);
        generateCalendar();
    });
}


function generateCalendar() {

    $("#event-cal-container").simpleCalendar({
        events: event,
        eventsInfo: eventinfo,
        selectCallback: function (date) {
            console.log('date selected ' + date);
        }
    });
}
/* ./. Script for calender */

/*$('.counter').counterUp({
    delay: 10,
    time: 1000
});*/
$("#reloadButton").on("click", function () {
    window.location.reload();
});


$("body").on("click",".btn-next,.btn-prev",function(){
	$('.wrong-month').each(function(){
		$(this).removeClass('event');
	});
});

$(window).load(function(){
	$('.wrong-month').each(function(){
		$(this).removeClass('event');
	});
})
