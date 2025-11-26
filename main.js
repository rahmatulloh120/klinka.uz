
let pics = ["./Screenshot 2025-11-24 at 21.30.06.png"];

let n = 0;

setInterval(() => {
    n = (n + 1) % pics.length;
    document.getElementById("gimg").src = pics[n];
}, 2000);
