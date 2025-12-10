let solved = 0;



const regions = [
 { img: "regions/leylek.png", x:-2, y: 363, name:"Лейлек" },
 { img: "regions/batken.png", x: 68, y: 358, name:"Баткен" },
 { img: "regions/kadamzhay.png", x: 160, y: 351, name:"Кадамжай" },
 { img: "regions/nookat.png", x: 249, y: 341, name:"Ноокат" },
{ img: "regions/chon_alay.png", x: 198, y: 414, name:"Чоң-Алай" },
 { img: "regions/alay.png", x: 324, y: 337, name:"Алай" },
 { img: "regions/aravan.png", x: 253, y: 311, name:"Араван" },
 { img: "regions/kara_kulzha.png", x: 369, y: 302, name:"Кара-Кулжа" },
    { img: "regions/kara_suu.png", x: 312, y: 291, name:"Кара-Суу" },
    { img: "regions/ozgon.png", x: 348, y: 264, name:"Өзгөн" },
    { img: "regions/suzak.png", x: 324, y: 229 , name:"Сузак"},
    { img: "regions/toguz_toro.png", x: 370, y: 195, name:"Тогуз-Торо" },
    { img: "regions/toktogul.png", x: 243, y: 127, name:"Токтогул" },
    { img: "regions/bazar_korgon.png", x: 305, y: 204, name:"Базар-Коргон"},
    { img: "regions/nooken.png",x: 265, y: 220, name:"Ноокен"},
    { img: "regions/aksy.png", x: 198, y: 157, name:"Аксы"},
    { img: "regions/ala_buka.png", x: 133, y: 187, name:"Ала-Бука"},
    { img: "regions/chatkal.png", x: 97, y: 124, name:"Чаткал"},
    { img: "regions/talas.png", x: 263, y: 57, name:"Талас"},
    { img: "regions/bakai_ata.png",x: 210, y: 71, name:"Бакай-Ата"},
    { img: "regions/kara_buura.png", x: 145, y: 55, name:"Кара-Буура"},
    { img: "regions/manas.png", x: 186, y: 51, name:"Манас"},
    { img: "regions/zhumgal.png", x: 393, y: 124, name:"Жумгал"},
    { img: "regions/kochkor.png", x: 488, y: 101, name:"Кочкор"},
    { img: "regions/naryn.png", x: 532, y: 168, name:"Нарын"},
    { img: "regions/at_bashy.png", x: 446, y: 216, name:"Ат-Башы"},
     { img: "regions/ak_talaa.png", x: 434, y: 170, name:"Ак-Талаа"},
    { img: "regions/ton.png", x: 571, y: 86, name:"Тоң"},
    { img: "regions/zheti_oguz.png", x: 728, y: 89, name:"Жети-Өгүз"},
    { img: "regions/ak_suu.png", x: 812, y: 66, name:"Ак-Суу"},
    { img: "regions/tup.png", x: 779, y: 47, name:"Түп"},
    { img: "regions/issyk_kol.png", x: 615, y: 40, name:"Ысык-Көл"},

    { img: "regions/kemin.png", x: 573, y: 34, name:"Кемин"},
    { img: "regions/chuy.png", x: 524, y: 46, name:"Чүй"},
    { img: "regions/issyk_ata.png",x: 485, y: 29, name:"Ысык-Ата"},
    { img: "regions/alamudun.png", x: 461, y: 12, name:"Алаүдүн"},
    { img: "regions/sokuluk.png", x: 436, y: 9,name:"Сокулук"}, 
    { img: "regions/moskva.png", x: 420, y: 14, name:"Москва"},
    { img: "regions/jayul.png", x: 397, y: 15, name:"Жайыл"},
    { img: "regions/panfilov.png", x: 345, y: 15, name:"Панфилов"},

];



const map = document.getElementById("map");
const progress = document.getElementById("progress");


function makeDraggable(piece, regionData) {
    let offsetX = 0;
    let offsetY = 0;
    let isDown = false;

    piece.addEventListener("mousedown", (e) => {
        isDown = true;
        piece.classList.add("dragging");

        
        offsetX = e.clientX - piece.offsetLeft;
        offsetY = e.clientY - piece.offsetTop;
        piece.style.zIndex = 1000;
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDown) return;

        piece.style.left = e.clientX - offsetX + "px";
        piece.style.top = e.clientY - offsetY + "px";
    });

    document.addEventListener("mouseup", () => {
        if (!isDown) return;
        isDown = false;

        piece.classList.remove("dragging");

        let dx = piece.offsetLeft;
        let dy = piece.offsetTop;

        
        if (Math.abs(dx - regionData.x) < 25 && Math.abs(dy - regionData.y) < 25) {

           
            piece.style.left = regionData.x + "px";
            piece.style.top = regionData.y + "px";

           
            piece.style.pointerEvents = "none";
            piece.style.opacity = 0.4;
            piece.classList.add("locked");

            solved++;
            progress.innerText = `Собрано: ${solved} / ${regions.length}`;

           
            if (solved === regions.length) showWinScreen();

        }
    });
}

const tooltip = document.getElementById("tooltip");

function showTooltip(text, x, y) {
    tooltip.style.left = x + 15 + "px";
    tooltip.style.top = y + 15 + "px";
    tooltip.innerText = text;
    tooltip.style.display = "block";

    setTimeout(() => {
        tooltip.style.display = "none";
    }, 1500);
}


regions.forEach(r => {
    const piece = document.createElement("img");
    piece.src = r.img;
    piece.classList.add("piece");


    const side = Math.floor(Math.random() * 3); // 0,1,2

if (side === 0) {
    // слева
    piece.style.left = "-250px";
    piece.style.top = Math.random() * 400 + "px";
}
else if (side === 1) {
    // справа
    piece.style.left = "1050px";
    piece.style.top = Math.random() * 400 + "px";
}
else {
    // снизу
    piece.style.left = Math.random() * 700 + "px";
    piece.style.top = "550px";
}

piece.addEventListener("click", (e) => {
        showTooltip(r.name, e.clientX, e.clientY);
    });

    map.appendChild(piece);
    makeDraggable(piece, r);
});


function showWinScreen() {
    setTimeout(() => {
        alert("Congratulations! You collected all Kyrgyzstans's regions!");
    }, 300);
}
