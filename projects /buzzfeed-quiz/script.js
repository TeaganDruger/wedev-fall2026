let NZ = 0;
let MA = 0;
let IC = 0;
let PA = 0;
let RA = 0;
let TO = 0;
let AC = 0;
let IB = 0;
let GT = 0;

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
		document.getElementById("result").textContent = "your dream trip is new zealand";//print here
		document.getElementById("image").src = "https://www.travelandleisure.com/thmb/k6P4-qJ4loP9DkUDHAu5WxNNiI8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/TAL--new-zealand-MSTGORGCNTRY0524-60b4b6e4ba6249d2afef5c9e35d38ba8.jpg"; // in wuotes u timage adress
	} else if(MA > NZ && MA > IC && MA > PA && MA > RA && MA > TO && MA > AC && MA > IB && MA > GT){
		document.getElementById("result").textContent = "your dream trip is the maldives";//print here
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKwjBhmX_B-WwnJbRb8-WhP2byMGcR8KzdmVOHCj6riECuH8AIKqet1Is&s=10";
	} else if(IC > NZ && IC > MA && IC > PA && IC > RA && IC > TO && IC > AC && IC > IB && IC > GT){
		document.getElementById("result").textContent = "your dream trip is iceland";//print here
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqYskDXg9IvFym_qb1ExC6Jwf-SX6yvWh3ZafUn1hibRtCxxiQ9wzw7EDP&s=10";
	} else if(PA > NZ && PA > MA && PA > IC && PA > RA && PA > TO && PA > AC && PA > IB && PA > GT){
    	document.getElementById("result").textContent = "your dream trip is patagonia";
		document.getElementById("image").src = "https://cms.montblanctreks.com/media/pages/blog/the-best-time-to-trek-patagonia-a-seasonal-guide/9af3107595-1700147049/hero-550x800-crop.jpg";
	} else if(RA > NZ && RA > MA && RA > IC && RA > PA && RA > TO && RA > AC && RA > IB && RA > GT){
   		document.getElementById("result").textContent = "your dream trip is raja ampat";
		document.getElementById("image").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu0N29QPblMRYia3s6HKwWz3BiBWfzy1JemBIjSJgHJ7vuWdtmS1yW3iQh&s=10";
	} else if(TO > NZ && TO > MA && TO > IC && TO > PA && TO > RA && TO > AC && TO > IB && TO > GT){
    	document.getElementById("result").textContent = "your dream trip is tokyo";
		document.getElementById("image").src = "linkadress";
	} else if(AC > NZ && AC > MA && AC > IC && AC > PA && AC > RA && AC > TO && AC > IB && AC > GT){
    	document.getElementById("result").textContent = "your dream trip is almafi coast";
		document.getElementById("image").src = "linkadress";
	} else if(IB > NZ && IB > MA && IB > IC && IB > PA && IB > RA && IB > TO && IB > AC && IB > GT){
    	document.getElementById("result").textContent = "your dream trip is ibiza";
		document.getElementById("image").src = "linkadress";
	} else {
		document.getElementById("result").textContent = "your dream trip is Gili T";
		document.getElementById("image").src = "linkadress";
	}
	
	
	

}