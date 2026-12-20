let photoind = 0;
let photodict = {}
if (sessionStorage.getItem("photos") == null) {
    let pictureindex = 0;
    for (let i=1;i=30;i++) {
        photodict[`p${pictureindex}`] = [`p${pictureindex}.png`];
    }
    sessionStorage.setItem("photos", photodict)
} else {
    photodict = sessionStorage.getItem("photos");
}

function photoswitch(button) {
    const picfolder = ['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10','p11','p12','p13','p14','p15','p16','p17','p18','p19','p20','p21','p22','p23'];
    const photo = document.getElementById("photo"); 
    if (button == 'back') {
        if (photoind == 0) {
            photoind = picfolder.length-1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `../../resources/gatos/${newphoto}`;
            
        } else { 
            photoind -= 1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `../../resources/gatos/${newphoto}`;
        }
    } else if (button == 'next') {
        if (photoind == picfolder.length-1) {
            photoind = 0;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `../../resources/gatos/${newphoto}`;
        } else { 
            photoind += 1;
            let newphoto = `${picfolder[photoind]}.jpg`;
            photo.src = `../../resources/gatos/${newphoto}`;
        }     
    }
}