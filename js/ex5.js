// JavaScript Document

$(document).ready(function(){

  //load
	$("nav").load("nav.html");
	$("footer").load("footer.html");

//menu
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//menu rwd
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});



//click event
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    getcon('js/list.json', $(this).data("file"));//讓index.html的list.json檔案，去抓取json檔案的內容
		var _index = $(this).index();
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});

//JSON
function getcon(filename, type) {//getcon可自己命名
	
	$.getJSON(filename, function(data){

    $(".content").empty();//清空content裡的內容，避免重複

    $.each(data, function(index, en){
      //data是json檔案，index是每個物件的索引值，en是每個物件的內容

        var html = '<!--card-->';
        html += '<div class="card">';
        html += '<a href="#">';
        html += '<div class="imgbox">';
        html += '<img src="'+en.image+'" alt="">';
        html += '</div>';
        html += '<h3>'+en.title+'</h3>';
        html += '<span>'+en.material+'</span><br>';
        html += '<span>'+en.size+'</span><br>';
        html += '<span>'+en.year+'</span><br>';
        html += '</a>';
        html += '</div>'//最後不用分號

      if(en.type == type){
		  $(".content").append(html);
		  }


    });


		
		
	});
	return false;
}

//first but
$(".list").eq(0).addClass("ch_bg");
$(".list").eq(0).click();



//swiper
	var swiper = new Swiper('.mySwiper', {
        speed:3000,
		spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

});

