alert("املئ سنة الازدياد اولا ثم  السنة الحالية الازدياد ✔ ")

function date() {

        let a = document.getElementById('dna').value;
        let b = document.getElementById('dn').value;
        let c = parseInt(a) - parseInt(b);
        if (a.length == 4 && b.length == 4) {
                document.getElementById('resultat').innerHTML = "عمرك الحالي هو : " + c + " سنة";
                alert("اختر  فئتك العمرية  المناسبة لتعرف اكثر عنعها👌")
                alert("الاختايارات اسفل الموقع👀")
        }
        if (c < 1) {
                document.getElementById('ds').innerHTML = "رضيع"
        }
        else if (c <= 0) {
                document.getElementById('ds').innerHTML = "لم تولد بعد"
        }
        else if (c > 0 && c < 9) {
                document.getElementById('ds').innerHTML = "طفل "
        }
        else if (c > 10 && c < 13) {
                document.getElementById('ds').innerHTML = " مرحلة ما قبل المراهقة"
        }
        else if (c > 13 && c < 16) {
                document.getElementById('ds').innerHTML = "مرحلة بداية المراهقة"
        }
        else if (c > 17 && c < 20) {
                document.getElementById('ds').innerHTML = " مرحلة المراهقة "
        }
        else if (c > 21 && c < 30) {
                document.getElementById('ds').innerHTML = " مرحلة الشباب "
        }
        else if (c > 31 && c < 40) {
                document.getElementById('ds').innerHTML = " مرحلة النضج "

        }
        else if (c > 41 && c < 60) {
                document.getElementById('ds').innerHTML = " مرحلة منتصف العمر "
        }
        else if (c > 61 && c < 75) {
                document.getElementById('ds').innerHTML = " كبار السن"
        }
        else if (c > 61 && c < 120) {
                document.getElementById('ds').innerHTML = " مرحلة الشيخوخة"
        }
}