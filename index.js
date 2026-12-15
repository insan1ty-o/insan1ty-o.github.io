let sitelist=["https://www.youtube.com/@Insan1tyYT","https://steamcommunity.com/id/Insan1tyYT/" ]
function sendtosite(button) {
    if (button == "youtube") {
        window.open(sitelist[0], "_blank");
    } else if (button == "steam") {
        window.open(sitelist[1], "_blank");
    }
}

function sendto(pagename) {
    if (pagename == "main") {
        document.location.href = "index.html";
    }
    if (pagename == "gatos") {
        document.location.href = "pages/gatos/gatos.html"
    }
    if (pagename == "screenshots") {
        document.location.href = "pages/screenshots/screenshots.html";
    }
    if (pagename == "wip") {
        document.location.href = "pages/wip/wip.html"
    }
}