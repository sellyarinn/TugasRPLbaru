function x() {
    // ambil data
    let a = document.getElementById("m").value;
    let b = document.getElementById("j").value;
    let c = document.getElementById("c").value;

    let t = 0;

    if (a == "kopi") {
        t = b * 15000;
    }

    if (a == "teh") {
        t = b * 10000;
    }

    if (a == "roti") {
        t = b * 12000;
    }

    if (c == "member") {
        t = t - (t * 0.1);
    }

    document.getElementById("h").innerHTML = "Total Bayar: Rp " + t;
}