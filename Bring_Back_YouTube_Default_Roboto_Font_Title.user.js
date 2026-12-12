// ==UserScript==
// @name        Bring Back YouTube Default Roboto Font Title
// @author      pootz10
// @namespace   pootz10
// @description Reverts the ugly new "YouTube Marquee" font back to the original Roboto.
// @match       https://www.youtube.com/*
// @version     1.1
// @history     v1.1 - For channel titles, I used just h1 instead of specifying h1 classes. Also added h2, which appears in fullscreen video.
// @license     GNU
// @updateURL   https://github.com/pootz10/Bring-Back-YouTube-Default-Roboto-Font-Title/blob/main/Bring_Back_YouTube_Default_Roboto_Font_Title.user.js
// @downloadURL https://github.com/pootz10/Bring-Back-YouTube-Default-Roboto-Font-Title/blob/main/Bring_Back_YouTube_Default_Roboto_Font_Title.user.js
// @grant       GM_addStyle
// ==/UserScript==

GM_addStyle(`
   h1, h2, #video-title {
     font-family: Roboto, Arial, sans-serif !important;
     font-variation-settings: normal !important;
    }
`);
