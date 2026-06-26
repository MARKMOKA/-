const start = document.getElementById("start");
const startscreen = document.getElementById("startscreen");
const namescreen = document.getElementById("namescreen");
const infoscreen = document.getElementById("infoscreen"); 
const nextbtn = document.getElementById("nextbtn"); 
const continuebtn = document.getElementById("continuebtn"); 
const loadingscreen = document.getElementById("loadingscreen");
const progress = document.getElementById("progress");
const test = document.getElementById("test");

// نصوص التيرمينال
const welcomeMessage = document.getElementById("welcomeMessage");
const database = document.getElementById("database");
const identity = document.getElementById("identity");
const timeline = document.getElementById("timeline");
const decrypt = document.getElementById("decrypt");
const warning = document.getElementById("warning");
const channel = document.getElementById("channel");
const access = document.getElementById("access");
const countdown = document.getElementById("countdown");

// حقول الإدخال
const usernameInput = document.getElementById("username");
const ageInput = document.getElementById("ageInput");
const birthInput = document.getElementById("birthInput");
const jobInput = document.getElementById("jobInput");
const uniInput = document.getElementById("uniInput");

// رسائل الخطأ
const error1 = document.getElementById("error1");
const error2 = document.getElementById("error2");

// حقول البطاقة النهائية
const cardName = document.getElementById("cardName");
const cardAge = document.getElementById("cardAge");
const cardBirth = document.getElementById("cardBirth");
const cardJob = document.getElementById("cardJob");
const cardUni = document.getElementById("cardUni");
const cardID = document.getElementById("cardID");

const beep = document.getElementById("beep");
const profileCard = document.getElementById("profileCard");

let username = "";

// متغيرات الصورة
const imageInput = document.getElementById("imageInput");
const cardImg = document.getElementById("cardImg");
const uploadLabel = document.getElementById("uploadLabel");

// رابط الصورة الافتراضية (في حال لم يرفع المستخدم صورة)
let uploadedImageURL = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

// إخفاء رسالة الخطأ أثناء الكتابة في حقل الاسم
usernameInput.addEventListener("input", () => {
    error1.textContent = "";
});

// قراءة الصورة عند رفعها من قبل المستخدم
imageInput.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // حفظ رابط الصورة المؤقت
            uploadedImageURL = e.target.result; 
            
            // تغيير شكل زر الرفع لتأكيد نجاح العملية
            uploadLabel.innerHTML = "✓ Image Uploaded";
            uploadLabel.classList.add("upload-success");
        }
        reader.readAsDataURL(file);
    }
});

// شاشة البداية
start.addEventListener("click", () => {
    startscreen.style.display = "none";
    namescreen.style.display = "block";
});

// زر الانتقال من شاشة الاسم إلى شاشة البيانات
nextbtn.addEventListener("click", () => {
    username = usernameInput.value.trim();
    
    if (username === "") {
        error1.textContent = "⚠ Please enter your name";
        return;
    }
    
    error1.textContent = "";
    namescreen.style.display = "none";
    infoscreen.style.display = "block";
});

// دالة الكتابة
function typeWriter(element, text, speed, callback) {
    let i = 0;
    element.textContent = "";
    let typing = setInterval(() => {
        element.textContent += text.charAt(i);
        beep.currentTime = 0;
        beep.play();
        i++;
        if (i >= text.length) {
            clearInterval(typing);
            if (callback) callback();
        }
    }, speed);
}

// زر البدء من شاشة البيانات إلى التحميل
continuebtn.addEventListener("click", () => {
    // التأكد من ملء جميع البيانات
    if (ageInput.value === "" || birthInput.value === "" || jobInput.value === "" || uniInput.value === "") {
        error2.textContent = "⚠ Please fill all fields";
        return;
    }
    error2.textContent = "";

    infoscreen.style.display = "none";
    loadingscreen.style.display = "block";

    let width = 0;
    let loading = setInterval(() => {
        width++;
        progress.style.width = width + "%";

        if (width >= 100) {
            clearInterval(loading);
            loadingscreen.style.display = "none";
            test.style.display = "block";

            // تنظيف الرسائل
            welcomeMessage.textContent = "";
            database.textContent = "";
            identity.textContent = "";
            timeline.textContent = "";
            decrypt.textContent = "";
            warning.textContent = "";
            channel.textContent = "";
            access.textContent = "";
            countdown.textContent = "";

            // الرسائل بالترتيب
            typeWriter(welcomeMessage, `Hello ${username}, Welcome To 2035 🚀`, 100, () => {
                typeWriter(database, "Searching Database...", 100, () => {
                    typeWriter(identity, "Identity Found...", 100, () => {
                        typeWriter(timeline, "Checking Timeline...", 100, () => {
                            typeWriter(decrypt, "Decrypting Files...", 100, () => {
                                decryptProgress();
                            });
                        });
                    });
                });
            });

            function decryptProgress() {
                let percent = 0;
                let loading = setInterval(() => {
                    percent += 5;
                    decrypt.textContent = `Decrypting Files... ${percent}%`;
                    beep.currentTime = 0;
                    beep.play();

                    if(percent >= 100) {
                        clearInterval(loading);
                        setTimeout(() => {
                            document.body.classList.add("flash");
                            setTimeout(() => { document.body.classList.remove("flash"); }, 600);

                            typeWriter(warning, "⚠ WARNING! Unauthorized Timeline Detected", 60, () => {
                                setTimeout(() => {
                                    typeWriter(channel, "Opening Secure Channel...", 70, () => {
                                        typeWriter(access, "Access Granted ✓", 70, () => {
                                            setTimeout(() => {
                                               startCountdown(() => {
                test.style.display = "none";
                const randomID = Math.floor(Math.random() * 900000) + 100000;
                
                // تعبئة البطاقة بالبيانات
                cardName.textContent = username.toUpperCase();
                cardAge.textContent = ageInput.value;
                cardBirth.textContent = birthInput.value;
                cardJob.textContent = jobInput.value.toUpperCase();
                cardUni.textContent = uniInput.value.toUpperCase();
                cardID.textContent = "TX-" + randomID;
                
                // وضع الصورة المرفوعة
                cardImg.src = uploadedImageURL;
                
                profileCard.style.display = "flex"; 
                beep.currentTime = 0;
                beep.play();
            });
                                            }, 1000);
                                        });
                                    });
                                }, 1000);
                            });
                        }, 1000);
                    }
                }, 100);
            }

            function startCountdown(callback) {
                const numbers = ["Receiving Message...", "3", "2", "1"];
                let i = 0;
                function next() {
                    countdown.textContent = numbers[i];
                    beep.currentTime = 0;
                    beep.play();
                    i++;
                    if(i < numbers.length) {
                        setTimeout(next, 1000);
                    } else {
                        countdown.textContent = "";
                        if(callback) callback();
                    }
                }
                next();
            }
        }
    }, 30);
});