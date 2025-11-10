// Give the service worker access to Firebase Messaging.
// Note that you can only use Firebase Messaging here, other Firebase libraries
// are not available in the service worker.
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js')
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js')
//import { ApiService } from 'src/app/services/api.service'

// Initialize the Firebase app in the service worker by passing in the
// messagingSenderId.

const firebaseConfig = {
    apiKey: "AIzaSyAhcTxwmlcfSNOUFvaSXPEWoOew-VCaLk4",
    authDomain: "python-accounts-6fb6e.firebaseapp.com",
    projectId: "python-accounts-6fb6e",
    storageBucket: "python-accounts-6fb6e.appspot.com",
    messagingSenderId: "950898582755",
    appId: "1:950898582755:web:80fc698c1601dff24791d6",
    measurementId: "G-BVYYFHZJGT"
  };

firebase.initializeApp(firebaseConfig)

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.

self.addEventListener('notificationclick', function (e) {
    // Close the notification popout
    e.notification.close()
    // Get all the Window clients
    e.waitUntil(
        clients.matchAll({ type: 'window' }).then((clientsArr) => {
            // e.notification.data.link = `http://localhost:4200/chat?id=${e.notification.data.FCM_MSG.data.chatId}`
            e.notification.data.link = `https://python.unitedcheerleading.com//chat?id=${e.notification.data.FCM_MSG.data.chatId}`
            // If a Window tab matching the targeted link already exists, focus that;
            const hadWindowToFocus = clientsArr.some((windowClient) => (windowClient.link === e.notification.data.link ? (windowClient.focus(), true) : false))
            // Otherwise, open a new tab to the applicable link and focus it.
            if (!hadWindowToFocus) clients.openWindow(e.notification.data.link).then((windowClient) => (windowClient ? windowClient.focus() : null))
        })
    )
})

const messaging = firebase.messaging()
messaging.onBackgroundMessage((payload) => {

    // if(payload?.data?.tnotification){
    //     ApiService.notification.next(Number(payload?.data?.tnotification))
    // }
    console.log('Background Message:', payload)
})
