let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat6 = document.getElementById('boat6');
let nouvil = document.querySelector('.nouvil');

window.onscroll = function() {
    let value = window.scrollY;  // قيمة الـ scroll الحالية (بالبكسل)
    stars.style.left = value * 0.25 + 'px';  // حركة بطيئة للنجوم (0.25x السرعة)
    moon.style.top = value * 4 + 'px';       // حركة سريعة للقمر (3x السرعة)
    mountains3.style.top = value * 2 + 'px'; // حركة متوسطة للجبال (2x)
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';    // حركة للنهر (1.5x)
    boat6.style.top = value + 'px';          // حركة عادية للقارب (1x)
    boat6.style.left = value * 3 + 'px';     // حركة أفقية سريعة للقارب (3x)
    nouvil.style.fontSize = value + 'px';    // زيادة حجم الخط مع الـ scroll
    
    if (scrollY >= 68) {  // لو الـ scroll أكتر من 100px
        nouvil.style.fontSize = 68 + 'px';  // حافظ على الزيادة
        nouvil.style.position = `fixed`
        if(scrollY >= 538){
            nouvil.style.display = `none`;
        }
        else {
            nouvil.style.display = `block`;
        }
        if(scrollY >= 130){
            document.querySelector('.main').style.background = `linear-gradient( #536ea3ff, #10001f)`;
        }
        else {
            document.querySelector('.main').style.background = `linear-gradient( #200016, #150830)`;
        }
    } 
    
}