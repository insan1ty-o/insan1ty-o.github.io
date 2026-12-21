
if (sessionStorage.getItem("photoind") == null) {
    sessionStorage.setItem("photoind", 0)
}
let photodict = {}
if (sessionStorage.getItem("photos") == null) {
    let pictureindex = 0;
    for (let i=1;i=23;i++) {
        photodict[`p${pictureindex}.jpg`] = [`p${pictureindex}.jpg`];
        break;
    }
    sessionStorage.setItem("photos", photodict)
} else {
    photodict = sessionStorage.getItem("photos");
}

function photoswitch(button) {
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