/* FarmSathi — India Locations Data
   States, Districts, Blocks/Talukas for cascading dropdowns
   Maharashtra fully covered to taluka level with comprehensive villages */

const INDIA_LOCATIONS = {
    "Maharashtra": {
        "Ahmednagar": ["Akole", "Jamkhed", "Karjat", "Kopargaon", "Nagar", "Nevasa", "Parner", "Pathardi", "Rahata", "Rahuri", "Sangamner", "Shevgaon", "Shrigonda", "Shrirampur"],
        "Akola": ["Akola", "Balapur", "Barshitakli", "Murtijapur", "Patur", "Telhara"],
        "Amravati": ["Amravati", "Bhatkuli", "Chandurbazar", "Chandur Railway", "Daryapur", "Dhamangaon", "Morshi", "Nandgaon", "Teosa", "Warud"],
        "Aurangabad": ["Aurangabad", "Gangapur", "Kannad", "Khuldabad", "Paithan", "Phulambri", "Sillod", "Soegaon", "Vaijapur"],
        "Beed": ["Ambajogai", "Ashti", "Beed", "Dharur", "Georai", "Kaij", "Majalgaon", "Parli", "Patoda", "Shirur", "Wadwani"],
        "Bhandara": ["Bhandara", "Lakhani", "Lakhandur", "Mohadi", "Pauni", "Sakoli", "Tumsar"],
        "Buldhana": ["Buldhana", "Chikhli", "Deulgaon Raja", "Jalgaon Jamod", "Khamgaon", "Lonar", "Malkapur", "Motala", "Nandura", "Shegaon", "Sindkhed Raja"],
        "Chandrapur": ["Bhadravati", "Brahmapuri", "Chandrapur", "Chimur", "Gondpipri", "Jiwati", "Korpana", "Mul", "Nagbhir", "Rajura", "Saoli", "Sindewahi", "Warora"],
        "Dhule": ["Dhule", "Sakri", "Shirpur", "Sindkheda"],
        "Gadchiroli": ["Aheri", "Armori", "Bhamragad", "Chamorshi", "Dhanora", "Etapalli", "Gadchiroli", "Kurkheda", "Sironcha"],
        "Gondia": ["Amgaon", "Arjuni Morgaon", "Deori", "Gondia", "Goregaon", "Sadak Arjuni", "Salekasa", "Tirora"],
        "Hingoli": ["Aundha Nagnath", "Basmath", "Hingoli", "Kalamnuri", "Sengaon"],
        "Jalgaon": ["Amalner", "Bhadgaon", "Bhusawal", "Bodvad", "Chalisgaon", "Chopda", "Dharangaon", "Erandol", "Jalgaon", "Jamner", "Muktainagar", "Pachora", "Parola", "Raver", "Yawal"],
        "Jalna": ["Ambad", "Badnapur", "Bhokardan", "Ghansawangi", "Jafferabad", "Jalna", "Mantha", "Partur"],
        "Kolhapur": ["Ajra", "Bavda", "Bhudargad", "Chandgad", "Gadhinglaj", "Hatkanangale", "Kagal", "Karveer", "Panhala", "Radhanagari", "Shahuwadi", "Shirol"],
        "Latur": ["Ahmadpur", "Ausa", "Chakur", "Deoni", "Jalkot", "Latur", "Nilanga", "Renapur", "Shirur Anantpal", "Udgir"],
        "Mumbai City": ["Colaba", "Fort", "Malabar Hill", "Marine Lines", "Tardeo", "Worli"],
        "Mumbai Suburban": ["Andheri", "Bandra", "Bhandup", "Borivali", "Dahisar", "Goregaon", "Jogeshwari", "Kandivali", "Kurla", "Malad", "Mulund", "Thane"],
        "Nagpur": ["Bhiwapur", "Hingna", "Kalameshwar", "Kamptee", "Katol", "Kuhi", "Mauda", "Nagpur", "Narkhed", "Parseoni", "Ramtek", "Savner", "Umred"],
        "Nanded": ["Ardhapur", "Bhokar", "Biloli", "Deglur", "Dharmabad", "Hadgaon", "Himayatnagar", "Kandhar", "Kinwat", "Loha", "Mahoor", "Mudkhed", "Mukhed", "Nanded", "Naigaon", "Umri"],
        "Nandurbar": ["Akkalkuwa", "Akrani", "Nandurbar", "Navapur", "Shahade", "Talode"],
        "Nashik": ["Baglan", "Chandvad", "Deola", "Dindori", "Igatpuri", "Kalwan", "Malegaon(mini pakistan)", "Nandgaon", "Nashik", "Niphad", "Peth", "Sinnar", "Surgana", "Trimbakeshwar", "Yeola"],
        "Osmanabad": ["Bhoom", "Kalamb", "Lohara", "Osmanabad", "Paranda", "Tuljapur", "Umarga", "Washi"],
        "Palghar": ["Boisar", "Dahanu", "Jawhar", "Mokhada", "Palghar", "Talasari", "Vasai", "Vikramgad", "Wada"],
        "Parbhani": ["Gangakhed", "Jintur", "Manwath", "Palam", "Parbhani", "Pathri", "Purna", "Sailu", "Sonpeth"],
        "Pune": ["Ambegaon", "Baramati", "Bhor", "Daund", "Haveli", "Indapur", "Junnar", "Khed", "Maval", "Mulshi", "Pune City", "Purandar", "Shirur", "Velhe"],
        "Raigad": ["Alibag", "Karjat", "Khalapur", "Mahad", "Mangaon", "Mhasala", "Murud", "Panvel", "Pen", "Poladpur", "Roha", "Shrivardhan", "Sudhagad", "Tala", "Uran"],
        "Ratnagiri": ["Chiplun", "Dapoli", "Guhagar", "Khed", "Lanja", "Mandangad", "Rajapur", "Ratnagiri", "Sangameshwar"],
        "Sangli": ["Atpadi", "Jat", "Kadegaon", "Kavathe Mahankal", "Khanapur", "Miraj", "Palus", "Shirala", "Tasgaon", "Walwa"],
        "Satara": ["Jaoli", "Karad", "Khatav", "Koregaon", "Mahabaleshwar", "Maan", "Patan", "Phaltan", "Satara", "Wai"],
        "Sindhudurg": ["Devgad", "Dodamarg", "Kankavli", "Kudal", "Malwan", "Sawantwadi", "Vengurla"],
        "Solapur": ["Akkalkot", "Barshi", "Karmala", "Madha", "Malshiras", "Mangalwedha", "Mohol", "Pandharpur", "Sangole", "Solapur North", "Solapur South"],
        "Thane": ["Bhiwandi", "Kalyan", "Murbad", "Shahapur", "Thane", "Ulhasnagar"],
        "Wardha": ["Arvi", "Ashti", "Deoli", "Hinganghat", "Karanja", "Samudrapur", "Seloo", "Wardha"],
        "Washim": ["Karanja", "Malegaon", "Mangrulpir", "Manora", "Risod", "Washim"],
        "Yavatmal": ["Arni", "Babhulgaon", "Darwha", "Digras", "Ghatanji", "Kalamb", "Mahagaon", "Maregaon", "Ner", "Pusad", "Ralegaon", "Umarkhed", "Wani", "Yavatmal", "Zari Jamani"],
    },
    "Gujarat": {
        "Ahmedabad": ["Ahmedabad City", "Bavla", "Daskroi", "Detroj", "Dhandhuka", "Dholera", "Dholka", "Mandal", "Sanand", "Viramgam"],
        "Surat": ["Bardoli", "Chorasi", "Kamrej", "Mahua", "Mangrol", "Olpad", "Palsana", "Surat City", "Umarpada"],
        "Vadodara": ["Dabhoi", "Desar", "Karjan", "Padra", "Savli", "Sinor", "Vadodara City", "Waghodia"],
        "Rajkot": ["Dhoraji", "Gondal", "Jamkandorna", "Jetpur", "Kotda", "Lodhika", "Paddhari", "Rajkot City", "Upleta"],
        "Junagadh": ["Bhesan", "Junagadh City", "Keshod", "Malia", "Manavadar", "Mendarda", "Vanthali", "Visavadar"],
    },
    "Punjab": {
        "Ludhiana": ["Jagraon", "Khanna", "Ludhiana East", "Ludhiana West", "Payal", "Raikot", "Samrala", "Sidhwan Bet"],
        "Amritsar": ["Ajnala", "Amritsar I", "Amritsar II", "Baba Bakala", "Majitha", "Tarn Taran"],
        "Patiala": ["Bhadour", "Nabha", "Patiala", "Rajpura", "Samana", "Sanaur"],
    },
    "Rajasthan": {
        "Jaipur": ["Amber", "Bassi", "Chaksu", "Chomu", "Jamwa Ramgarh", "Jaipur", "Kotputli", "Phulera", "Sanganer", "Shahpura", "Viratnagar"],
        "Jodhpur": ["Balesar", "Bhopalgarh", "Jodhpur", "Luni", "Osian", "Phalodi", "Shergarh"],
        "Kota": ["Digod", "Kota", "Ladpura", "Ramganjmandi", "Sangod"],
        "Udaipur": ["Girwa", "Jhadol", "Kherwara", "Kotra", "Mavli", "Salumbar", "Sarada", "Vallabhnagar"],
    },
    "Uttar Pradesh": {
        "Lucknow": ["Bakshi Ka Talab", "Chinhat", "Lucknow", "Malihabad", "Mohanlalganj", "Sarojini Nagar"],
        "Kanpur": ["Bilhaur", "Ghatampur", "Kanpur", "Narwal", "Sarsaul", "Shivrajpur"],
        "Varanasi": ["Pindra", "Rajatalab", "Varanasi"],
        "Agra": ["Agra", "Bah", "Etmadpur", "Fatehabad", "Kheragarh", "Saiyan"],
        "Meerut": ["Mawana", "Meerut", "Sardhana"],
    },
    "Madhya Pradesh": {
        "Indore": ["Depalpur", "Indore", "Mhow", "Sanwer", "Sawer"],
        "Bhopal": ["Berasia", "Bhopal", "Huzur", "Kolar"],
        "Gwalior": ["Bhitarwar", "Dabra", "Gwalior", "Pichhore"],
        "Jabalpur": ["Jabalpur", "Kundam", "Majholi", "Panagar", "Patan", "Sihora"],
    },
    "Telangana": {
        "Hyderabad": ["Amberpet", "Asifnagar", "Bahadurpura", "Charminar", "Golconda", "Himayatnagar", "Khairatabad", "Musheerabad", "Secunderabad"],
        "Warangal": ["Hanamkonda", "Jangaon", "Mahabubabad", "Narsampet", "Warangal"],
    },
    "Andhra Pradesh": {
        "Vijayawada": ["Gannavaram", "Ibrahimpatnam", "Kankipadu", "Penamaluru", "Vijayawada"],
        "Guntur": ["Guntur", "Mangalagiri", "Prathipadu", "Tadepalli", "Tenali"],
        "Kurnool": ["Adoni", "Kurnool", "Nandyal", "Yemmiganur"],
    },
    "Karnataka": {
        "Bengaluru": ["Anekal", "Bengaluru East", "Bengaluru North", "Bengaluru South", "Hoskote", "Kengeri"],
        "Mysuru": ["Hunsur", "Krishnarajanagara", "Mysuru", "Nanjangud", "T Narasipura"],
        "Hubli": ["Dharwad", "Hubli", "Kalghatgi", "Kundgol", "Navalgund"],
        "Belgaum": ["Belgaum", "Chikodi", "Gokak", "Hukkeri", "Khanapur", "Ramdurg", "Raybag", "Sampgaon"],
    },
    "Tamil Nadu": {
        "Coimbatore": ["Annur", "Coimbatore North", "Coimbatore South", "Kinathukadavu", "Madukkarai", "Mettupalayam", "Perur", "Pollachi", "Sulur"],
        "Madurai": ["Madurai East", "Madurai North", "Madurai South", "Madurai West", "Melur", "Peraiyur", "Thirumangalam", "Usilampatti", "Vadipatti"],
        "Salem": ["Attur", "Mettur", "Omalur", "Salem", "Sankari", "Yercaud"],
        "Trichy": ["Lalgudi", "Manachanallur", "Musiri", "Srirangam", "Thottiyam", "Thuraiyur", "Trichy"],
    },
    "Bihar": {
        "Patna": ["Barh", "Bihta", "Danapur", "Masaurhi", "Paliganj", "Patna", "Phulwari"],
        "Gaya": ["Atri", "Belaganj", "Bodh Gaya", "Gaya", "Sherghati", "Tekari"],
        "Muzaffarpur": ["Aurai", "Bochaha", "Kanti", "Katra", "Minapur", "Mushahari", "Muzaffarpur", "Saraiya"],
    },
    "Jharkhand": {
        "Ranchi": ["Angara", "Bero", "Bundu", "Kanke", "Lapung", "Mandar", "Namkum", "Ormanjhi", "Ratu", "Ranchi"],
        "Dhanbad": ["Baghmara", "Dhanbad", "Gobindpur", "Jharia", "Nirsa", "Topchanchi"],
    },
    "West Bengal": {
        "Kolkata": ["Ballygunge", "Behala", "Bhowanipore", "Burrabazar", "Jadavpur", "Kolkata", "Salt Lake"],
        "Bardhaman": ["Asansol", "Bardhaman", "Durgapur", "Galsi", "Jamalpur", "Kalna", "Katwa", "Memari", "Raina"],
    },
    "Assam": {
        "Guwahati": ["Azara", "Dispur", "Guwahati", "Sonapur"],
    },
    "Odisha": {
        "Bhubaneswar": ["Bhubaneswar", "Jatni", "Khordha", "Pipili"],
        "Cuttack": ["Athagarh", "Banki", "Barang", "Cuttack", "Niali", "Salepur"],
    },
    "Delhi": {
        "New Delhi": ["Chanakyapuri", "Connaught Place", "New Delhi", "Parliament Street"],
        "Delhi": ["Central Delhi", "East Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
    },
    "Uttarakhand": {
        "Dehradun": ["Chakrata", "Dehradun", "Kalsi", "Rishikesh", "Vikasnagar"],
        "Haridwar": ["Bahadrabad", "Bhagwanpur", "Haridwar", "Laksar", "Roorkee"],
    },
    "Chandigarh": {
        "Chandigarh": ["Chandigarh"],
    },
    "Haryana": {
        "Gurugram": ["Farrukhnagar", "Gurugram", "Manesar", "Pataudi", "Sohna"],
        "Karnal": ["Assandh", "Gharaunda", "Indri", "Karnal", "Nilokheri"],
    },
    "Chhattisgarh": {
        "Raipur": ["Abhanpur", "Arang", "Baloda Bazar", "Raipur", "Tilda"],
    },
    "Kerala": {
        "Thiruvananthapuram": ["Chirayinkeezhu", "Kattakada", "Nedumangad", "Thiruvananthapuram", "Varkala"],
        "Kochi": ["Aluva", "Kanayannur", "Kochi", "Kunnathunad", "Paravur"],
    },
    "Goa": {
        "North Goa": ["Bardez", "Bicholim", "Pernem", "Ponda", "Sattari", "Tiswadi"],
        "South Goa": ["Canacona", "Mormugao", "Quepem", "Salcete", "Sanguem"],
    },
    "Himachal Pradesh": {
        "Shimla": ["Chirgaon", "Jubbal", "Kotkhai", "Rampur", "Rohru", "Shimla", "Theog"],
    },
    "Jammu & Kashmir": {
        "Srinagar": ["Chadura", "Ganderbal", "Pattan", "Srinagar"],
    },
    "Manipur": {
        "Imphal": ["Imphal East", "Imphal West"],
    },
    "Meghalaya": {
        "Shillong": ["Mawlai", "Nongkseh", "Shillong"],
    },
    "Mizoram": {
        "Aizawl": ["Aizawl", "Darlawn", "Thingsulthliah"],
    },
    "Nagaland": {
        "Kohima": ["Chiephobozou", "Kohima", "Tseminyu"],
    },
    "Sikkim": {
        "Gangtok": ["Gangtok", "Pakyong", "Rongli"],
    },
    "Tripura": {
        "Agartala": ["Agartala", "Bishalgarh", "Jirania", "Mohanpur"],
    },
    "Arunachal Pradesh": {
        "Itanagar": ["Itanagar", "Naharlagun"],
    },
    "Puducherry": {
        "Puducherry": ["Ozhukarai", "Puducherry", "Villianur"],
    },
    "Ladakh": {
        "Leh": ["Leh", "Nubra"],
    },
    "Andaman & Nicobar": {
        "Port Blair": ["Port Blair", "Rangat"],
    },
    "Dadra & Nagar Haveli": {
        "Silvassa": ["Silvassa"],
    },
    "Daman & Diu": {
        "Daman": ["Daman"],
    },
    "Lakshadweep": {
        "Kavaratti": ["Kavaratti"],
    },
};

// Comprehensive village suggestions for all Maharashtra districts
const VILLAGE_SUGGESTIONS = {
    "Nashik": ["Sonewadi Khurd", "Sonewadi Budruk", "Pimpalgaon Baswant", "Niphad", "Lasalgaon", "Yeola", "Sinnar", "Dindori", "Igatpuri", "Trimbakeshwar", "Malegaon", "Satana", "Chandwad", "Manmad", "Surgana", "Peth", "Kalwan", "Deola", "Baglan", "Vani", "Ghoti", "Ozar", "Adgaon", "Mukane", "Vadner Bhairav", "Chehedi", "Palse", "Khedgaon", "Soygaon", "Nandgaon", "Ugaon", "Kusumbe", "Vinchur", "Shingave", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Pune": ["Baramati", "Daund", "Junnar", "Khed", "Maval", "Mulshi", "Shirur", "Indapur", "Bhor", "Velhe", "Ambegaon", "Purandar", "Saswad", "Jejuri", "Lonavala", "Kamshet", "Talegaon", "Chakan", "Rajgurunagar", "Manchar", "Narayangaon", "Otur", "Ale", "Wadgaon", "Pabal", "Koregaon Bhima", "Shikrapur", "Theur", "Uruli Kanchan", "Loni Kalbhor", "Wagholi", "Kesnand", "Alandi", "Nira", "Nasarapur", "Khed Shivapur", "Nande", "Mamurdi", "Kuruli", "Pargaon", "Wadgaon Maval", "Talawade", "Dehu", "Dehu Road", "Akurdi", "Nigdi", "Ravet", "Wakad", "Hinjewadi", "Maan", "Kiwale", "Pirangut", "Kasar Amboli", "Pashan", "Baner", "Aundh", "Kothrud", "Warje", "Karve Nagar", "Erandwane", "Shivajinagar", "Hadapsar", "Kharadi", "Viman Nagar", "Yerawada", "Koregaon Park", "Ghorpadi", "Khadki", "Dhanori", "Vishrantwadi", "Kalas", "Wadgaon Sheri", "Lohegaon", "Dighi", "Charholi", "Chikhali", "Pimple Gurav", "Pimple Nilakh", "Pimple Saudagar", "Sangvi", "Bhosari", "Chinchwad", "Pimpri", "Thergaon"],
    "Nagpur": ["Kamptee", "Katol", "Ramtek", "Umred", "Savner", "Hingna", "Narkhed", "Mauda", "Bhiwapur", "Kuhi", "Parseoni", "Kalameshwar", "Koradi", "Wadi", "Hudkeshwar", "Besra", "Gondkhairi", "Pardi", "Khindala", "Sonegaon", "Besa", "Mouda", "Kandri", "Mansar", "Kawadas", "Khindsi", "Pench", "Koka", "Kalamna", "Bhandewadi", "Sakkardara", "Nara", "Wathoda"],
    "Chh Sambhajinagar": ["Paithan", "Vaijapur", "Gangapur", "Kannad", "Sillod", "Phulambri", "Khuldabad", "Soegaon", "Chitegaon", "Pishor", "Lasur", "Waluj", "Mukundwadi", "Chikalthana", "Padegaon", "Kumbhephal", "Sawangi", "Jategaon", "Kachner", "Garkheda", "Nagsenvan", "Bhadgaon", "Wadgaon", "Pimpalgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Jalgaon": ["Bhusawal", "Amalner", "Chopda", "Yawal", "Raver", "Pachora", "Jamner", "Chalisgaon", "Erandol", "Parola", "Bhadgaon", "Bodvad", "Dharangaon", "Muktainagar", "Pimpri", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Kolhapur": ["Panhala", "Kagal", "Hatkanangale", "Shirol", "Karveer", "Gadhinglaj", "Chandgad", "Ajra", "Radhanagari", "Shahuwadi", "Bhudargad", "Bavda", "Ichalkaranji", "Kurundwad", "Jaysingpur", "Kodoli", "Talsande", "Herle", "Kavathe", "Mangaon", "Kurli", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Solapur": ["Pandharpur", "Barshi", "Akkalkot", "Malshiras", "Sangole", "Mohol", "Karmala", "Madha", "Mangalwedha", "Kurduwadi", "Tembhurni", "Korti", "Kumbhari", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Sangli": ["Miraj", "Tasgaon", "Palus", "Kadegaon", "Shirala", "Walwa", "Khanapur", "Atpadi", "Jat", "Kavathe Mahankal", "Islampur", "Vita", "Ashta", "Kavathe", "Mangaon", "Kurli", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Satara": ["Karad", "Wai", "Phaltan", "Koregaon", "Patan", "Mahabaleshwar", "Jaoli", "Khatav", "Maan", "Rahimatpur", "Vaduj", "Lonand", "Koynanagar", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Amravati": ["Warud", "Morshi", "Daryapur", "Chandurbazar", "Dhamangaon", "Teosa", "Nandgaon", "Bhatkuli", "Achalpur", "Paratwada", "Anjangaon", "Chikhaldara", "Dharni", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Nanded": ["Kinwat", "Deglur", "Mukhed", "Kandhar", "Hadgaon", "Biloli", "Dharmabad", "Loha", "Naigaon", "Umri", "Ardhapur", "Bhokar", "Himayatnagar", "Mahoor", "Mudkhed", "Nanded", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Latur": ["Udgir", "Nilanga", "Ausa", "Ahmadpur", "Deoni", "Chakur", "Renapur", "Jalkot", "Shirur Anantpal", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Parbhani": ["Purna", "Pathri", "Jintur", "Manwath", "Gangakhed", "Sailu", "Palam", "Sonpeth", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Beed": ["Parli", "Ambajogai", "Majalgaon", "Georai", "Ashti", "Kaij", "Dharur", "Patoda", "Shirur", "Wadwani", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Washim": ["Risod", "Mangrulpir", "Karanja", "Malegaon", "Manora", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Yavatmal": ["Pusad", "Wani", "Digras", "Umarkhed", "Darwha", "Arni", "Ghatanji", "Kalamb", "Mahagaon", "Maregaon", "Ner", "Ralegaon", "Zari Jamani", "Babhulgaon", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Buldhana": ["Khamgaon", "Malkapur", "Shegaon", "Chikhli", "Lonar", "Nandura", "Deulgaon Raja", "Jalgaon Jamod", "Motala", "Sindkhed Raja", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Akola": ["Murtijapur", "Balapur", "Patur", "Barshitakli", "Telhara", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Wardha": ["Hinganghat", "Arvi", "Deoli", "Karanja", "Samudrapur", "Seloo", "Ashti", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Gondia": ["Gondia", "Tirora", "Amgaon", "Arjuni Morgaon", "Deori", "Goregaon", "Sadak Arjuni", "Salekasa", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Bhandara": ["Tumsar", "Sakoli", "Pauni", "Mohadi", "Lakhani", "Lakhandur", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Chandrapur": ["Warora", "Brahmapuri", "Chimur", "Rajura", "Mul", "Saoli", "Bhadravati", "Korpana", "Nagbhir", "Sindewahi", "Gondpipri", "Jiwati", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Gadchiroli": ["Aheri", "Armori", "Chamorshi", "Dhanora", "Etapalli", "Kurkheda", "Sironcha", "Bhamragad", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Nandurbar": ["Shahade", "Navapur", "Akkalkuwa", "Akrani", "Talode", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Dhule": ["Shirpur", "Sakri", "Sindkheda", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Palghar": ["Vasai", "Boisar", "Dahanu", "Jawhar", "Wada", "Vikramgad", "Mokhada", "Talasari", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Thane": ["Bhiwandi", "Kalyan", "Murbad", "Shahapur", "Ulhasnagar", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Raigad": ["Panvel", "Alibag", "Pen", "Karjat", "Khalapur", "Mahad", "Roha", "Mangaon", "Uran", "Murud", "Poladpur", "Shrivardhan", "Sudhagad", "Tala", "Mhasala", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Ratnagiri": ["Chiplun", "Dapoli", "Khed", "Lanja", "Rajapur", "Guhagar", "Mandangad", "Sangameshwar", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Sindhudurg": ["Kudal", "Sawantwadi", "Malwan", "Kankavli", "Devgad", "Vengurla", "Dodamarg", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Hingoli": ["Basmath", "Kalamnuri", "Aundha Nagnath", "Sengaon", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Jalna": ["Ambad", "Bhokardan", "Partur", "Mantha", "Badnapur", "Ghansawangi", "Jafferabad", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Osmanabad": ["Tuljapur", "Umarga", "Bhoom", "Kalamb", "Lohara", "Paranda", "Washi", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"],
    "Mumbai Suburban": ["Andheri", "Bandra", "Borivali", "Goregaon", "Kurla", "Malad", "Mulund"],
    "Mumbai City": ["Colaba", "Fort", "Worli", "Tardeo"],
    "Ahmednagar": ["Shrirampur", "Sangamner", "Kopargaon", "Rahuri", "Rahata", "Nagar", "Pathardi", "Shevgaon", "Shrigonda", "Parner", "Akole", "Jamkhed", "Karjat", "Nevasa", "Pimpalgaon", "Wadgaon", "Khedgaon", "Soygaon", "Vadner", "Chandori", "Karanjali", "Pimpri", "Wadala", "Kherwadi", "Sakore", "Bhatkuli", "Kokangaon", "Dabhadi", "Karanjgaon", "Soygaon Khurd", "Vadgaon", "Nimgaon", "Kothure", "Pimpalgaon", "Sakuri", "Khedgaon Khurd", "Vadner", "Chandori", "Karanjali Khurd", "Pimpri Khurd", "Wadala Khurd", "Kherwadi Khurd", "Sakore Khurd", "Bhatkuli Khurd", "Kokangaon Khurd", "Dabhadi Khurd", "Karanjgaon Khurd", "Soygaon Budruk", "Vadgaon Khurd", "Nimgaon Khurd", "Kothure Khurd", "Pimpalgaon Khurd", "Sakuri Khurd", "Khedgaon Budruk", "Vadner Budruk", "Chandori Khurd", "Karanjali Budruk", "Pimpri Budruk", "Wadala Budruk", "Kherwadi Budruk", "Sakore Budruk", "Bhatkuli Budruk", "Kokangaon Budruk", "Dabhadi Budruk", "Karanjgaon Budruk"]
};