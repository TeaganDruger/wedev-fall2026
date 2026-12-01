let NZ = 0;
let MA = 0;
let IC = 0;
let PA = 0;
let RA = 0;
let TO = 0;
let AC = 0;
let IB = 0;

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
	if(NZ > MA && NZ > IC && NZ > PA && NZ > RA && NZ > TO && NZ > AC && NZ > IB){
		//print here
	}
}