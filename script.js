function calculateCommission() {
    // 1. HTML डिब्बों से वैल्यू लेना
    let salesAmount = document.getElementById("salesBox").value;
    let commissionRate = document.getElementById("rateBox").value;

    // 2. कैलकुलेशन करना
    let finalCommission = (salesAmount * commissionRate) / 100;

    // 3. रिजल्ट को स्क्रीन पर भेजना
    // चूँकि आपका बैकग्राउंड डार्क है, इसलिए मैंने रिजल्ट का रंग सफ़ेद (white) कर दिया है
    let resultElement = document.getElementById("resultText");
    resultElement.innerText = "Commission: ₹" + finalCommission;
    resultElement.style.color = "white"; 
}