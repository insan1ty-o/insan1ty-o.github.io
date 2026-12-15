let sitelist=["https://www.youtube.com/@Insan1tyYT","https://steamcommunity.com/id/Insan1tyYT/" ]
function sendtosite(button) {
    if (button == "youtube") {
        window.open(sitelist[0], "_blank");
    } else if (button == "steam") {
        window.open(sitelist[1], "_blank");
    }
}