// ==UserScript==
// @name                dav_Mousewheel_Zoom
// @author          	dav
// @version             1.1
// @description         dav_Mousewheel_Zoom
// ==/UserScript==

function dav_Mousewheel_Zoom() {
	try{
		function getDocument(){
			return document;
		}

		var urlbarInputBox = getDocument().querySelector(".urlbar-input-box");
		urlbarInputBox.addEventListener("wheel", wheel, false);
		
		function getActualZoom(){
			return ZoomManager.zoom;
		}

		var keysPagination = [
		 //"page"
		];
		function getParamPagination(search){
			for(var i in keysPagination){
				let value = keysPagination[i];
				if(!isNaN(search[value]))
				{
					return value;
				}
			}	
		}
		function jsonToURLEncoded(obj) {
			/*return Object.keys(obj).map(function (key) {
				return encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]);
			}).join('&');*/	
			return new URLSearchParams(obj).toString();
		}
		function goToLink(href){
			openLinkIn(href, "current", {
				allowThirdPartyFixup: true,
				targetBrowser: gBrowser.selectedBrowser,
				indicateErrorPageLoad: true,
				allowPinnedTabHostChange: true,
				disallowInheritPrincipal: true,
				allowPopups: false,
				triggeringPrincipal: Services.scriptSecurityManager.getSystemPrincipal()
			});
		}
		
		function navigateThroughtPagination(signo){
			var urlGBrowser = gBrowser.currentURI.displaySpec;
			var searchOrigin = new URL(urlGBrowser).search.substring(1);
			var search = new URLSearchParams(searchOrigin);
			search = Object.fromEntries(search); 
			
			var paramPagination = getParamPagination(search);
			if(paramPagination)
			{
				search[paramPagination] -= signo*1;
				let newSearch = jsonToURLEncoded(search) 
				let newUrlGBrowser = urlGBrowser.replace(searchOrigin, newSearch);
				goToLink(newUrlGBrowser);				
				return true;
			}
			return false;
		}
		
		function FullZoom__ensureValid(aValue) {
			// Note that undefined is a valid value for aValue that indicates a known-
			// not-to-exist value.
			if (isNaN(aValue)) {
				return 1;
			}

			if (aValue < ZoomManager.MIN) {
				return ZoomManager.MIN;
			}

			if (aValue > ZoomManager.MAX) {
				return ZoomManager.MAX;
			}

			return aValue;
		}

		function wheel(evt)
		{
			let signo = Math.sign(evt.deltaY);
			if(evt.ctrlKey || !navigateThroughtPagination(signo))
			{
				let increment = signo*-0.05;
				let newZoom = getActualZoom()+increment;
				FullZoom.setZoom(FullZoom__ensureValid(newZoom), gBrowser);
			}			
		}

	} catch(e){
		console.error("dav_Mousewheel_Zoom",e);
	}
};

setTimeout(dav_Mousewheel_Zoom, 100);
