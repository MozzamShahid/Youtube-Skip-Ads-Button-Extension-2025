// // this is what i want them to observe
// const thisobserver = document.querySelector('.html5-video-container');

// // observe all child elements and subtree
// const config = {
//   childList: true,
//   subtree: true,
// };

// // mutation observer callback
// const callback = (mutationList, observer) => {
//   const skipbtn = document.querySelector('.ytp-skip-ad-button');
//   if (skipbtn) {
//     console.log("🎯 Skip button found! Skipping ad via video seek...");

//     const video = document.querySelector('video');
//     if (video) {
//       video.currentTime = video.duration; // jump to end of ad
//     }
//   }
// };

// // create observer
// const observer = new MutationObserver(callback);

// // start observing
// observer.observe(thisobserver, config);
// observe the <video> element instead of container


// Make a html button
// click on it to make the code work
// donot need mutation observer for this right!!!
// fin


// document.getElementById("skip").addEventListener("click", () => {
//     const video = document.querySelector('video');
//     if (video) {
//       video.currentTime = video.duration; // jump to the end of ad
//     }
//   }
// )

// // script.js (content script)
// const btn = document.createElement("button");
// btn.textContent = "Skip";
// btn.style.position = "fixed";
// btn.style.top = "10px";
// btn.style.right = "10px";
// btn.style.zIndex = 9999;
// document.body.appendChild(btn);

// btn.onclick = () => {
//   const video = document.querySelector("video");
//   if (video) video.currentTime = video.duration;
// };

// setTimeout(()=> {
//   btn.remove();
// }, 5000)

        const btn = document.createElement("button");
        btn.textContent = "Mozzam Skip";
        btn.style.position = "fixed";
        btn.style.top = "10px";
        btn.style.right = "10px";
        btn.style.zIndex = 9999;
        document.body.appendChild(btn);

        btn.addEventListener("click", () => {
            const video = document.querySelector("video");
            if (video) video.currentTime = video.duration;
        });

        setTimeout(() => btn.remove(), 10000);


