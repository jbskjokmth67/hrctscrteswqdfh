$(document).ready(function(){

$("#case_pendency_report").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#case_pendency_report').pkvalidateform({
        formId: 'case_pendency_report'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#case_pendency_report_archive").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#case_pendency_report_archive').pkvalidateform({
        formId: 'case_pendency_report_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

/*$("#new_case_filed").on("submit",function(event){
   event.preventDefault();
     var base_url = window.location.origin + '/';
     $.ajax({
	   type: "POST",
	   url: base_url+"page_search.php",
	   data: new FormData(this), 
       contentType: false, 
       cache: false, 
       processData: false,
	   success: function(data)
	   {
	   		//alert(data);
	    	$('#searchDetails').html(data);
	   }
	 });
});*/

$("#new_case_filed").on("submit",function(event){
  event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#new_case_filed').pkvalidateform({
        formId: 'new_case_filed'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }	
});

$("#new_case_filed_archive").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#new_case_filed_archive').pkvalidateform({
        formId: 'new_case_filed_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }		
    
});

$("#notification").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#notification').pkvalidateform({
        formId: 'notification'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }	
});

$("#notification_archive").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#notification_archive').pkvalidateform({
        formId: 'notification_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#recruitment_corner").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#recruitment_corner').pkvalidateform({
        formId: 'recruitment_corner'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#recruitment_corner_archive").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#recruitment_corner_archive').pkvalidateform({
        formId: 'recruitment_corner_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#tender_notice").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#tender_notice').pkvalidateform({
        formId: 'tender_notice'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#tender_notice_archive").on("submit",function(event){
   event.preventDefault();
    var base_url = window.location.origin + '/';
  	var validation = [];
    validation = $('#tender_notice_archive').pkvalidateform({
        formId: 'tender_notice_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	 $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#weekly_archive").on("submit",function(event){
   event.preventDefault();
     var base_url = window.location.origin + '/';
      var validation = [];
        validation = $('#weekly_archive').pkvalidateform({
            formId: 'weekly_archive'
        });
        if ($.inArray('false', validation) >= '0') {
            return false;
        } else {
        	$("#reloadButton").removeClass("display-none");
        	 $.ajax({
			   type: "POST",
			   url: base_url+"page_search.php",
			   data: new FormData(this), 
		       contentType: false, 
		       cache: false, 
		       processData: false,
			   success: function(data)
			   {
			   		//alert(data);
			    	$('#searchDetails').html(data);
			   }
			 });
        }
});

$("#supplementary_archive").on("submit",function(event){
   event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#supplementary_archive').pkvalidateform({
        formId: 'supplementary_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#lawazima_archive").on("submit",function(event){
  event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#lawazima_archive').pkvalidateform({
        formId: 'lawazima_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#lokadalat_archive").on("submit",function(event){
  event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#lokadalat_archive').pkvalidateform({
        formId: 'lokadalat_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});


$("#important_notice").on("submit",function(event){
    event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#important_notice').pkvalidateform({
        formId: 'important_notice'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#ilr_cuttack").on("submit",function(event){
    event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#ilr_cuttack').pkvalidateform({
        formId: 'ilr_cuttack'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#ilr_cuttack_archive").on("submit",function(event){
   event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#ilr_cuttack_archive').pkvalidateform({
        formId: 'ilr_cuttack_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#court_news").on("submit",function(event){
    event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#court_news').pkvalidateform({
        formId: 'court_news'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#court_news_archive").on("submit",function(event){
   event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#court_news_archive').pkvalidateform({
        formId: 'court_news_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#court_article").on("submit",function(event){
   event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#court_article').pkvalidateform({
        formId: 'court_article'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	$("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#court_article_archive").on("submit",function(event){
    event.preventDefault();
  var base_url = window.location.origin + '/';
  var validation = [];
    validation = $('#court_article_archive').pkvalidateform({
        formId: 'court_article_archive'
    });
    if ($.inArray('false', validation) >= '0') {
        return false;
    } else {
    	//$("#reloadButton").show();
      $("#reloadButton").removeClass("display-none");
    	 $.ajax({
		   type: "POST",
		   url: base_url+"page_search.php",
		   data: new FormData(this), 
	       contentType: false, 
	       cache: false, 
	       processData: false,
		   success: function(data)
		   {
		   		//alert(data);
		    	$('#searchDetails').html(data);
		   }
		 });
    }
});

$("#all_search").on("submit",function(event){
   event.preventDefault();

   var validation = [];
        validation = $('#all_search').pkvalidateform({
            formId: 'all_search'
        });
        if ($.inArray('false', validation) >= '0') {
            return false;
        } else {
        	var base_url = window.location.origin + '/';
        	 //$("#reloadButton").show();
           $("#reloadButton").removeClass("display-none");
		     $.ajax({
			   type: "POST",
			   url: base_url+"page_search.php",
			   data: new FormData(this), 
		       contentType: false, 
		       cache: false, 
		       processData: false,
			   success: function(data)
			   {
			      $('#search-container').html(data);
			   }
			 });
        }
});

});