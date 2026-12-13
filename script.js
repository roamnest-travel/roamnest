// RoamNest search widget: tabs switch destination page + placeholder; Search navigates there.
(function(){
  var form=document.getElementById('searchWidget');
  if(form){
    var target='stays.html';
    var input=form.querySelector('[name=destination]');
    form.querySelectorAll('.search-tab').forEach(function(tab){
      tab.addEventListener('click',function(){
        form.querySelectorAll('.search-tab').forEach(function(t){t.classList.remove('active');t.setAttribute('aria-selected','false');});
        tab.classList.add('active');tab.setAttribute('aria-selected','true');
        target=tab.getAttribute('data-target');
        if(input&&tab.getAttribute('data-placeholder'))input.placeholder=tab.getAttribute('data-placeholder');
      });
    });
    form.addEventListener('submit',function(e){e.preventDefault();window.location.href=target;});
  }
  var legacy=document.getElementById('tripSearch');
  if(legacy){legacy.addEventListener('submit',function(e){e.preventDefault();window.location.href=this.type.value;});}
})();
