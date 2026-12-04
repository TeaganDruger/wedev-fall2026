let NZ = 0;
let MA = 0;
let IC = 0;
let PA = 0;
let RA = 0;
let TO = 0;
let AC = 0;
let IB = 0;
let GT = 0;
const NZmusic = new Audio("NZ.mp3");
const MAmusic = new Audio("MA.mp3");
const ICmusic = new Audio("IC.mp3");
const PAmusic = new Audio("PA.mp3");
const RAmusic = new Audio("RA.mp3");
const TOmusic = new Audio("TO.mp3");
const ACmusic = new Audio("AC.mp3");
const IBmusic = new Audio("IB.mp3");
const GTmusic = new Audio("GT.mp3");


// let display = document.getElementById("display");
// let header = document.getElementById("header");

function getResults() {
	let natureWalk = document.getElementById('natureWalk');
	if(natureWalk.checked) { // if filled in
		IC = IC + 1;
		MA = MA + 1;
		//console.log("The user chose html"); //instead of logging, we will be adding a value to a score ex: pigeonScore = pigeonScore + 1; at end figure out biggest score
	}

	let climbing = document.getElementById('climbing');
	if(climbing.checked) {
		NZ = NZ + 1;
		PA = PA + 1;
	}
	let paraglide = document.getElementById('paraglide');
	if(paraglide.checked) {
		NZ = NZ + 1;
	}
	let medium = document.getElementById('medium-level');
	if(medium.checked) {
		NZ = NZ + 1;
		IC = IC + 1;
		PA = PA + 1;
	}
	let microscopic = document.getElementById('microscopic');
	if(microscopic.checked) {
		RA = RA + 1;
	}
	let macroscopic = document.getElementById('macroscopic');
	if(macroscopic.checked) {
		PA = PA + 1;
		MA = MA + 1;
	}
	let scenery = document.getElementById('scenery');
	if(scenery.checked) {
		AC = AC + 1;
	}
	let universe = document.getElementById('universe');
	if(universe.checked) {
		NZ = NZ + 1;
		PA = PA + 1;
	}
	let sleep = document.getElementById('sleep');
	if(sleep.checked) {
		IC = IC + 1;
		GT = GT + 1;
	}
	let friend = document.getElementById('friend');
	if(friend.checked) {
		IB = IB + 2;
	}
	let videogame = document.getElementById('videogame');
	if(videogame.checked) {
		TO = TO + 1;
	}
	let gym = document.getElementById('gym');
	if(gym.checked) {
		MA = MA + 1;
	}
	let beach = document.getElementById('beach');
	if(beach.checked) {
		MA = MA + 1;
		GT = GT + 1;
		RA = RA + 1;
	}
	let mountain = document.getElementById('mountain');
	if(mountain.checked) {
		AC = AC + 1;
		PA = PA + 1;
	}
	let both = document.getElementById('both');
	if(both.checked) {
		NZ = NZ + 1;
	}
	let neither = document.getElementById('neither');
	if(neither.checked) {
		TO = TO + 1;
		AC = AC + 1;
	}
	let car = document.getElementById('car');
	if(car.checked) {
		NZ = NZ + 1;
	}
	let walk = document.getElementById('walk');
	if(walk.checked) {
		GT = GT + 1;
	}
	let boat = document.getElementById('boat');
	if(boat.checked) {
		MA = MA + 1;
		RA = RA + 2;
		IB = IB + 1;
	}
	let train = document.getElementById('train');
	if(train.checked) {
		AC = AC + 1;
	}
	let touristy = document.getElementById('touristy');
	if(touristy.checked) {
		PA = PA + 1;
		RA = RA + 1;
	}
	let boredom = document.getElementById('boredom');
	if(boredom.checked) {
		IC = IC + 1;
	}
	let wakingUp = document.getElementById('wakingUp');
	if(wakingUp.checked) {
		GT = GT + 1;
	}
	let wifi = document.getElementById('wifi');
	if(wifi.checked) {
		TO = TO + 1;
	}
	let bookTrip = document.getElementById('bookTrip');
	if(bookTrip.checked) {
		IB = IB + 1;
		RA = RA + 1;
	}
	let hotel = document.getElementById('hotel');
	if(hotel.checked) {
		AC = AC + 1;
		IB = IB + 1;
	}
	let food = document.getElementById('food');
	if(food.checked) {
		TO = TO + 1;
	}
	let anotherTrip = document.getElementById('anotherTrip');
	if(anotherTrip.checked) {
		RA = RA + 1;
		IC = IC + 1;
	}
	let seafood = document.getElementById('seafood');
	if(seafood.checked) {
		MA = MA + 1;
	}
	let street = document.getElementById('street');
	if(street.checked) {
		AC = AC + 1;
	}
	let fancy = document.getElementById('fancy');
	if(fancy.checked) {
		TO = TO + 1;
		IB = IB + 1;
	}
	let homeCooked = document.getElementById('homeCooked');
	if(homeCooked.checked) {
		GT = GT + 1;
	}



	if(NZ > MA && NZ > IC && NZ > PA && NZ > RA && NZ > TO && NZ > AC && NZ > IB && NZ > GT){
		document.getElementById("result").textContent = "The Adventure Seeker";//print here
		document.getElementById("image").src = "https://www.travelandleisure.com/thmb/k6P4-qJ4loP9DkUDHAu5WxNNiI8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/TAL--new-zealand-MSTGORGCNTRY0524-60b4b6e4ba6249d2afef5c9e35d38ba8.jpg"; // in wuotes u timage adress
		document.getElementById("display").style.backgroundColor = "#8c9dbc";
		document.getElementById("header").textContent = "New Zealand 🇳🇿";
		document.getElementById("description").textContent = "Hiking, bungee jumping, kayaking, glaciers, mountains, and ridiculously beautiful scenery.";
		NZmusic.play();
	} else if(MA > NZ && MA > IC && MA > PA && MA > RA && MA > TO && MA > AC && MA > IB && MA > GT){
		document.getElementById("result").textContent = "The Deep Sea Explorer";//print here
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKwjBhmX_B-WwnJbRb8-WhP2byMGcR8KzdmVOHCj6riECuH8AIKqet1Is&s=10";
		document.getElementById("display").style.backgroundColor = "#90cfc6";
		document.getElementById("header").textContent = "The Maldives 🇲🇻";
		document.getElementById("description").textContent = "Spend a week aboard a scuba liveaboard, diving 2-3 times a day, swimming with manta rays and whale sharks, and exploring colorful coral reefs in the middle of the Indian Ocean.";
		MAmusic.play();
	} else if(IC > NZ && IC > MA && IC > PA && IC > RA && IC > TO && IC > AC && IC > IB && IC > GT){
		document.getElementById("result").textContent = "The Hot Springs & Wellness Escape";//print here
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqYskDXg9IvFym_qb1ExC6Jwf-SX6yvWh3ZafUn1hibRtCxxiQ9wzw7EDP&s=10";
		document.getElementById("display").style.backgroundColor = "#cbe8ff";
		document.getElementById("header").textContent = "Iceland 🇮🇸";
		document.getElementById("description").textContent = "Soak in geothermal hot springs, chase the Northern Lights, explore waterfalls and volcanic landscapes, and unwind in cozy cabins, saunas, and spas.";
		ICmusic.play();
	} else if(PA > NZ && PA > MA && PA > IC && PA > RA && PA > TO && PA > AC && PA > IB && PA > GT){
    	document.getElementById("result").textContent = "The Wilderness Explorer";
		document.getElementById("image").src = "https://cms.montblanctreks.com/media/pages/blog/the-best-time-to-trek-patagonia-a-seasonal-guide/9af3107595-1700147049/hero-550x800-crop.jpg";
		document.getElementById("display").style.backgroundColor = "#84a37f";
		document.getElementById("header").textContent = "Patagonia 🇦🇷🇨🇱";
		document.getElementById("description").textContent = "Explore remote landscapes, glaciers, and wildlife on multi-day hikes through some of the world's most spectacular and untouched wilderness.";
		PAmusic.play();
	} else if(RA > NZ && RA > MA && RA > IC && RA > PA && RA > TO && RA > AC && RA > IB && RA > GT){
   		document.getElementById("result").textContent = "The Underwater Explorer";
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu0N29QPblMRYia3s6HKwWz3BiBWfzy1JemBIjSJgHJ7vuWdtmS1yW3iQh&s=10";
		document.getElementById("display").style.backgroundColor = "#b4daac";
		document.getElementById("header").textContent = " Raja Ampat 🇮🇩";
		document.getElementById("description").textContent = "Spend a week aboard a scuba liveaboard exploring some of the world's most biodiverse reefs, hunting for tiny, bizarre marine creatures, and relaxing among stunning tropical islands.";
		RAmusic.play();
	} else if(TO > NZ && TO > MA && TO > IC && TO > PA && TO > RA && TO > AC && TO > IB && TO > GT){
    	document.getElementById("result").textContent = "The Culture Enthusiast";
		document.getElementById("image").src = "https://www.advantour.com/img/japan/images/tokyo.jpg";
		document.getElementById("display").style.backgroundColor = "#ffcbef";
		document.getElementById("header").textContent = " Tokyo 🇯🇵";
		document.getElementById("description").textContent = "Dive into incredible food, cutting-edge technology, anime, shopping, ancient temples, quirky neighborhoods, and the nonstop energy of one of the world's most exciting cities.";
		TOmusic.play();
	} else if(AC > NZ && AC > MA && AC > IC && AC > PA && AC > RA && AC > TO && AC > IB && AC > GT){
    	document.getElementById("result").textContent = "The La Dolce Vita Lover";
		document.getElementById("image").src = "https://rtwin30days.com/wp-content/uploads/2025/06/Amalfi-Coast-Italy-on-a-Budget.jpg";
		document.getElementById("display").style.backgroundColor = "#dca19b";
		document.getElementById("header").textContent = "Amalfi Coast 🇮🇹";
		document.getElementById("description").textContent = "Wander gorgeous coastal towns, eat endless pasta, shop, cruise along the Mediterranean, sip Aperol Spritzes, and embrace the art of doing absolutely nothing.";
		ACmusic.play();
	} else if(IB > NZ && IB > MA && IB > IC && IB > PA && IB > RA && IB > TO && IB > AC && IB > GT){
    	document.getElementById("result").textContent = "The Bohemian Beach Clubber";
		document.getElementById("image").src = "https://www.dirtydiscoradio.com/wp-content/uploads/2026/03/Best-clubs-ibiza.jpg";
		document.getElementById("display").style.backgroundColor = "#c396ce";
		document.getElementById("header").textContent = "Ibiza 🇪🇸";
		document.getElementById("description").textContent = "Spend your days exploring hidden coves, lounging at beach clubs, swimming in crystal-clear water, watching spectacular sunsets, and dancing under the stars.";
		IBmusic.play();
	} else {
		document.getElementById("result").textContent = "The Tropical Island Hopper";
		document.getElementById("image").src = "https://travelrebels.com/wp-content/uploads/2024/08/gili-eilanden-bezoeken.jpg";
		document.getElementById("display").style.backgroundColor = "#ffffcb";
		document.getElementById("header").textContent = "Gili Trawangan 🇮🇩";
		document.getElementById("description").textContent = "Beach clubs, snorkeling, turquoise water, beach bars, incredible sunsets, and basically no responsibilities.";
		GTmusic.play();
	}
	
	
	

}