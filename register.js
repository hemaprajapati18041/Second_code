function populateCountries() {
    const countries = [
        "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
        "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
        "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada",
        "Cape Verde", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia",
        "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador",
        "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany",
        "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland",
        "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan",
        "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
        "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali",
        "Malta", "Mauritania", "Mauritius", "Mexico", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique",
        "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea",
        "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines",
        "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent", "Samoa",
        "San Marino", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands",
        "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
        "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia",
        "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
        "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
    ];

    const countrySelect = document.getElementById("countries");
    countrySelect.innerHTML = "";

    // Add placeholder
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select Country";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    countrySelect.appendChild(defaultOption);

    countries.forEach(country => {
        const option = document.createElement("option");
        option.value = country;
        option.text = country;
        countrySelect.appendChild(option);
    });

    countrySelect.addEventListener("change", function () {
        populateStates(this.value);
    });

    // Initialize state and city placeholders
    populateStates(null);
}


function populateStates(selectedCountry) {
     const stateSelect = document.getElementById("states");
    stateSelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select State";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    stateSelect.appendChild(defaultOption);

    const countryStates = {
        "United States": [
            "California", "Texas", "Florida", "New York", "Pennsylvania",
            "Illinois", "Ohio", "Georgia", "North Carolina", "Michigan",
            "New Jersey", "Virginia", "Washington", "Arizona", "Massachusetts",
            "Tennessee", "Indiana", "Missouri", "Maryland", "Wisconsin"
        ],
        "India": [
            "Uttar Pradesh", "Maharashtra", "Bihar", "West Bengal", "Madhya Pradesh",
            "Tamil Nadu", "Rajasthan", "Karnataka", "Gujarat", "Andhra Pradesh",
            "Odisha", "Telangana", "Kerala", "Jharkhand", "Assam",
            "Punjab", "Chhattisgarh", "Haryana", "Delhi", "Jammu and Kashmir"
        ],
        "Afghanistan": [
            "Kabul",
            "Herat",
            "Nangarhar",
            "Balkh",
            "Kandahar",
            "Helmand",
            "Ghazni",
            "Badakhshan",
            "Takhar",
            "Faryab",
            "Kunduz",
            "Farah",
            "Baghlan",
            "Parwan",
            "Khost",
            "Paktia",
            "Kunar",
            "Bamyan",
            "Ghor",
            "Badghis"
        ],
        "Australia": [
            "New South Wales",
            "Victoria",
            "Queensland",
            "Western Australia",
            "South Australia",
            "Tasmania",
            "Australian Capital Territory",
            "Northern Territory"
        ],
        "Bangladesh": [
            "Dhaka Division",
            "Chittagong Division",
            "Rajshahi Division",
            "Khulna Division",
            "Barisal Division",
            "Mymensingh Division",
            "Rangpur Division",
            "Sylhet Division"
        ],
        "Pakistan": [
            "Punjab",
            "Sindh",
            "Khyber Pakhtunkhwa",
            "Balochistan",
            "Islamabad Capital Territory",
            "Azad Jammu and Kashmir",
            "Gilgit-Baltistan"
        ]
    };

    if (selectedCountry && countryStates[selectedCountry]) {
        countryStates[selectedCountry].forEach(state => {
            const option = document.createElement("option");
            option.value = state;
            option.text = state;
            stateSelect.appendChild(option);
        });
    }

    stateSelect.addEventListener("change", function () {
        populateCities(this.value);
    });

    populateCities(null);
}

function populateCities(selectedState) {
   const citySelect = document.getElementById("city");
    citySelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select City";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    citySelect.appendChild(defaultOption);
       const stateCities = {
        "Uttar Pradesh": [
            "Lucknow", "Kanpur", "Varanasi", "Agra", "Noida", "Meerut", "Ghaziabad", "Allahabad", "Gorakhpur", "Aligarh",
            "Moradabad", "Bareilly", "Jhansi", "Faizabad", "Saharanpur", "Mathura", "Rampur", "Firozabad", "Muzaffarnagar", "Sitapur"
        ],
        "Maharashtra": [
            "Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane", "Solapur", "Amravati", "Kolhapur", "Sangli",
            "Nanded", "Jalgaon", "Akola", "Latur", "Dhule", "Ahmednagar", "Chandrapur", "Parbhani", "Beed", "Satara"
        ],
        "Bihar": [
            "Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai", "Katihar", "Munger",
            "Chhapra", "Bihar Sharif", "Sasaram", "Hajipur", "Dehri", "Siwan", "Motihari", "Samastipur", "Jehanabad", "Aurangabad"
        ],
        "West Bengal": [
            "Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Bardhaman", "Malda", "Kharagpur", "Haldia", "Baharampur",
            "Jalpaiguri", "Raiganj", "Balurghat", "Bankura", "Cooch Behar", "Krishnanagar", "Tamluk", "Serampore", "Habra", "Chinsurah"
        ],
        "Madhya Pradesh": [
            "Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Ratlam", "Rewa", "Satna", "Khandwa",
            "Shivpuri", "Chhindwara", "Katni", "Bhind", "Vidisha", "Damoh", "Neemuch", "Mandsaur", "Sehore", "Betul"
        ],
        "Tamil Nadu": [
            "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Erode", "Vellore", "Tirunelveli", "Thoothukudi", "Dindigul",
            "Cuddalore", "Thanjavur", "Nagercoil", "Kanchipuram", "Karur", "Tiruppur", "Namakkal", "Hosur", "Nagapattinam", "Villupuram"
        ],
        "Rajasthan": [
            "Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner", "Alwar", "Bhilwara", "Sikar", "Pali",
            "Tonk", "Barmer", "Bharatpur", "Chittorgarh", "Jhunjhunu", "Nagaur", "Sri Ganganagar", "Hanumangarh", "Dausa", "Sawai Madhopur"
        ],
        "Karnataka": [
            "Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi", "Davanagere", "Ballari", "Tumakuru", "Shivamogga", "Raichur",
            "Bidar", "Hassan", "Udupi", "Chitradurga", "Mandya", "Bagalkot", "Chikmagalur", "Kolar", "Karwar", "Gadag"
        ],
        "Gujarat": [
            "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Junagadh", "Anand", "Nadiad",
            "Mehsana", "Navsari", "Bharuch", "Godhra", "Vapi", "Valsad", "Morbi", "Porbandar", "Amreli", "Palanpur"
        ],
        "Andhra Pradesh": [
            "Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati", "Kadapa", "Anantapur", "Eluru",
            "Ongole", "Srikakulam", "Chittoor", "Machilipatnam", "Tenali", "Hindupur", "Nandyal", "Proddatur", "Vizianagaram", "Bhimavaram"
        ],
        "Odisha": [
            "Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Baripada", "Bhadrak", "Angul",
            "Dhenkanal", "Jharsuguda", "Rayagada", "Koraput", "Kendrapara", "Phulbani", "Jajpur", "Nayagarh", "Kalahandi", "Ganjam"
        ],
        "Telangana": [
            "Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam", "Ramagundam", "Mahbubnagar", "Adilabad", "Suryapet", "Miryalaguda",
            "Nalgonda", "Zaheerabad", "Siddipet", "Bodhan", "Jagtial", "Mancherial", "Kothagudem", "Vikarabad", "Kamareddy", "Medak"
        ],
        "Kerala": [
            "Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Alappuzha", "Palakkad", "Malappuram", "Kannur", "Kottayam",
            "Pathanamthitta", "Kasargod", "Idukki", "Wayanad", "Varkala", "Chengannur", "Nedumangad", "Punalur", "Muvattupuzha", "Perinthalmanna"
        ],
        "Jharkhand": [
            "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh", "Giridih", "Ramgarh", "Chaibasa", "Dumka",
            "Palamu", "Lohardaga", "Latehar", "Godda", "Simdega", "Chatra", "Sahibganj", "Pakur", "Koderma", "Garhwa"
        ],
        "Assam": [
            "Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Karimganj", "Goalpara",
            "Dhemaji", "Lakhimpur", "Sivasagar", "Barpeta", "Morigaon", "Kokrajhar", "Diphu", "Hailakandi", "Nalbari", "Udalguri"
        ],
        "Punjab": [
            "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Hoshiarpur", "Pathankot", "Moga", "Firozpur",
            "Barnala", "Sangrur", "Tarn Taran", "Gurdaspur", "Kapurthala", "Malerkotla", "Fazilka", "Faridkot", "Rupnagar", "Abohar"
        ],
        "Chhattisgarh": [
            "Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon", "Jagdalpur", "Raigarh", "Ambikapur", "Dhamtari",
            "Kanker", "Mahasamund", "Bemetara", "Kawardha", "Durgukondal", "Surguja", "Jashpur", "Balod", "Bijapur", "Sukma"
        ],
        "Haryana": [
            "Faridabad", "Gurgaon", "Panipat", "Ambala", "Yamunanagar", "Hisar", "Karnal", "Rohtak", "Sonipat", "Panchkula",
            "Bhiwani", "Rewari", "Bahadurgarh", "Sirsa", "Kaithal", "Jhajjar", "Jind", "Kurukshetra", "Palwal", "Fatehabad"
        ],
        "Delhi": [
            "New Delhi", "Dwarka", "Rohini", "Saket", "Lajpat Nagar", "Connaught Place", "Karol Bagh", "Vasant Kunj", "Mayur Vihar", "Pitampura",
            "Rajouri Garden", "Laxmi Nagar", "Chandni Chowk", "Okhla", "Janakpuri", "Sarita Vihar", "Nehru Place", "Ashok Vihar", "Greater Kailash", "Shahdara"
        ],
        "Jammu and Kashmir": [
            "Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur", "Kathua", "Rajouri", "Pulwama", "Kupwara", "Budgam",
            "Poonch", "Kulgam", "Bandipora", "Ganderbal", "Shopian", "Reasi", "Samba", "Doda", "Ramban", "Kishtwar"
        ]
    };

     if (selectedState && stateCities[selectedState]) {
        stateCities[selectedState].forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            option.text = city;
            citySelect.appendChild(option);
        });
    }
}


// Populate countries when page loads
window.onload = populateCountries;


// for password and confirmpassword check
const passwordInput = document.getElementById("password");
const cpasswordInput = document.getElementById("cpassword");
const cpasswordErr = document.getElementById("cpasswordErr");

// Toggle Password Visibility
const togglePassword = document.getElementById("togglePassword");
togglePassword.addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    this.classList.toggle("fa-eye-slash");
});

const toggleCPassword = document.getElementById("toggleCPassword");
toggleCPassword.addEventListener("click", function () {
    const type = cpasswordInput.getAttribute("type") === "password" ? "text" : "password";
    cpasswordInput.setAttribute("type", type);
    this.classList.toggle("fa-eye-slash");
});

// Password match validation
cpasswordInput.addEventListener("input", () => {
    if (passwordInput.value !== cpasswordInput.value) {
        cpasswordErr.textContent = "Passwords do not match.";
    } else {
        cpasswordErr.textContent = "";
    }
});


function printError(id,msq){
    document.getElementById(id).innerHTML=msq;
}

function validateRegisterForm() {
    var fname = document.registerForm.fname.value;
    var mname = document.registerForm.mname.value;
    var lname = document.registerForm.lname.value;
    var email = document.registerForm.email.value;
    var mobile = document.registerForm.mobile.value;
    var password = document.registerForm.password.value;
    var cfpassword = document.registerForm.cfpassword.value;
    var address = document.registerForm.address.value;
    var country = document.registerForm.country.value;
    var state = document.registerForm.state.value;
    var city = document.registerForm.city.value;

    var fnameErr = lnameErr = emailErr = mobileErr = passwordErr = cfpasswordErr = addressErr = countryErr = stateErr = cityErr = true;

    // First Name
    if(fname == ""){
        printError("fnameErr","Please Enter your fname here");
    }
    else{
        var regex = /^[a-zA-Z\s]+$/;
        if(regex.test(fname) === false){
            printError("fnameErr","Please enter a valid fname here");
        } else {
            printError("fnameErr","");
            fnameErr = false;
        }
    }

    // Last Name
    if(lname == ""){
        printError("lnameErr","Please Enter your lname here");
    }
    else{
        var regex = /^[a-zA-Z\s]+$/;
        if(regex.test(lname) === false){
            printError("lnameErr","Please enter a valid lname here");
        } else {
            printError("lnameErr","");
            lnameErr = false;
        }
    }

    // Email
    if(email == ""){
        printError("emailErr","Please Enter your email here");
    }
    else{
        var regex = /^\S+@\S+\.\S+$/;
        if(regex.test(email) === false){
            printError("emailErr","Please enter a valid email here");
        } else {
            printError("emailErr","");
            emailErr = false;
        }
    }

    // Mobile
    if(mobile == ""){
        printError("mobileErr","Please Enter your mobile here");
    }
    else{
        var regex = /^[1-9]\d{9}$/;
        if(regex.test(mobile) === false){
            printError("mobileErr","Please enter a valid mobile here");
        } else {
            printError("mobileErr","");
            mobileErr = false;
        }
    }

    // Password
    if(password == ""){
        printError("passwordErr","Please enter your password");
    } else {
        printError("passwordErr","");
        passwordErr = false;
    }

    // Confirm Password + Match Check
    if(cfpassword == ""){
        printError("cfpasswordErr","Please enter your confirm password");
    } else if (password !== cfpassword) {
        printError("cfpasswordErr","Passwords do not match.");
    } else {
        printError("cfpasswordErr","");
        cfpasswordErr = false;
    }

    // Address
    if(address == ""){
        printError("addressErr","Please enter your address");
    } else {
        printError("addressErr","");
        addressErr = false;
    }

    // Country
    if(country == ""){
        printError("countryErr","Please select your country");
    } else {
        printError("countryErr","");
        countryErr = false;
    }

    // State
    if(state == ""){
        printError("stateErr","Please select your state");
    } else {
        printError("stateErr","");
        stateErr = false;
    }

    // City
    if(city == ""){
        printError("cityErr","Please select your city");
    } else {
        printError("cityErr","");
        cityErr = false;
    }

    // Final Check
    if((fnameErr || lnameErr || emailErr || mobileErr || passwordErr || cfpasswordErr || addressErr || countryErr || stateErr || cityErr) === true){
        return false; //  Don't submit
    } else {
        alert("Register Successfully"); //  You can remove this if redirecting
        return true; //  Allow form to submit
    }
}

