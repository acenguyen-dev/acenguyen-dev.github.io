// Wish data ================================================================================================================
const wish = {
    "hiep": "Chúc em và trứng sớm hái trái ngọt, Giáng sinh an lành và ấm áp nhé bro 💖",
    "hoang_anh": "Chúc mùa khoai 24 năm của em zai anh sớm thu hoạch, mọi điều như ý và thật may mắn trong năm mới nhé 💖",
    "phuong_nam": "Chúc bro sớm hái trái ngọt (mặc dù chắc hái cmnr), năm mới vạn sự như ý và ngày càng phát triển nha 💖",
    "thu_thao": "Chúc em pé sớm hái trái ngọt với bro ngấy của anh, luôn thành công và gặp thật nhiều may mắn cũng như phát triển vượt bậc trong năm tuổi dương nheee 💖",
    "ngoc_anh": "Chúc Én sớm tìm được người đàn ông của đời mình, Giáng Sinh an lành và năm mới thật nhìu niềm vui ạ 💖",
    "xuan_hoang": "Chúc anh Hoàng Giáng Sinh an lành và năm mới ấm áp, sớm hái trái ngọt với bạn Kế toán nhe ạ 💖",
    "pham_hao": "Chúc chị Hảo cùng gia đình có một mùa Giáng Sinh ấm áp, một năm mới tràn ngập niềm vui và may mắn ạ 💖",
    "ha_mi": "Chúc Mi giáng sinh an lành, năm mới sớm tìm được ý trung nhân em nhéeeee 💖",
    "linh_do": "Chúc thầy Giáng sinh và năm mới ấm áp, sang năm mọi thứ đều gấp đôi nha ạaaa 💖",
    "quang_dong": "Chúc em Đồng giáng sinh ấm áp, năm mới thắng lợi mới, lấy vợ luôn nhé =)))",
    "duc_anh": "Chúc đại ca Đức Anh cùng pé Heo và chị 1 giáng sinh ấm áp, năm mới nhiều thành công mới, could start from Heo's next gen ạ 💖",
    "hung_nguyen": "Chúc a Hưng cùng chị nhà một giáng sinh và năm mới an lành, sang năm x2 mọi thứ, thắng lợi trên mọi mặt trận và làm 1 chú rồng con ạ 💖",
    "anh_dao": "Chúc chị Đào và gia đình nhỏ một Giáng Sinh và Năm mới ấm áp, công việc thuận lợi và gặp thật nhiều may mắn nha chịiiiii 💖",
    "duyen_nguyen": "Chúc chị Duyên và anh nhà cũng như đại gia đình có một Giáng Sinh ấm áp, mọi việc may mắn, hạnh phúc đủ đầy ạ 💖",
    "trang_nguyen": "Chúc Trang giáng sinh an lành, năm mới sớm tìm được ý trung nhân cậu nhéeeee 💖",
    "minh_thong": "Chúc em Thông giáng sinh ấm áp, năm mới thắng lợi mới, lấy vợ luôn nhé =)))",
    "hung_phong": "Chúc em Phong giáng sinh ấm áp, thật nhiều niềm vui và hạnh phúc, sớm chốt niềm Joy nha em =)))",
    "ngoc_long": "Chúc em Long giáng sinh ấm áp, năm mới hạnh phúc và quây quần cùng tất cả người thân yêu, sớm hái trái ngọt nhé em =)))",
    "joy_ta": "Chúc bạn Joy giáng sinh ấm áp, thật nhiều niềm vui và hạnh phúc, buộc em Gió lại bên mình nha cậuu =)))",
    "suhyun": "Wishing you a joyful Christmas and a wonderful New Year filled with happiness and love 💙 <br> Giáng Sinh an lành và Năm mới hạnh phúc ạ 🥰 Yêu Thuhuyentrannnnn ♥",
    "quang_huy": "Chúc em Huy giáng sinh ấm áp, năm mới thắng lợi, thành công may mắn, mọi thứ nhẹ nhàng với em và hạnh phúc bên người thương nha 💖",
    "chien_hoang": "Chúc a Chiến giáng sinh an lành, thật nhiều thành công và may mắn trong năm mới ạ 💖",
    "lan_tran": "Chúc chị Lan giáng sinh an lành, thật nhiều thành công và may mắn trong năm mới ạ 💖",
    "trinh_nguyen": "Chúc chị Trinh Giáng Sinh an lành, năm mới thật nhiều niềm vui mới và người thương xuất hiện cùng hái trái ngọt nha ạ 💖",
    "quynh_dieu": "Chúc chị Diệu cùng gia đình và các bạn nhỏ Giáng Sinh an lành, năm mới may mắn và thành công, chúc chị 1 đời an yên ạaaa 💖",
    "quynh_huong": "Chúc Quỳnh cùng gia đình có một Giáng Sinh an lành, năm mới may mắn và thành công, chúc em 1 đời an yên 💖",
    "huong_pham": "Chúc Hương cùng gia đình có một mùa Giáng Sinh ấm áp, một năm mới tràn ngập niềm vui và may mắn ạ 💖",
    "huyen_tran": "Chúc Trân sớm hái trái ngọt với tình yêu của em, Giáng sinh ấm áp và năm tuổi dương thật thành công nheee 💖",
    "vi_nguyen": "Chúc chị Vị và gia đình nhỏ một Giáng Sinh và Năm mới ấm áp, công việc thuận lợi và gặp thật nhiều may mắn nha chịiiiii 💖",
    "chung_hin": "Chúc đại ca cùng chị và em bé Giáng Sinh an lành, năm mới thật nhiều may mắn và thành công ạ 💖",
    "ly_phung": "Chúc chị cùng a Chung và em bé Giáng Sinh an lành, năm mới thật nhiều may mắn và thành công ạ 💖",
    "dat_nguyen": "Chúc em Đạt hấp giáng sinh ấm áp, năm mới thắng lợi mới, bớt ẩy và lấy vợ luôn nhé =))) 💖",
    "hoat_nong": "Chúc em Hoạt hấp giáng sinh ấm áp, năm mới thắng lợi mới, bớt ẩy và lấy vợ luôn nhé =))) 💖",
    "duc_tran": "Chúc em Đức giáng sinh ấm áp, năm mới x2 mọi thứ, thật nhiều may mắn và sớm có người thương em nhé =))) 💖",
    "cuong_ha": "Chúc em Cương giáng sinh ấm áp, năm mới x2 mọi thứ, thật nhiều may mắn và sớm có người thương em nhé =))) 💖",
    "nam_nghiem": "Chúc em Nam hấp giáng sinh ấm áp, năm mới thắng lợi mới, bớt ẩy và lấy vợ luôn nhé =))) 💖",
    "khanh_hoang": "Chúc em Khánh giáng sinh ấm áp, năm mới x2 mọi thứ, thật nhiều may mắn và sớm hái quả ngọt nha =))) 💖",
    "trung_dang": "Chúc em Trung hấp giáng sinh ấm áp, năm mới may mắn, thành công, có được công việc ổn định vui lòng mọi người thân yêu quý mến em nhen 💖",
    "ngan_bit": "Chúc chị Ngân Giáng Sinh an lành, năm mới thật nhiều niềm vui mới và người thương xuất hiện cùng hái trái ngọt nha ạ 💖",
    "trung_nhan": "Chúc em Nhân hấp báo thủ giáng sinh ấm áp, năm mới may mắn, thành công, luôn làm vui lòng mọi người thân yêu quý mến em nhen 💖",
    "linh_nguyen": "Chúc em Linh sớm hái trái ngọt với tình yêu của em, Giáng sinh ấm áp và năm mới thật thành công nheee 💖",
    "thuc_anh": "Chúc em Trứng sớm hái trái ngọt cùng em Hiệp báo của anh, Giáng sinh an lành và ấm áp nhé em 💖",
    "hoang_hip": "Chúc em Hoàng sớm hái trái ngọt cùng em gái Lương Tài, Giáng sinh an lành và năm mới ấm áp nhé em 💖",
    "lam_chuot": "Chúc em Lâm sớm cởi bỏ chấp niệm, tìm cho mình được người thương và đón giáng sinh an lành cùng năm mới ấm áp, luôn báo hiếu với dì Út nha em 💖",
    "chau_anh": "Chúc Chou Eng Giáng Sinh an lành, năm mới thật nhiều niềm vui mới và người thương xuất hiện cùng hái trái ngọt nha em 💖",
    "hanh_trang": "Chúc em Trang sớm hái trái ngọt cùng người anh Chí Chương của anh, Giáng sinh an lành và năm mới ấm áp nhé em 💖",
    "lam_ngo": "Chúc thầy Giáng sinh và năm mới ấm áp, sang năm mọi thứ đều gấp đôi nha 💖",
    "dai_vuong": "Chúc bạn Đại Giáng sinh và năm mới ấm áp, sang năm mọi thứ đều gấp đôi, cả công việc lẫn tình duyên đều may mắn nha bro 💖",
    "thanh_lai": "Chúc bạn Thanh Again Giáng sinh và năm mới ấm áp, cả công việc lẫn tình duyên đều may mắn nha cậu 💖",
    "thanh_ha": "Chúc em Hà và bạn Thanh anh Giáng sinh và năm mới ấm áp, sang năm mọi thứ đều gấp đôi, sớm hái trái ngọt nha bro 💖",
    "ha_my": "Chúc bạn My mòe Giáng sinh và năm mới ấm áp, cả công việc lẫn tình duyên đều may mắn nha cậu 💖",
    "nga": "Chúc em Nga Giáng sinh và năm mới ấm áp, chúc em 1 đời an yên, công việc lẫn tình duyên đều gặp thật nhiều may mắn nha 💖",
    "insult": "Chú nên học trường sân khấu điện ảnh. Vì cái cách chú diễn khiến cháu cảm thấy còn chân thật hơn cả con người của chú, hãy nhớ rằng hoa thơm vì nhụy, người đáng quý vì đạo đức 😌",
    "de_mo": "Chúc bạn Giáng sinh và năm mới ấm áp, luôn là chính mình, tự tin tỏa sáng nhé 💖",
}
// End wish data ================================================================================================================

// Greeting ================================================================================================================
var viewer;
viewer = window.prompt("Hiiiii, what's your nameee? 🥰","");
viewer = (viewer == "" || viewer == null) ? "my fen 💖" : viewer
alert("Welcome " + viewer + " to the cozy Christmas Eve of Ace! 💙");

// Customization ================================================================================================================
const title = document.getElementsByClassName("home__title");
title[0].innerHTML = "Howdyyy " + viewer + " <br> Merry Christmas and <br> Happy New Year!"
if (viewer == "suhyun" || viewer == "Thuhuyentran" || viewer == "Trần Thu Huyền" || viewer == "Suhyun") {
    const desc = document.getElementsByClassName("home__description");
    desc[0].innerHTML = "Christmas and a new year is about to begin, all good wishes and successes. Mãi là công chúa xinh đẹp của anh nha ạaaa Suhyun-ah~ 💙"
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.suhyun
}
if (viewer == "Hiệp" || viewer == "Hiep" || viewer == "Hiệp Hoàng") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hiep
}
if (viewer == "Hoàng Anh" || viewer == "Hoang Anh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hoang_anh
}
if (viewer == "Phương Nam" || viewer == "Phuong Nam") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.phuong_nam
}
if (viewer == "Thu Thảo" || viewer == "Sunne") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.thu_thao
}
if (viewer == "Ngọc Ánh" || viewer == "Én") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ngoc_anh
}
if (viewer == "Xuân Hoàng" || viewer == "Chaiun") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.xuan_hoang
}
if (viewer == "Phạm Hảo" || viewer == "Hảo Phạm" || viewer == "Hảo") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.pham_hao
}
if (viewer == "Hà Mi" || viewer == "Mi") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ha_mi
}
if (viewer == "Linh Đỗ" || viewer == "Linh Do") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.lan_tran
}
if (viewer == "Quang Đồng" || viewer == "Đồng") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.quang_dong
}
if (viewer == "Đức Anh" || viewer == "Duncan") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.duc_anh
}
if (viewer == "Hưng" || viewer == "Hưng Nguyễn") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hung_nguyen
}
if (viewer == "Anh Đào" || viewer == "Đào") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.anh_dao
}
if (viewer == "Trang Nguyễn" || viewer == "Trang Nguyen") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.trang_nguyen
}
if (viewer == "Minh Thông" || viewer == "Thông") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.minh_thong
}
if (viewer == "Quang Huy" || viewer == "Huy Bach" || viewer == "Huy") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.quang_huy
}
if (viewer == "Chiến Hoàng" || viewer == "Chiến") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.chien_hoang
}
if (viewer == "Lan Trần" || viewer == "Lan") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.lan_tran
}
if (viewer == "Trinh Nguyễn" || viewer == "Trinh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.trinh_nguyen
}
if (viewer == "Quỳnh Diệu" || viewer == "Dieu" || viewer == "Diệu") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.quynh_dieu
}
if (viewer == "Hương" || viewer == "Hương Phạm") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.huong_pham
}
if (viewer == "Huyền Trân" || viewer == "Trân") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.huyen_tran
}
if (viewer == "Vị" || viewer == "Vị Nguyễn") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.vi_nguyen
}
if (viewer == "Chung" || viewer == "Hin") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.chung_hin
}
if (viewer == "Lý" || viewer == "Ly Phung") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ly_phung
}
if (viewer == "Thành Đạt" || viewer == "Danny") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.dat_nguyen
}
if (viewer == "Hoạt Nông" || viewer == "Hoat Nong") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hoat_nong
}
if (viewer == "Đức Trần" || viewer == "Ghost Ryuki" || viewer == "Ryuki") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.duc_tran
}
if (viewer == "Cương Hà" || viewer == "Cương" || viewer == "Cuong") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.cuong_ha
}
if (viewer == "Nam Nghiêm" || viewer == "FBoy Gà 2k1") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.nam_nghiem
}
if (viewer == "Khánh Hoàng" || viewer == "Nhật Khánh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.khanh_hoang
}
if (viewer == "Đăng Trung" || viewer == "Dang Trung") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.trung_dang
}
if (viewer == "Ngân Bit" || viewer == "Thùy Ngân" || viewer == "Ngân Đặng") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ngan_bit
}
if (viewer == "Trung Nhân" || viewer == "Nhan Vu") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.trung_nhan
}
if (viewer == "Linh Nguyễn" || viewer == "Khanh Linh" || viewer == "Khánh Linh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.linh_nguyen
}
if (viewer == "Thục Anh" || viewer == "Thuc Anh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.thuc_anh
}
if (viewer == "Tiến Hoàng" || viewer == "Hoàng Híp") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hoang_hip
}
if (viewer == "Tùng Lâm" || viewer == "Lam Chuot" || viewer == "Lâm Cancelo") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.lam_chuot
}
if (viewer == "Châu Anh" || viewer == "Chau Anh") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.chau_anh
}
if (viewer == "Hạnh Trang" || viewer == "Trang Hoàng") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hanh_trang
}
if (viewer == "Tiến Lâm" || viewer == "Felix") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.lam_ngo
}
if (viewer == "Đại Vương" || viewer == "Dai Vuong") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.dai_vuong
}
if (viewer == "Hương Quỳnh" || viewer == "Quỳnh Nguyễn") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.quynh_huong
}
if (viewer == "Duyen Nguyen" || viewer == "Duyên Nguyễn" || viewer == "Yeon" || viewer == "Duyên" || viewer == "Duyen") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.duyen_nguyen
}
if (viewer == "Hùng Phong" || viewer == "Phong") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.hung_phong
}
if (viewer == "Ngọc Long" || viewer == "Long Chu" || viewer == "Bruce") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ngoc_long
}
if (viewer == "Hằng" || viewer == "Hang" || viewer == "Joy" || viewer == "Joy Tạ") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.joy_ta
}
if (viewer == "Thanh Lai" || viewer == "Thanh" || viewer == "Mon") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.thanh_lai
}
if (viewer == "Ha" || viewer == "Ha Nguyen") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.thanh_ha
}
if (viewer == "Ha My" || viewer == "My") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.ha_my
}
if (viewer == "Nga" || viewer == "Hoang Nga") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.nga
}
if (viewer == "Tony" || viewer == "Tony Nguyen" || viewer == "Tony Evening") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.insult
}
if (viewer == "Test Nguyễn" || viewer == "Test Nguyen") {
    const wish_desc = document.getElementsByClassName("celebrate__description");
    wish_desc[0].innerHTML = wish.de_mo
}


// Audio part
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('backgroundAudio');
    audio.volume = 0.468
    
    // Function to play the audio
    function playAudio() {
        audio.play();
    }
    
    // Check if the audio can be played and play it
    function playAudioWithUserInteraction() {
        if (audio.paused) {
        audio.play();
        }
    }
    
    // Add an event listener to the document
    document.addEventListener('click', playAudioWithUserInteraction);
    
    // Pause the audio when the user leaves the page
    window.addEventListener('beforeunload', function() {
        audio.pause();
    });
    
    // Start playing the audio
    playAudio();                    
});

function updateCountdown() {
const now = new Date();
const nextYear = now.getFullYear() + 1;
const fullNextYearDate = new Date(nextYear, 0, 1); // January 1st of next year

var targetDate;
const christmasDate = new Date(now.getFullYear(), 11, 25); // December month is 11 (0-based index)

if (now > christmasDate) {
    targetDate = new Date(fullNextYearDate.getFullYear(), 11, 25);
} else {
    targetDate = christmasDate;
}

const days = Math.floor((targetDate - now) / (1000 * 60 * 60 * 24));
const hours = Math.floor((targetDate - now) / (1000 * 60 * 60)) % 24;
const minutes = Math.floor((targetDate - now) / (1000 * 60)) % 60;
const seconds = Math.floor((targetDate - now) / 1000) % 60;

document.getElementById('days').textContent = formatTime(days);
document.getElementById('hours').textContent = formatTime(hours);
document.getElementById('minutes').textContent = formatTime(minutes);
document.getElementById('seconds').textContent = formatTime(seconds);
}

function formatTime(time) {
return time < 10 ? `0${time}` : time;
}

// Initial countdown update
updateCountdown();

// Update countdown every second
setInterval(updateCountdown, 1000);
