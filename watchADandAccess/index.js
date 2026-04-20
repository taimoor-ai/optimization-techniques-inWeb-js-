const AD_WATCH_DURATION = 12 * 60 * 60 * 1000; // 12 hours in milliseconds

function hasWatchedAdRecently() {
    const lastAdTime = localStorage.getItem('lastAdWatch');
    if (!lastAdTime) return false;

    const timeElapsed = Date.now() - parseInt(lastAdTime, 10);
    return timeElapsed < AD_WATCH_DURATION;
}

function redirectToAdPage() {
    window.location.href = "ad.html";
}

if (!hasWatchedAdRecently()) {
    redirectToAdPage();
}
console.log(Date.now())