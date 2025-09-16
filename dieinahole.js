function init(){
        const startbutton = document.getElementById("startbutton");
        const starttext = document.getElementById("starttext");
        startbutton.style.display= "block";
        starttext.style.display= "block";

        const endtext1 = document.getElementById("endtext1");
        const endtext2 = document.getElementById("endtext2");
        const restartbutton = document.getElementById("restartbutton");

        const infowindow = document.getElementById("infowindow");
        infowindow.style.display = "none";
        const infotext = document.getElementById("infotext");
        infotext.style.display = "none";

        endtext1.style.display= "none";
        endtext2.style.display= "none";
        restartbutton.style.display= "none";


        const fallingvideo = document.getElementById("fallingvideo");
        fallingvideo.style.display= "none";


}

function contactform(){
    
    const contactform = document.getElementById("contactform");
    console.log(contactform.classList)
    if (contactform.classList.contains("hidden")){
            contactform.classList.remove("hidden");
    } else{
        contactform.classList.add("hidden");
    }

}




function startf() {
        const startbutton = document.getElementById("startbutton");
        const starttext = document.getElementById("starttext");

        startbutton.style.display= "none";
        starttext.style.display= "none";

        const fallingvideo = document.getElementById("fallingvideo");
        fallingvideo.style.display= "block";
        fallingvideo.play();

        
        fallingvideo.onended = function () {
            setTimeout(() => {
                const endtext1 = document.getElementById("endtext1");
                const endtext2 = document.getElementById("endtext2");
                const restartbutton = document.getElementById("restartbutton");

                endtext1.style.display = "block";
                endtext2.style.display = "block";
                restartbutton.style.display = "block";
             }, 200); // 1500 ms = 1.5 seconds
         };  
       



}

function infobuttonclick(){
    const infowindow = document.getElementById("infowindow");
    console.log(infowindow.style.display)
    if ((infowindow.style.display)===("none")){
        openinfo()
    }else{
        closeinfo()
    }

}
function openinfo(){
        const infowindow = document.getElementById("infowindow");
        infowindow.style.display = "block";
        const infotext = document.getElementById("infotext");
        infotext.style.display = "block";

}

function closeinfo(){
        const infowindow = document.getElementById("infowindow");
        infowindow.style.display = "none";
        const infotext = document.getElementById("infotext");
        infotext.style.display = "none";

}

