let sitelist=["https://www.youtube.com/@Insan1tyYT","https://steamcommunity.com/id/Insan1tyYT/" ]
let photoind = 0;
function sendtosite(button) {
    if (button == "youtube") {
        window.open(sitelist[0], "_blank");
    } else if (button == "steam") {
        window.open(sitelist[1], "_blank");
    }
}

function photoswitch(button) {
    const picfolder = ['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23','p24','p25','p26','p27','p28','p29','p30','p31','p32','p33'];
    const photo = document.getElementById("photo");
    const heading = document.getElementById("votvheading");   
    if (button == 'back') {
        let rotatevar = Math.floor(Math.random() * 2)
        console.log(rotatevar)
        if (photoind == 0) {
            photoind = picfolder.length-1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `resources/index/votv-photos/${newphoto}`;
            
        } else { 
            photoind -= 1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `resources/index/votv-photos/${newphoto}`;
        }
        if (rotatevar == 0) {
            photo.style.rotate = "7deg"
            heading.style.marginTop = "0vh"
            heading.style.rotate = "7deg"
        } else {
            photo.style.rotate = "-7deg"
            heading.style.rotate = "-7deg"
            heading.style.marginTop = "1vh"    
        }
    } else if (button == 'next') {
        let rotatevar = Math.floor(Math.random() * 2)
        console.log(rotatevar)
        if (photoind == picfolder.length-1) {
            photoind = 0;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `resources/index/votv-photos/${newphoto}`;
        } else { 
            photoind += 1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `resources/index/votv-photos/${newphoto}`;
        }     
        if (rotatevar == 0) {
            photo.style.rotate = "7deg"
            heading.style.marginTop = "0vh"
            heading.style.rotate = "7deg"
        } else {
            photo.style.rotate = "-7deg"
            heading.style.rotate = "-7deg"
            heading.style.marginTop = "1vh"
        }
    }
}