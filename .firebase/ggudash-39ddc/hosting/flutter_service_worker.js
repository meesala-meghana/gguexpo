'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e9db9eaa6eb1d1f368fa816736dfb655",
"assets/AssetManifest.bin.json": "cdbdb973e1c7d0ab2e03935503e9056b",
"assets/AssetManifest.json": "3232b3cf1964ca5b896a3a667c24d068",
"assets/assets/icons/back.png": "4d0b49ab65390be689f467e0ded7fd8d",
"assets/assets/icons/bot.png": "e938326fbd8616d693ebef1244f309a9",
"assets/assets/icons/certificate.png": "127e2acd1f7f8b91318b47d877fd03bd",
"assets/assets/icons/customer-service.png": "8e43588d3d3c4f757d971ed39d9589fd",
"assets/assets/icons/dashboard.png": "8c911c1105507a6ac285189a40a06d43",
"assets/assets/icons/departmen.png": "81a251065063d82e08fc03ae214678d6",
"assets/assets/icons/education.png": "0c7d5b0eb68242a54ad85c4f39db7b2e",
"assets/assets/icons/gallery.png": "d6970391f68d00ae34116d60b6457e92",
"assets/assets/icons/graduation.png": "dbeae653ac2739335bcb32c01a9929e7",
"assets/assets/icons/hiring.png": "2666f22245319b5ca687bb1eac7ef9c4",
"assets/assets/icons/home-page.png": "682998766726abb5d92780e7b7d77ba0",
"assets/assets/icons/menu.png": "2ce8b9dd11b87677813fb9d54b438851",
"assets/assets/icons/school.png": "a747c669400d45931ea9347bf6b8385e",
"assets/assets/icons/search.png": "30dcd67b885a6a4eec8ad26fd207a1f7",
"assets/assets/icons/send-message.png": "734586591d0777d67140478056c4faa1",
"assets/assets/icons/vkicon.png": "5008f3eb8df19a2a0518ca822a02b3b7",
"assets/assets/image/accenture.jpg": "0adc2e1713a13b32746d802b5ecd68ab",
"assets/assets/image/allu.png": "014123a2e77ef07d6f9ea19a4eab561d",
"assets/assets/image/anasuuya.png": "56176f4628eac7309717841a21e4d1f6",
"assets/assets/image/ASSOCHAM.png": "c22fb954a04110b4de53e47fd8bd5f17",
"assets/assets/image/bhu1.png": "38bce0d71cf006af9007cc043aba061b",
"assets/assets/image/bonfigoli.jpg": "14409d06c2a8c01fe7f1ef2f51fbceba",
"assets/assets/image/buggy.jpg": "73bc6786f14fc58b72a7fd705d4c0bda",
"assets/assets/image/Building1.png": "1fd239447e5601d51ffb971c354b65e0",
"assets/assets/image/bus.jpg": "995b2a3e559175ce9b73a2d74c37054d",
"assets/assets/image/bus2.jpg": "0c6bb6b0d4c57a8524f07ff3505c681f",
"assets/assets/image/canteen2.png": "f91d52349c71d2d074aaec461bbf4825",
"assets/assets/image/capgemini.jpg": "d0318c942088d8e1346d3dd940caf4bc",
"assets/assets/image/cl.jpg": "9befb079014c4acf4f890e68cda60e96",
"assets/assets/image/club.jpeg": "c04a2340edae8e940621eaf5fe08fdd1",
"assets/assets/image/cognizant.jpg": "93884caefd3b66540503fb408c4edafe",
"assets/assets/image/cycle2.jpg": "7b34bca88a3f323d036abc2fc5a8290d",
"assets/assets/image/del.png": "892257e6daa4d317b990a5433721a0ce",
"assets/assets/image/evcm.png": "29fbad1781b462d2d78b21af95776794",
"assets/assets/image/eve10.png": "57962a195f30830511bddb64f7e7ceec",
"assets/assets/image/eve11.png": "da685209878113899da6ee0ef30c0e4d",
"assets/assets/image/eve12.png": "48951b11f6bdea85f91892954ca76f62",
"assets/assets/image/eve13.png": "7f34891a883ee350c0c9d5e2210c67d2",
"assets/assets/image/eve14.png": "f60bd74920eb9ecce9491e9b8a63f10a",
"assets/assets/image/eve8.png": "e7054a0256f2dc70fb76848ef46e2a8b",
"assets/assets/image/eve9.png": "4a065b256f704fbcd5e94551454c3f41",
"assets/assets/image/Event2.png": "cccc883e324091af80a47b2c21266427",
"assets/assets/image/fc1.png": "8a4fd656f63e57a5fbf96d2116187c1b",
"assets/assets/image/fc2.png": "db6bd04543cc1b626567d21013f16438",
"assets/assets/image/fc3.png": "908dfe364f46d742daf36fe987f1dfb9",
"assets/assets/image/fc4.png": "4d7fde186bd8e80634a3ad64177a1b6f",
"assets/assets/image/gc.jpg": "f7a812d3dc16afc7b30554f4d9712b79",
"assets/assets/image/gd.webp": "650c1faeeec10b06f2b7965ce1369080",
"assets/assets/image/gd2.png": "2a1790169f2bd4772c94219fcab8765b",
"assets/assets/image/gd3.png": "ad518bb11a554bb94e1301883dd0c056",
"assets/assets/image/gec.jpg": "a7305eb2e64aeb8ae97b13d46b40c8da",
"assets/assets/image/gec1.jpg": "08f4f3ce5379e83cc00343f5b9d2856f",
"assets/assets/image/gec2.png": "54c020e7ff6a213379d03c084bde63a3",
"assets/assets/image/gec4.jpg": "d435eedcca150dad09d35ff714f5f85b",
"assets/assets/image/geclib.jpg": "7acb57d3c67c43bb4ac1eaac4d181266",
"assets/assets/image/ggu%2520college.jpg": "2bcac624e46d2b5caa37308b7927ea89",
"assets/assets/image/GGU-popup.jpg": "e9d48b3dbe2ecca653ccb23d3e22bcbd",
"assets/assets/image/ggu.jpeg": "33eb03f1430801c67968365a7c202374",
"assets/assets/image/ggu1-logo.png": "d3ccc7b41d00a306d32be7196f5d0894",
"assets/assets/image/ggu2.png": "189c595bd7dc871e2e50f8777b150917",
"assets/assets/image/ggu4.jpg": "13592f04f3281199e34086a4c8641f21",
"assets/assets/image/ggu5.jpeg": "a615b7344abcd04f311dff6fa6a0032e",
"assets/assets/image/gguf.jpg": "c82ff3926f9612af262541572b14be96",
"assets/assets/image/ggulib.png": "24e7e2e54b0234008a10f35d760dfd9e",
"assets/assets/image/ggut.jpeg": "3cba96dce9e4a649fc2d56dd1766a7e1",
"assets/assets/image/gguv1.png": "e2e15d6e5c7d76ef990fc861b7681dbb",
"assets/assets/image/gguv6.jpeg": "bff3bc1e95e725431579569e5a1390c1",
"assets/assets/image/gpc3.jpg": "51b139d26f74eb75a0739301a1478994",
"assets/assets/image/grk2.jpeg": "8b3d3e5666b6d652e84f4eefadc5a476",
"assets/assets/image/ground.png": "49189363023eaffe6bbc2f030135ec39",
"assets/assets/image/gsp2.jpg": "a3ddd6d2060ab5fd8e8671701bbd1c62",
"assets/assets/image/gv.jpg": "95b5b1869ec127bb6e7be803a9c48b19",
"assets/assets/image/gvlogo.png": "4e87a424b854ad12819af11f361896f8",
"assets/assets/image/hos.jpeg": "7650a6b5e85b77b3b73a163dff3a699a",
"assets/assets/image/hostal2.png": "b5e7fa0b672959ab1d19b6aa9950177a",
"assets/assets/image/hostal3.png": "96d3a20395af57406cdc80ffd0a31e01",
"assets/assets/image/ibmggu.jpg": "e6abb9d8c6a1043ec8805e7a67ddf8f6",
"assets/assets/image/India-Today.png": "19813738dc46ed966074c82359754e8d",
"assets/assets/image/infosys.jpg": "4f44133159b0d608c3cf353993bcafc7",
"assets/assets/image/lab.jpeg": "66682cdf553c1d48aee54e10db6e7790",
"assets/assets/image/lad2.jpg": "2572b43fede6c55625803a88238c0ca2",
"assets/assets/image/life.jpg": "2fefb6d5c98e6763a32c87a908dc8339",
"assets/assets/image/mca.png": "ed1fff5901752232dda626c101d8d237",
"assets/assets/image/mca2.png": "06d9b1026793d1cb02147115aa95eb94",
"assets/assets/image/mca3.jpeg": "b43a43552441f9d1fa081a2f7473d7c3",
"assets/assets/image/meme.png": "04eac63937f7d5b86434285687b68a86",
"assets/assets/image/mes1.png": "649d2ea000edb2a563affd13b9539a1c",
"assets/assets/image/mev.jpg": "4c45c1ca1700350bc9e63f63ad3b98e8",
"assets/assets/image/mlab.png": "2b0cdbe4df7d7d474f1e25a59330d4dc",
"assets/assets/image/NAAC-A.png": "9417529115cc352e2d33d267ec7717d1",
"assets/assets/image/niti-aayog.png": "b42d29d27461f8e02c9b9c759fa86842",
"assets/assets/image/otpg.png": "87f4e2b79cc3582d8ac8510998f037e5",
"assets/assets/image/overall.png": "967f2f88e7c256e43640bd52a87ac7a6",
"assets/assets/image/pp.png": "1fd239447e5601d51ffb971c354b65e0",
"assets/assets/image/ps1.png": "131a5bf36500fc44204e5c5365eb450d",
"assets/assets/image/rk.png": "4c8940055851d2fccf622a523d324d89",
"assets/assets/image/room.jpeg": "744123e71e2ffbb64a5ae30571c4115e",
"assets/assets/image/rtg.png": "10d7ddfd23cac25a4f068bd7c41c19d7",
"assets/assets/image/rtulogo.png": "3dfa24e46eb68e5ead8b0fb94a1cd1f8",
"assets/assets/image/se.png": "19aa5f6b9e2b5c66e6f5376a11ad9e21",
"assets/assets/image/semh.jpeg": "2ee078870ab4168f0a30c09b4da18c00",
"assets/assets/image/sev.jpg": "611f20eec62e5245a777d5c8abd06a57",
"assets/assets/image/sflogo.png": "0aa69a0bd4b0d4b4049da98818a46478",
"assets/assets/image/sfu.png": "e2f71316f75e70cbb09e3584f01bc68e",
"assets/assets/image/singers.png": "95f89fee808fda9f0bc4109dfd870496",
"assets/assets/image/sp.png": "e6f5bce72557663485ef907a8a549874",
"assets/assets/image/sport2.jpeg": "f95e84fa755d8cd1eddb4b3d9710be8d",
"assets/assets/image/spv.jpg": "7254ecf1e01d8bda1046be1966734aec",
"assets/assets/image/stc.jpg": "4dbad5802174ec6ecd915c7223864c30",
"assets/assets/image/stl.png": "648b48c45279d60a43a6a4d94bce5c61",
"assets/assets/image/tcs3.jpg": "a71857b6580161f64294fd722a983e2f",
"assets/assets/image/Times-Business-Award.png": "2c732f4cd069812a4159a95abb573ced",
"assets/assets/image/TM.png": "cacb81ec75d77045be02542bc23e824a",
"assets/assets/image/tw2.png": "bba25ef112c2f09ce025884320e16955",
"assets/assets/image/uc.png": "6747b40535967dc13a43928dda423d50",
"assets/assets/image/uclogo.png": "57d236d9d84030599e6130e313495bbb",
"assets/assets/image/virtusa.jpg": "44fdd905181212e193db0f0dbaddffb6",
"assets/assets/image/vke.jpg": "adc55ea89d315901532628a4928bd699",
"assets/assets/image/Wipro.jpg": "2c236000be4bd7be0fba793e9ed832e2",
"assets/assets/video/gguw.mp4": "f90e5c4b399fcaa76ba42383a371db88",
"assets/FontManifest.json": "c024365fcc1bda7acf47bd9c77aa0e0f",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"assets/NOTICES": "04a489230970fe16dd543f0640816b49",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "b93248a553f9e8bc17f1065929d5934b",
"assets/packages/ficonsax/fonts/IconsaxBold.ttf": "aa5cee877f4bcb87116d460979c15f6f",
"assets/packages/ficonsax/fonts/IconsaxBulk.ttf": "94290d2a9bc744f091c49b9f79e1a783",
"assets/packages/ficonsax/fonts/IconsaxOutline.ttf": "9f6c26b1c8baebb1192fb5e00b9331f5",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "4769f3245a24c1fa9965f113ea85ec2a",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "3ca5dc7621921b901d513cc1ce23788c",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "a2eb084b706ab40c90610942d98886ec",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "867d15540d09106a65fd18e4e83408b3",
"canvaskit/canvaskit.wasm": "5070b29729807b44a517ff8ecdb9e31c",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "56b8de673e91c6624dc16cd0f1f9a838",
"canvaskit/chromium/canvaskit.wasm": "49702d666184f2ea01f8ed6f3cbc2111",
"canvaskit/skwasm.js": "37fdb662bbaa915adeee8461576d69d7",
"canvaskit/skwasm.js.symbols": "021707ff64ac37e2c81850adca34e06f",
"canvaskit/skwasm.wasm": "f821008e63e8b0223476af8e7b5e7df7",
"canvaskit/skwasm_heavy.js": "f5c1413d222bc68856296fc97ac9fec0",
"canvaskit/skwasm_heavy.js.symbols": "4c6915a46a80eab1f5d7d6d435c117ad",
"canvaskit/skwasm_heavy.wasm": "1e8e650beee57cf019dc8aef15f587c4",
"favicon.png": "49d92bcc28428b77c5e535ffd70aae52",
"flutter.js": "baab3b6ad5e74e3f0d43d96274f5fba9",
"flutter_bootstrap.js": "ebe192a52910924568fe506757a64dce",
"gguapp.zip": "dfb511a64c75007816031c22a79376e5",
"icons/apple-touch-icon.png": "25d753e743f1c58bfb250ba1c4651eff",
"icons/favicon.ico": "840e185761d91eda80dfd06d375f355b",
"icons/icon-192-maskable.png": "6ae1888d287cf86d95dced67d63961f5",
"icons/Icon-192.png": "b15ca55eff9a11506af93210eb759939",
"icons/icon-512-maskable.png": "0fce80da30f09fb2b1ee33c1a6a72987",
"icons/Icon-512.png": "754c4629c3e808c5d198355dbe098a30",
"icons/Icon-maskable-192.png": "0afb70feee99ea8c835f8ccece4c3ca6",
"icons/Icon-maskable-512.png": "91b68dc42866a6146566b713d31cab4c",
"index.html": "8d643ecb1c571a7a9d1d1724bf82e29a",
"/": "8d643ecb1c571a7a9d1d1724bf82e29a",
"main.dart.js": "6618cccd4ff73a4dc22a10ca3ea5d751",
"manifest.json": "57f5e69a25b5e97b3af35227fc3b67ec",
"version.json": "72e9ba90c677ed61458dcecd17a0662c"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
