import { useState } from "react";
import Footer from "../components/pages/Footer";
import EmergencyNavbar from "../components/pages/EmergencyNavbar";

const divisions = [
  "Barishal",
  "Chattogram",
  "Dhaka",
  "Khulna",
  "Mymensingh",
  "Rajshahi",
  "Rangpur",
  "Sylhet",
];

const districtsByDivision = {
  Dhaka: ["Dhaka", "Gazipur", "Narsingdi", "Narayanganj", "Tangail", "Kishoreganj", "Manikganj", "Munshiganj", "Rajbari", "Madaripur", "Shariatpur", "Gopalganj", "Faridpur"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Rangamati", "Bandarban", "Khagrachhari", "Feni", "Lakshmipur", "Cumilla", "Noakhali", "Brahmanbaria", "Chandpur"],
  Barishal: ["Barishal", "Patuakhali", "Bhola", "Pirojpur", "Barguna", "Jhalokati"],
  Khulna: ["Khulna", "Bagerhat", "Satkhira", "Jashore", "Narail", "Magura", "Jhenaidah", "Kushtia", "Chuadanga", "Meherpur"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
  Rajshahi: ["Rajshahi", "Bogura", "Pabna", "Sirajganj", "Naogaon", "Natore", "Joypurhat", "Chapainawabganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Thakurgaon"],
  Sylhet: ["Sylhet", "Sunamganj", "Habiganj", "Moulvibazar"],
};

const dhakaStations = [
  ["Deputy Director, Dhaka Division", "01901020100"],
  ["Assistant Director, Dhaka", "01901020102"],
  ["Deputy Assistant Director, Zone-1", "01901020704"],
  ["Deputy Assistant Director, Zone-2", "01901020705"],
  ["Deputy Assistant Director, Zone-3", "01901020706"],
  ["Deputy Assistant Director, Zone-4", "01901020707"],
  ["Deputy Assistant Director, Zone-5", "01901020708"],
  ["Siddikbazar Fire Station", "01901020748"],
  ["Sadarghat Fire Station", "01901020750"],
  ["Sadarghat River Fire Station", "01901020752"],
  ["Postagola Fire Station", "01901020756"],
  ["Lalbagh Fire Station", "01901020770"],
  ["Palashi Barrack Fire Station", "01901020774"],
  ["Khilgaon Fire Station", "01901020760"],
  ["Tejgaon Fire Station", "01901020758"],
  ["Mohammadpur Fire Station", "01901020762"],
  ["Mirpur Fire Station", "01901020764"],
  ["Kurmitola Fire Station", "01901020768"],
  ["Uttara Fire Station", "01901020782"],
  ["Hazrat Shahjalal International Airport Temporary Fire Station", "01901020041"],
  ["DEPZ Fire Station", "01901020822"],
  ["Demra Fire Station", "01901020778"],
  ["Baridhara Fire Station", "01901020780"],
  ["Savar Fire Station", "01901020820"],
  ["Dohar Fire Station", "01901020808"],
  ["Hazaribagh Fire Station", "01901020776"],
  ["Dhamrai Fire Station", "01901020804"],
  ["Keraniganj Fire Station", "01901020810"],
  ["Keraniganj Satellite Fire Station", "01901020814"],
  ["Secretariat Fire Station", "02-9515555"],
  ["Sutrapur Fire Station", "01901020754"],
  ["Kalyanpur Fire Station", "01901020766"],
  ["Tannery Industrial Estate Fire Station", "01901020824"],
  ["Bhashantek Fire Station", "01901020772"],
  ["Kalyanpur Fire Station (duplicate in original list)", "01901020766"],
  ["Savar (Zirabo) Fire Station", "01901020826"],
  ["Pallabi Fire Station", "01901020784"],
];

const narayanganjStations = [
  ["Deputy Assistant Director, Narayanganj, Zone-1", "01901020710"],
  ["Deputy Assistant Director, Narayanganj, Zone-2", "01901020705"],
  ["Narayanganj Fire Station", "01901020828"],
  ["Kanchpur Modern Fire Station", "01901020848"],
  ["Hajiganj Fire Station", "01901020830"],
  ["Bandar Fire Station", "01901020850"],
  ["Narayanganj River Fire Station", "01901020836"],
  ["Kanchan River Fire Station", "01901020854"],
  ["Adamjee (EPZ) Fire Station", "01901020832"],
  ["Araihazar Fire Station", "01901020842"],
  ["Fatullah Fire Station", "01901020838"],
  ["Pagla Land cum River Fire Station", "01901020840"],
  ["Sonargaon Fire Station", "01901020846"],
  ["Purbachal Fire Station", "01901020858"],
];

const additionalStations = {
  Gazipur: [
    ["1", "Deputy Assistant Director, Gazipur", "01901020709"],
    ["3", "Joydebpur Fire Station", "01901020868"],
    ["4", "Tongi Fire Station", "01901020866"],
    ["5", "Kaliakair Fire Station", "01901020892"],
    ["5", "Sreepur Fire Station (duplicate serial in original)", "01901020900"],
    ["6", "Kaliganj Fire Station", "01901020896"],
    ["7", "Samarastra Karkhana (BOF) Fire Station", "01901020721"],
    ["8", "Kashimpur Mini Fire Station", "01755630094"],
    ["9", "Kapasia Fire Station", "01901020898"],
    ["10", "Gazipur Chowrasta Modern Fire Station", "01901020874"],
    ["11", "Konabari Modern Fire Station", "01901020878"],
    ["12", "Sarabo (Kashimpur) Fire Station", "01901020872"],
  ],
  Munshiganj: [
    ["1", "Deputy Assistant Director, Munshiganj", "01901020712"],
    ["2", "Munshiganj Fire Station", "01901020924"],
    ["3", "Kamalaghat River Fire Station", "01901020926"],
    ["4", "Sreenagar Fire Station", "01901020934"],
    ["5", "Gazaria Fire Station", "01901020928"],
    ["6", "Gazaria BSCIC Fire Station", "01901020930"],
    ["7", "Sirajdikhan Fire Station", "01901020940"],
    ["8", "Louhajang Fire Station", "01901020936"],
  ],
  Narsingdi: [
    ["1", "Deputy Assistant Director, Narsingdi", "01901020713"],
    ["2", "Narsingdi Fire Station", "01901020902"],
    ["3", "Monohardi Fire Station", "01901020912"],
    ["4", "Palash Fire Station", "01901020914"],
    ["6", "Madhabdi Fire Station", "01901020904"],
    ["7", "Raipura Fire Station", "01901020918"],
    ["8", "Shibpur Fire Station", "01901020920"],
    ["9", "Belabo Fire Station", "01901020910"],
  ],
  Manikganj: [
    ["1", "Deputy Assistant Director, Manikganj", "01901020714"],
    ["2", "Manikganj Fire Station", "01901020946"],
    ["3", "Ghior Fire Station", "01901020948"],
    ["4", "Aricha Land-cum-River Fire Station", "01901020952"],
    ["5", "Harirampur Fire Station", "01901020950"],
    ["6", "Singair Fire Station", "01901020954"],
    ["7", "Daulatpur Fire Station", "01901020960"],
    ["8", "Saturia Fire Station", "01901020956"],
  ],
  Tangail: [
    ["1", "Assistant Director, Tangail", "01901020104"],
    ["2", "Tangail Fire Station", "01901020962"],
    ["3", "Madhupur Fire Station", "01901020976"],
    ["4", "Mirzapur Fire Station", "01901020980"],
    ["5", "Basail Fire Station", "01901020964"],
    ["6", "Sakhipur Fire Station", "01901020986"],
    ["7", "Nagarpur Fire Station", "01901020984"],
    ["8", "Bhuapur Fire Station", "01901020966"],
    ["9", "Dhanbari Fire Station", "01901020978"],
    ["10", "Kalihati Fire Station", "01901020970"],
    ["11", "Gopalpur Fire Station", "01901020968"],
    ["12", "Ghatail Fire Station", "01901020988"],
    ["13", "Elenga Fire Station", "01901020972"],
    ["14", "Delduar Fire Station", "01901020992"],
  ],
  Faridpur: [
    ["1", "Assistant Director, Faridpur", "01901020106"],
    ["2", "Faridpur Fire Station", "01901020996"],
    ["3", "Boalmari Fire Station", "01901021008"],
    ["4", "Bhanga Fire Station", "01901021006"],
    ["5", "Madhukhali Fire Station", "01901021014"],
    ["6", "Sadarpur Fire Station", "01901021010"],
    ["7", "Saltha Fire Station", "01901021016"],
    ["8", "Nagarkanda Fire Station", "01901021002"],
    ["9", "Charbhadrasan Fire Station", "01901021018"],
    ["10", "Alfadanga Fire Station", "01901021022"],
  ],
  Rajbari: [
    ["1", "Deputy Assistant Director, Rajbari", "01901020719"],
    ["2", "Pangsha Fire Station", "01901021030"],
    ["3", "Rajbari Fire Station", "01901021024"],
    ["4", "Baliakandi Fire Station", "01901021026"],
    ["5", "Goalanda Fire Station", "01901021028"],
    ["6", "Kalukhali Fire Station", "01901021032"],
  ],
  Madaripur: [
    ["1", "Deputy Assistant Director, Madaripur", "01901020718"],
    ["2", "Madaripur Fire Station", "01901021034"],
    ["3", "Shibchar Fire Station", "01901021036"],
    ["4", "Rajoir Fire Station", "01901021038"],
    ["5", "Kalkini Fire Station", "01901021042"],
    ["6", "Tekerhat Port Land cum River Fire Station", "01901021040"],
  ],
  Gopalganj: [
    ["1", "Deputy Assistant Director, Gopalganj", "01901020717"],
    ["2", "Gopalganj Fire Station", "01901021046"],
    ["3", "Tungipara Fire Station", "01901021054"],
    ["4", "Muksudpur Fire Station", "01901021052"],
    ["5", "Kotalipara Fire Station", "01901021050"],
    ["6", "Kashiani Fire Station", "01901021056"],
  ],
  Shariatpur: [
    ["1", "Deputy Assistant Director, Shariatpur", "01901020720"],
    ["2", "Shariatpur Fire Station", "01901021058"],
    ["3", "Damudya Fire Station", "01901021060"],
    ["4", "Gosairhat Fire Station", "01901021062"],
    ["5", "Jajira Fire Station", "01901021066"],
    ["6", "Naria Fire Station", "01901021064"],
    ["7", "Bhedarganj Fire Station", "01901021070"],
  ],
  Kishoreganj: [
    ["1", "Deputy Assistant Director, Kishoreganj", "01901020722"],
    ["2", "Kishoreganj Fire Station", "01901021074"],
    ["3", "Bajitpur Fire Station", "01901021080"],
    ["4", "Bhairab Bazar Fire Station", "01901021082"],
    ["5", "Bhairab River Fire Station", "01901021084"],
    ["6", "Kuliarchar Fire Station", "01901021086"],
    ["7", "Tarail Fire Station", "01901021088"],
    ["8", "Katiadi Fire Station", "01901021096"],
    ["9", "Pakundia Fire Station", "01901021090"],
    ["10", "Hossainpur Fire Station", "01901021100"],
    ["11", "Karimganj Fire Station", "01901021094"],
    ["12", "Itna Fire Station", "01901021106"],
    ["13", "Mithamain Fire Station", "01901021104"],
    ["14", "Austagram Fire Station", "01901021098"],
    ["15", "Nikli Land cum River Fire Station", "01901021102"],
  ],
};

const chattogramStations = {
  Chattogram: [
    ["1", "Deputy Director, Chattogram", "019010210110"],
    ["2", "Assistant Director, Chattogram District", "01901020112"],
    ["3", "Deputy Assistant Director, Chattogram-1", "019010201506"],
    ["4", "Agrabad Fire Station", "019010201540"],
    ["5", "Bandar Fire Station", "01901021555"],
    ["6", "CEPZ Fire Station", "01901021551"],
    ["7", "KEPZ Fire Station", "01901021553"],
    ["8", "Nandankanan Fire Station", "01901-021545"],
    ["9", "Deputy Assistant Director, Chattogram Zone-2", "01901021507"],
    ["10", "Patiya Fire Station", "01901021601"],
    ["11", "Lamarbazar Fire Station", "01901-021549"],
    ["12", "Boalkhali Fire Station", "01901021597"],
    ["13", "Banshkhali Fire Station", "01901021595"],
    ["14", "Anwara Fire Station", "01901021593"],
    ["15", "Chandanaish Fire Station", "01901021599"],
    ["16", "Satkania Fire Station", "01901021603"],
    ["17", "Lohagara Fire Station", "01901021605"],
    ["18", "Deputy Assistant Director, Chattogram Zone-3", "01901021508"],
    ["19", "Kaptai Fire Station", "01901021641"],
    ["20", "Chandanpura Fire Station", "01901021559"],
    ["21", "Kalurghat Fire Station", "01901021557"],
    ["22", "Hathazari Fire Station", "01901021575"],
    ["23", "Raozan Fire Station", "01901021583"],
    ["24", "Rangunia Fire Station", "01901021581"],
    ["25", "Fatikchhari Fire Station", "01901021571"],
    ["26", "Kumira Fire Station", "01901021591"],
    ["27", "Bayezid Fire Station", "01901021543"],
    ["28", "Sitakunda Fire Station", "01901021589"],
    ["29", "Sandwip Fire Station", "01901021587"],
    ["30", "Mirsharai Fire Station", "01901021577"],
    ["31", "Bariarhat Fire Station", "01901021579"],
  ],
  "Cox's Bazar": [
    ["1", "Deputy Assistant Director, Cox's Bazar", "01901021511"],
    ["2", "Cox's Bazar Fire Station", "01901021607"],
    ["3", "Chakaria Fire Station", "01901021617"],
    ["4", "Ramu Fire Station", "01901021621"],
    ["5", "Pekua Fire Station", "01901021629"],
    ["6", "Maheshkhali Fire Station", "01901021619"],
    ["7", "Kutubdia Fire Station", "01901021631"],
    ["8", "Ukhia Fire Station", "01901021627"],
    ["9", "Teknaf Fire Station", "01901021625"],
  ],
  Bandarban: [
    ["1", "Assistant Director, Bandarban", "01901020119"],
    ["2", "Bandarban Fire Station", "01901021679"],
    ["3", "Alikadam Fire Station", "01901021683"],
    ["4", "Lama Fire Station", "01901-021685"],
    ["5", "Rowangchhari Fire Station", "01901-021687"],
    ["6", "Ruma Fire Station", "01901-021691"],
    ["7", "Naikhongchhari Fire Station", "01897-878797"],
    ["8", "Thanchi Fire Station", "01901-021689"],
  ],
  Rangamati: [
    ["1", "Assistant Director, Rangamati", "01901020118"],
    ["2", "Rangamati Fire Station", "01901021637"],
    ["3", "Kaptai Fire Station", "01901021641"],
    ["4", "Kawkhali Fire Station", "01901021643"],
    ["5", "Langadu Fire Station", "01901021645"],
  ],
  Khagrachhari: [
    ["1", "Deputy Assistant Director, Khagrachhari", "01901021508"],
    ["2", "Khagrachhari Fire Station", "01901021661"],
    ["3", "Dighinala Fire Station", "01901021663"],
    ["4", "Ramgarh Fire Station", "01901021665"],
    ["5", "Matiranga Fire Station", "01901021667"],
    ["6", "Lakshmichhari Fire Station", "01901021669"],
    ["7", "Panchhari Fire Station", "01901021671"],
  ],
  Cumilla: [
    ["1", "Assistant Director, Cumilla", "01901020114"],
    ["2", "Deputy Assistant Director, Cumilla", "01901021510"],
    ["3", "Cumilla Fire Station", "01901021695"],
    ["4", "Cumilla EPZ Fire Station", "01901021699"],
    ["5", "Daulatganj Bazar Fire Station", "01901021717"],
    ["6", "Chauddagram Fire Station", "01901021711"],
    ["7", "Chouara Bazar Fire Station", "01901021697"],
    ["8", "Barura Fire Station", "01901021715"],
    ["9", "Chandina Fire Station", "01901021701"],
    ["10", "Daudkandi Fire Station", "01901021703"],
    ["11", "Muradnagar Fire Station", "01901021707"],
    ["12", "Burichang Fire Station", "01901021713"],
    ["13", "Homna Fire Station", "01901021705"],
    ["14", "Meghna Fire Station", "01901021721"],
    ["15", "Manoharganj Fire Station", "01901021719"],
  ],
  Brahmanbaria: [
    ["1", "Deputy Assistant Director, Brahmanbaria", "019010201514"],
    ["2", "Brahmanbaria Fire Station", "01901021735"],
    ["3", "Ashuganj Fire Station", "01901021737"],
    ["4", "Akhaura Fire Station", "01901021739"],
    ["5", "Kasba Fire Station", "01901021745"],
    ["6", "Sarail Fire Station", "01901021747"],
    ["7", "Bancharampur Fire Station", "01901021743"],
    ["8", "Nabinagar Fire Station", "01901021749"],
    ["9", "Nasirnagar Fire Station", "01901021751"],
    ["10", "Bijoynagar Fire Station", "01901021753"],
  ],
  Chandpur: [
    ["1", "Deputy Assistant Director, Chandpur", "019010201515"],
    ["2", "Chandpur North Fire Station", "01901021755"],
    ["3", "Chandpur South Fire Station", "01901021757"],
    ["4", "River Fire Station", "01901021759"],
    ["5", "Hajiganj Fire Station", "01901-021761"],
    ["6", "Kachua Fire Station", "01901021765"],
    ["7", "Shahrasti Fire Station", "01901021769"],
    ["8", "Matlab Fire Station", "01901021767"],
    ["9", "Matlab North Fire Station", "01901021771"],
    ["10", "Faridganj Fire Station", "01901-021773"],
    ["11", "Haimchar Fire Station", "01901021763"],
  ],
  Noakhali: [
    ["1", "Assistant Director, Noakhali", "01901020116"],
    ["2", "Maijdee Fire Station", "01901021775"],
    ["3", "Chowmuhani Fire Station", "01901021783"],
    ["4", "Chatkhil Fire Station", "01901021781"],
    ["5", "Subarnachar Fire Station", "01901021797"],
    ["6", "Sonaimuri Fire Station", "01901021787"],
    ["7", "Companiganj Fire Station", "01901021789"],
    ["8", "Hatiya Fire Station", "01901021791"],
    ["9", "Kabirhat Fire Station", "01901021795"],
    ["10", "Senbagh Fire Station", "019011021801"],
  ],
  Feni: [
    ["1", "Deputy Assistant Director, Feni", "01901021534"],
    ["2", "Feni Fire Station", "01901021823"],
    ["3", "Chhagalnaiya Fire Station", "01901021825"],
    ["4", "Parshuram Fire Station", "01901021827"],
    ["5", "Sonagazi Fire Station", "01901021829"],
    ["6", "Fulgazi Fire Station", "01901021831"],
  ],
  Lakshmipur: [
    ["1", "Deputy Assistant Director, Lakshmipur", "01901021516"],
    ["2", "Lakshmipur Fire Station", "01901021805"],
    ["3", "Raipur Fire Station", "01901021811"],
    ["4", "Kamalnagar Fire Station", "01901021817"],
    ["5", "Ramganj Fire Station", "01901021813"],
    ["6", "Ramgati Fire Station", "01901021815"],
  ],
};

const khulnaStations = {
  Khulna: [
    ["01", "Deputy Director, Khulna", "01901-020130"],
    ["02", "Assistant Director, Khulna", "01901-020132"],
    ["03", "Deputy Assistant Director, Khulna", "01901-022704"],
    ["04", "Foreman, Khulna", "01920-659967"],
    ["05", "OC Corporal, Khulna", "01717-934439"],
    ["06", "Khulna Sadar Fire Station", "01901022730"],
    ["07", "Khalishpur Fire Station", "01901022732"],
    ["08", "Tutpara Fire Station", "01901022734"],
    ["09", "Daulatpur Fire Station", "01901022736"],
    ["10", "Land cum River Fire Station", "01301022748"],
    ["11", "River Fire Station", "01901022738"],
    ["12", "Rupsha Fire Station", "01901022752"],
    ["13", "Khan Jahan Ali Fire Station", "01901022744"],
    ["14", "Dumuria Batiaghata Fire Station", "01901022750"],
    ["15", "Dacope Fire Station", "01901022758"],
    ["16", "Batiaghata Fire Station", "01901022756"],
    ["17", "Terokhada Fire Station", "01901022760"],
    ["18", "Koyra Fire Station", "01901022762"],
  ],
  Bagerhat: [
    ["01", "Deputy Assistant Director, Bagerhat", "01901-022705"],
    ["02", "Bagerhat Sadar Fire Station", "01901-022768"],
    ["03", "Rampal Fire Station", "01901-022786"],
    ["04", "Mongla EPZ Fire Station", "01901-022774"],
    ["05", "Mongla Fire Station", "01901-022772"],
    ["06", "Sarankhola Fire Station", "01901-022782"],
    ["07", "Morrelganj Fire Station", "01901-022778"],
    ["08", "Kachua Fire Station", "01901-022792"],
    ["09", "Mollahat Fire Station", "01901-022784"],
    ["10", "Chitalmari Fire Station", "01901-022794"],
    ["11", "Fakirhat Fire Station", "01901-022788"],
  ],
  Satkhira: [
    ["01", "Deputy Assistant Director, Satkhira", "01901-022706"],
    ["02", "Satkhira Sadar Fire Station", "01901-022796"],
    ["03", "Debhata Fire Station", "01901-022806"],
    ["04", "Kaliganj Fire Station", "01901-022800"],
    ["05", "Assasuni Fire Station", "01901-022798"],
    ["06", "Kalaroa Fire Station", "01901-022804"],
    ["07", "Shyamnagar Fire Station", "01901-022808"],
    ["08", "Tala Fire Station", "01901-022810"],
  ],
  Jashore: [
    ["01", "Assistant Director, Jashore", "01901-020134"],
    ["02", "Deputy Assistant Director, Jashore", "01901-022712"],
    ["03", "Jashore Sadar Fire Station", "01901-022814"],
    ["04", "Cantonment Fire Station", "01901-022816"],
    ["05", "Noapara Fire Station", "01912-6828"],
    ["06", "Jhikargacha Fire Station", "01901022826"],
    ["07", "Benapole Fire Station", "01901-022830"],
    ["08", "Manirampur Fire Station", "01740-322834"],
    ["09", "Bagharpara Fire Station", "01901-022836"],
    ["10", "Keshabpur Fire Station", "01901-022842"],
    ["11", "Chaugachha Fire Station", "01901-022840"],
  ],
  Narail: [
    ["01", "Deputy Assistant Director, Narail", "01901-022707"],
    ["02", "Narail Sadar Fire Station", "01901-022860"],
    ["03", "Lohagara Fire Station", "01901-022864"],
    ["04", "Kalia Fire Station", "01901-022866"],
  ],
  Jhenaidah: [
    ["01", "Deputy Assistant Director, Jhenaidah", "01901-022709"],
    ["02", "Jhenaidah Sadar Fire Station", "01901-022844"],
    ["03", "Shailkupa Fire Station", "01901-022850"],
    ["04", "Kotchandpur Fire Station", "01901-022848"],
    ["05", "Harinakunda Fire Station", "01901-022852"],
    ["06", "Maheshpur Fire Station", "01901-022857"],
    ["07", "Kaliganj Fire Station", "01901-022852"],
  ],
  Magura: [
    ["01", "Deputy Assistant Director, Magura", "01901-022708"],
    ["02", "Magura Sadar Fire Station", "01901-022868"],
    ["03", "Mohammadpur Fire Station", "01901-022872"],
    ["04", "Sreepur Fire Station", "01901-022874"],
    ["05", "Shalikha Fire Station", "01901-022876"],
  ],
  Kushtia: [
    ["01", "Assistant Director, Kushtia", "01901020136"],
    ["02", "Deputy Assistant Director, Kushtia", "01901-022713"],
    ["03", "Kushtia Sadar Fire Station", "01901-022878"],
    ["04", "Khoksa Fire Station", "01901-022888"],
    ["05", "Bheramara Fire Station", "01901-022886"],
    ["06", "Kumarkhali Fire Station", "01901-022882"],
    ["07", "Mirpur Fire Station", "01901-022884"],
  ],
  Chuadanga: [
    ["01", "Deputy Assistant Director, Chuadanga", "01901022710"],
    ["02", "Chuadanga Sadar Fire Station", "01901-022898"],
    ["03", "Alamdanga Fire Station", "01901-022902"],
    ["04", "Jibannagar Fire Station", "01901-022906"],
    ["05", "Darshana Fire Station", "01901-022908"],
  ],
  Meherpur: [
    ["01", "Deputy Assistant Director, Meherpur", "01901022711"],
    ["02", "Meherpur Sadar Fire Station", "01901-022892"],
    ["03", "Gangni Fire Station", "01901-022894"],
    ["04", "Mujibnagar Fire Station", "01901-022896"],
  ],
};

const barishalStations = {
  Barishal: [
    ["01", "Deputy Director", "01901020160"],
    ["02", "Assistant Director", "01901020162"],
    ["03", "Barishal Sadar Fire Station", "01901023921"],
    ["04", "Barishal South Fire Station", "01901023929"],
    ["05", "Barishal River Fire Station", "01901023923"],
    ["06", "Gaurnadi Fire Station", "01901023931"],
    ["07", "Banaripara Fire Station", "01901023937"],
    ["08", "Wazirpur Fire Station", "01901023933"],
    ["09", "Mehendiganj Fire Station", "01901-023939"],
    ["10", "Babuganj Fire Station", "01901023941"],
    ["11", "Bakerganj Fire Station", "01901023943"],
    ["12", "Hizla Fire Station", "01901023947"],
    ["13", "Muladi Fire Station", "01901023949"],
  ],
  Pirojpur: [
    ["01", "Deputy Assistant Director, Pirojpur", "01901023904"],
    ["02", "Pirojpur Fire Station", "01901023959"],
    ["03", "Mathbaria Fire Station", "01901023963"],
    ["04", "Bhandaria Fire Station", "01901023961"],
    ["05", "Kawkhali Fire Station", "01901023967"],
    ["06", "Nazirpur Fire Station", "01901023965"],
    ["07", "Nesarabad Fire Station", "01901023969"],
    ["08", "Zianagar (Indurkani) Fire Station", "01901023973"],
  ],
  Jhalokati: [
    ["01", "Deputy Assistant Director, Jhalokati", "01901023905"],
    ["02", "Jhalokati Fire Station", "01901023951"],
    ["03", "Nalchity Fire Station", "01901023955"],
    ["04", "Kathalia Fire Station", "01901023953"],
    ["05", "Rajapur Fire Station", "01901023957"],
  ],
  Bhola: [
    ["01", "Deputy Assistant Director, Bhola", "01901023906"],
    ["02", "Bhola Fire Station", "01901023975"],
    ["03", "Burhanuddin Fire Station", "01901023979"],
    ["04", "Char Fasson Fire Station", "01901023981"],
    ["05", "Lalmohan Fire Station", "01901023985"],
    ["06", "Daulatkhan Fire Station", "01901023983"],
    ["07", "Tazumuddin Fire Station", "01901023989"],
    ["08", "Manpura Fire Station", "01901023987"],
  ],
  Patuakhali: [
    ["01", "Assistant Director, Patuakhali", "01901020164"],
    ["02", "Patuakhali Sadar Fire Station", "01901023995"],
    ["03", "Patuakhali River Fire Station", "01901023997"],
    ["04", "Bauphal Fire Station", "01901023999"],
    ["05", "Mirzaganj Fire Station", "01901024007"],
    ["06", "Khepupara (Kalapara) Fire Station", "01901024009"],
    ["07", "Dashmina Fire Station", "01901024001"],
    ["08", "Galachipa Fire Station", "01901024015"],
  ],
  Barguna: [
    ["01", "Deputy Assistant Director, Barguna", "01901023907"],
    ["02", "Barguna Fire Station", "01901024017"],
    ["03", "Amtali Fire Station", "01901024019"],
    ["04", "Patharghata Fire Station", "01901024021"],
    ["05", "Bamna Fire Station", "01901024023"],
    ["06", "Betagi Fire Station", "01901024025"],
    ["07", "Taltali Fire Station", "01901024027"],
  ],
};

const rajshahiStations = {
  Rajshahi: [
    ["1", "Deputy Director, Rajshahi", "01901-020120"],
    ["2", "Assistant Director, Rajshahi", "01901-020122"],
    ["3", "Deputy Assistant Director, Rajshahi", "01901-022204"],
    ["4", "Rajshahi Fire Station", "01901-022227"],
    ["5", "Rajshahi North Fire Station", "01901-022231"],
    ["6", "University Fire Station", "01901-022229"],
    ["7", "Naohata Fire Station", "01901-022247"],
    ["8", "Puthia Fire Station", "01901-022249"],
    ["9", "Charghat Fire Station", "01901-022237"],
    ["10", "Godagari Fire Station", "01901-022241"],
    ["11", "Tanore Fire Station", "01901-022251"],
    ["12", "Bagmara Fire Station", "01901-022235"],
    ["13", "Durgapur Fire Station", "01901-022239"],
    ["14", "Bagha Fire Station", "01901-022253"],
    ["15", "Mohanpur Fire Station", "01901-022245"],
  ],
  Chapainawabganj: [
    ["1", "Deputy Assistant Director, Chapainawabganj", "01901-022205"],
    ["2", "Chapainawabganj Fire Station", "01901-022309"],
    ["3", "Shibganj Fire Station", "01901-022317"],
    ["4", "Gomastapur Fire Station", "01901-022313"],
    ["5", "Bholahat Fire Station", "01901-022311"],
    ["6", "Nachole Fire Station", "01901-022315"],
  ],
  Natore: [
    ["1", "Deputy Assistant Director, Natore", "01901-022207"],
    ["2", "Natore Fire Station", "01901-022283"],
    ["3", "Lalpur Fire Station", "01901-022293"],
    ["4", "Dayarampur Fire Station", "01901-022285"],
    ["5", "Gurudaspur Fire Station", "01901-022289"],
    ["6", "Bonpara Fire Station", "01901-022287"],
    ["7", "Singra Fire Station", "01901-022295"],
    ["8", "Naldanga Fire Station", "01901-022297"],
  ],
  Naogaon: [
    ["1", "Deputy Assistant Director, Naogaon", "01901-022206"],
    ["2", "Naogaon Fire Station", "01901-022255"],
    ["3", "Patnitala Fire Station", "01901-022269"],
    ["4", "Atrai Fire Station", "01901-022263"],
    ["5", "Niamatpur Fire Station", "01901-022267"],
    ["6", "Mohadevpur Fire Station", "01901-022259"],
    ["7", "Raninagar Fire Station", "01901-022271"],
    ["8", "Manda Fire Station", "01901-022265"],
    ["9", "Badalgachhi Fire Station", "01901-022277"],
    ["10", "Porsha Fire Station", "01901-022281"],
    ["11", "Dhamoirhat Fire Station", "01901-022275"],
    ["12", "Sapahar Fire Station", "01901-022273"],
  ],
  Bogura: [
    ["1", "Assistant Director, Bogura", "01901-020124"],
    ["2", "Deputy Assistant Director, Bogura", "01901-022211"],
    ["3", "Bogura Fire Station", "01901-022381"],
    ["4", "Sonatala Fire Station", "01901-022411"],
    ["5", "Sherpur Fire Station", "01901-022405"],
    ["6", "Dhunat Fire Station", "01901-022391"],
    ["7", "Sariakandi Fire Station", "01901-022403"],
    ["8", "Gabtali Fire Station", "01901-022395"],
    ["9", "Shibganj Fire Station", "01901-022407"],
    ["10", "Kahaloo Fire Station", "01901-022399"],
    ["11", "Nandigram Fire Station", "01901-022401"],
    ["12", "Adamdighi Fire Station", "01901-022387"],
    ["13", "Dupchanchia Fire Station", "01901-022393"],
    ["14", "Shajahanpur Fire Station", "01901-022413"],
  ],
  Joypurhat: [
    ["1", "Deputy Assistant Director, Joypurhat", "01901-022208"],
    ["2", "Joypurhat Fire Station", "01901-022299"],
    ["3", "Akkelpur Fire Station", "01901-022301"],
    ["4", "Panchbibi Fire Station", "01901-022305"],
    ["5", "Kalai Fire Station", "01901-022307"],
    ["6", "Khetlal Fire Station", "01901-022303"],
  ],
  Pabna: [
    ["1", "Assistant Director, Pabna", "01901-020126"],
    ["2", "Deputy Assistant Director, Pabna", "01901-022209"],
    ["3", "Pabna Fire Station", "01901-022325"],
    ["4", "Ishwardi Fire Station", "01901-022335"],
    ["5", "Bera Fire Station", "01901-022329"],
    ["6", "Chatmohar Fire Station", "01901-022331"],
    ["7", "Sujanagar Fire Station", "01901-022349"],
    ["8", "Kashinathpur Fire Station", "01901-022345"],
    ["9", "Ishwardi EPZ Fire Station", "01901-022337"],
    ["10", "Santhia Fire Station", "01901-022343"],
    ["11", "Faridpur Fire Station", "01901-022333"],
    ["12", "Atgharia Fire Station", "01901-022327"],
    ["13", "Green City Fire Station", "01901-022339"],
    ["14", "Rooppur Modern Fire Station", "01901-022340"],
    ["15", "Rooppur Fire Station", "01901-022341"],
  ],
  Sirajganj: [
    ["1", "Deputy Assistant Director, Sirajganj", "01901-022210"],
    ["2", "Sirajganj Fire Station", "01901022353"],
    ["3", "Baghabari River Fire Station", "01901-022371"],
    ["4", "Ullapara Fire Station", "01901-022375"],
    ["5", "Shahjadpur Fire Station", "01901-022369"],
    ["6", "Kazipur Fire Station", "01901-022363"],
    ["7", "Raiganj Fire Station", "01901-022365"],
    ["8", "Belkuchi Fire Station", "01901-022357"],
    ["9", "Kamarkhanda Fire Station", "01901-022359"],
    ["10", "Tarash Fire Station", "01901-022373"],
    ["11", "Nalka Fire Station", "01313-425824"],
  ],
};

const sylhetStations = {
  Sylhet: [
    ["01", "Deputy Director, Sylhet", "01901-020150"],
    ["02", "Assistant Director, Greater Sylhet District", "01901-020152"],
    ["03", "Deputy Assistant Director, Sylhet", "01901-023602"],
    ["04", "Sylhet Fire Station", "01901-023616"],
    ["05", "Sylhet South Fire Station", "01901-023628"],
    ["06", "Sylhet Cantonment Fire Station", "01901-023618"],
    ["07", "Beanibazar Fire Station", "01901-023634"],
    ["08", "Zakiganj Fire Station", "01901-023636"],
    ["09", "Osmani Nagar Fire Station", "01901-023638"],
    ["10", "Fenchuganj Fire Station", "01901-023640"],
    ["11", "Golapganj Fire Station", "01901-023642"],
    ["12", "Jaintiapur Fire Station", "01901-023644"],
    ["13", "Kanaighat Fire Station", "01901-023646"],
    ["14", "Bishwanath Fire Station", "01901-023648"],
    ["15", "Companiganj Fire Station", "01901-023650"],
  ],
  Sunamganj: [
    ["01", "Deputy Assistant Director, Sunamganj", "01901-023605"],
    ["02", "Sunamganj Fire Station", "01901-023698"],
    ["03", "Chhatak Fire Station", "01901-023700"],
    ["04", "Jagannathpur Fire Station", "01901-023704"],
    ["05", "South Sunamganj (Shantiganj) Fire Station", "01901-023706"],
    ["06", "Derai Fire Station", "01901-023708"],
    ["07", "Bishwamvarpur Fire Station", "01901-023710"],
    ["08", "Dowarabazar Fire Station", "01901-023712"],
    ["09", "Tahirpur Fire Station", "01901-023714"],
    ["11", "Dharmapasha Fire Station", "01901-023716"],
    ["12", "Jamalganj Fire Station", "01901-023720"],
    ["13", "Shalla Fire Station", "01901-023722"],
  ],
  Moulvibazar: [
    ["01", "Deputy Assistant Director, Moulvibazar", "01901-023603"],
    ["02", "Moulvibazar Fire Station", "01901-023658"],
    ["03", "Kulaura Fire Station", "01901-023664"],
    ["04", "Kamalganj Fire Station", "01901-023666"],
    ["05", "Sreemangal Fire Station", "01901-023668"],
    ["06", "Barlekha Fire Station", "01901-023670"],
    ["07", "Rajnagar Fire Station", "01901-023672"],
    ["08", "Juri Fire Station", "01901-023674"],
  ],
  Habiganj: [
    ["01", "Deputy Assistant Director, Habiganj", "01901-023604"],
    ["02", "Habiganj Fire Station", "01901-023678"],
    ["03", "Baniachong Fire Station", "01901-023680"],
    ["04", "Madhabpur Fire Station", "01901-023682"],
    ["05", "Nabiganj Fire Station", "01901-023686"],
    ["06", "Shayestaganj Fire Station", "01901-023688"],
    ["07", "Chunarughat Fire Station", "01901-023690"],
    ["08", "Lakhai Land cum River Fire Station", "01901023692"],
    ["09", "Bahubal Fire Station", "01901023696"],
  ],
};

const rangpurStations = {
  Rangpur: [
    ["01", "Deputy Director, Rangpur", "01901-020140"],
    ["02", "Assistant Director, Rangpur", "01901-020142"],
    ["03", "Deputy Assistant Director, Rangpur", "01901-023203"],
    ["04", "Rangpur Fire Station", "01901-023231"],
    ["05", "Haragach Fire Station", "01901-023241"],
    ["06", "Badarganj Fire Station", "01901-023235"],
    ["07", "Kaunia Fire Station", "01901-023239"],
    ["08", "Mithapukur Fire Station", "01901-023243"],
    ["09", "Pirgachha Fire Station", "01901-023245"],
    ["10", "Pirganj Fire Station", "01901-023247"],
    ["11", "Taraganj Fire Station", "01901-023249"],
    ["12", "Gangachara Fire Station", "01901-023237"],
  ],
  Gaibandha: [
    ["01", "Deputy Assistant Director, Gaibandha", "01901-023204"],
    ["02", "Gaibandha Fire Station", "01901-023337"],
    ["03", "Gobindaganj Fire Station", "01901-023325"],
    ["04", "Fulchhari Fire Station", "01901-023333"],
    ["05", "Saghata Fire Station", "01901-023332"],
    ["06", "Sundarganj Fire Station", "01901-023327"],
    ["07", "Sadullapur Fire Station", "01901-023335"],
    ["08", "Palashbari Fire Station", "01901-023329"],
  ],
  Kurigram: [
    ["01", "Deputy Assistant Director, Kurigram", "01901-023205"],
    ["02", "Kurigram Fire Station", "01901-023337"],
    ["03", "Ulipur Fire Station", "01901-023341"],
    ["04", "Nageshwari Fire Station", "01901-023343"],
    ["05", "Chilmari Fire Station", "01901-023345"],
    ["06", "Kachakata / Roumari Fire Station (PDF text: কর্িিারী/কচাকাটা)", "01901-023347"],
    ["07", "Rajarhat Fire Station", "01901-023349"],
    ["08", "Phulbari Fire Station", "01723-976767"],
    ["09", "Char Rajibpur Fire Station", "01901-023353"],
  ],
  Lalmonirhat: [
    ["01", "Deputy Assistant Director, Lalmonirhat", "01901-023206"],
    ["02", "Lalmonirhat Fire Station", "01901-023359"],
    ["03", "Patgram Fire Station", "01901-023361"],
    ["04", "Hatibandha Fire Station", "01901-023367"],
    ["05", "Kaliganj Fire Station", "01901-023365"],
    ["06", "Aditmari Fire Station", "01901-023369"],
  ],
  Nilphamari: [
    ["01", "Deputy Assistant Director, Nilphamari", "01901-023207"],
    ["02", "Nilphamari Fire Station", "01901-023307"],
    ["03", "Saidpur Fire Station", "01901-023311"],
    ["04", "Uttara EPZ Fire Station", "01901-023309"],
    ["05", "Kishoreganj Fire Station", "01901-023319"],
    ["06", "Jaldhaka Fire Station", "01901-023317"],
    ["07", "Domar Fire Station", "01901-023313"],
    ["08", "Dimla Fire Station", "01901-023321"],
    ["09", "Chilahati Fire Station", "01901-023315"],
  ],
  Dinajpur: [
    ["01", "Assistant Director, Dinajpur", "01901-020144"],
    ["02", "Deputy Assistant Director, Dinajpur", "01901-023210"],
    ["03", "Dinajpur Fire Station", "01901-023251"],
    ["04", "Parbatipur Fire Station", "01901-023259"],
    ["05", "Phulbari Fire Station", "01901-023261"],
    ["06", "Birampur Fire Station", "01901-023269"],
    ["07", "Setabganj Fire Station", "01901-023263"],
    ["08", "Hili Fire Station", "01901-023273"],
    ["09", "Birganj Fire Station", "01901-023279"],
    ["10", "Chirirbandar Fire Station", "01901-023265"],
    ["11", "Khansama Fire Station", "01901-023277"],
    ["12", "Ghoraghat Fire Station", "01901-023271"],
    ["13", "Nawabganj Fire Station", "01901-023281"],
    ["14", "Kaharole Fire Station", "01901-023275"],
    ["15", "Biral Fire Station", "01901-023283"],
  ],
  Thakurgaon: [
    ["01", "Deputy Assistant Director, Thakurgaon", "01901-023208"],
    ["02", "Thakurgaon Fire Station", "01901-023285"],
    ["03", "Pirganj Fire Station", "01901-023291"],
    ["04", "Ranisankail Fire Station", "01901-023295"],
    ["05", "Baliadangi Fire Station", "01901-023287"],
    ["06", "Haripur Fire Station", "01901-023289"],
  ],
  Panchagarh: [
    ["01", "Deputy Assistant Director, Panchagarh", "01901-023209"],
    ["02", "Panchagarh Fire Station", "01901-023297"],
    ["03", "Tetulia Fire Station", "01901-023299"],
    ["04", "Boda Fire Station", "01901-023301"],
    ["05", "Debiganj Fire Station", "01901-023303"],
    ["06", "Atwari Fire Station", "01901-023305"],
  ],
};

const mymensinghStations = {
  Mymensingh: [
    ["1", "Deputy Director, Mymensingh", "01980271354"],
    ["2", "Assistant Director, Mymensingh", "01819848030"],
    ["3", "Deputy Assistant Director, Mymensingh", "01730002353"],
    ["4", "Mymensingh Fire Station", "01901024217"],
    ["5", "Muktagachha Fire Station", "01901024225"],
    ["6", "Ishwarganj Fire Station", "01901024235"],
    ["7", "Bhaluka Fire Station", "01901024229"],
    ["8", "Fulbaria Fire Station", "01901024239"],
    ["9", "Phulpur Fire Station", "01901024241"],
    ["10", "Gafargaon Fire Station", "01901024231"],
    ["11", "Haluaghat Fire Station", "01901024243"],
    ["12", "Trishal Fire Station", "01901024245"],
    ["13", "Dhobaura Fire Station", "01901024247"],
    ["15", "Nandail Fire Station", "01901024249"],
    ["16", "Agricultural University (BAU) Fire Station", "01901024225"],
    ["17", "Gauripur Fire Station", "01901024253"],
  ],
  Jamalpur: [
    ["1", "Assistant Director, Jamalpur", "01901020174"],
    ["2", "Jamalpur Fire Station", "01901024275"],
    ["3", "Sarishabari Fire Station", "01901024293"],
    ["4", "Islampur Fire Station", "01901024285"],
    ["5", "Melandaha Fire Station", "01901024290"],
    ["6", "Dewanganj Fire Station", "01901024283"],
    ["7", "Madarganj Fire Station", "01901024289"],
    ["8", "Bakshiganj Fire Station", "01901024297"],
  ],
  Sherpur: [
    ["1", "Deputy Assistant Director, Sherpur", "01901024204"],
    ["2", "Sherpur Fire Station", "01901024299"],
    ["3", "Nalitabari Fire Station", "01901024305"],
    ["4", "Jhenaigati Fire Station", "01901024301"],
    ["5", "Sreebardi Fire Station", "01901024311"],
  ],
  Netrokona: [
    ["1", "Deputy Assistant Director, Netrokona", "01718092909"],
    ["2", "Netrokona Fire Station", "01901024255"],
    ["3", "Mohanganj Fire Station", "01901024269"],
    ["4", "Kendua Fire Station", "01901024265"],
    ["5", "Kalmakanda Fire Station", "01901024263"],
    ["6", "Madan Fire Station", "01901024267"],
    ["7", "Durgapur Fire Station", "01901024261"],
    ["8", "Atpara Fire Station", "01901024257"],
    ["9", "Barhatta Fire Station", "01901024259"],
    ["10", "Purbadhala Fire Station", "01901024271"],
  ],
};

const FireService = () => {
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const selectedStations =
    selectedDivision === "Dhaka" && selectedDistrict === "Dhaka"
      ? dhakaStations
      : selectedDivision === "Dhaka" && selectedDistrict === "Narayanganj"
        ? narayanganjStations
        : selectedDivision === "Dhaka"
          ? additionalStations[selectedDistrict] || null
          : selectedDivision === "Chattogram"
            ? chattogramStations[selectedDistrict] || null
            : selectedDivision === "Khulna"
              ? khulnaStations[selectedDistrict] || null
              : selectedDivision === "Barishal"
                ? barishalStations[selectedDistrict] || null
                : selectedDivision === "Rajshahi"
                  ? rajshahiStations[selectedDistrict] || null
                : selectedDivision === "Sylhet"
                  ? sylhetStations[selectedDistrict] || null
                : selectedDivision === "Rangpur"
                  ? rangpurStations[selectedDistrict] || null
                  : selectedDivision === "Mymensingh"
                    ? mymensinghStations[selectedDistrict] || null
                    : null;

  return (
    <div className="flex min-h-screen flex-col bg-theme">
      <EmergencyNavbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <img
          src="/fireservicebanner.jpeg"
          alt="Fire Service"
          className="h-auto w-full rounded-2xl object-contain"
        />
        <section className="mx-auto mt-6 max-w-5xl rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-sm font-semibold text-[#1C2333]">
              {selectedStations
                ? `${selectedDistrict} Fire Service Offices`
                : selectedDivision
                  ? `Select District in ${selectedDivision}`
                  : "Select Division"}
            </h1>
            {selectedStations ? (
              <button
                type="button"
                onClick={() => setSelectedDistrict("")}
                className="text-sm font-semibold text-[#c75d00] hover:underline"
              >
                Back to districts
              </button>
            ) : selectedDivision ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision("");
                  setSelectedDistrict("");
                }}
                className="text-sm font-semibold text-[#c75d00] hover:underline"
              >
                Back to divisions
              </button>
            ) : null}
          </div>
          {selectedStations ? (
            <>
              <div className="mt-4 space-y-3 sm:hidden">
                {selectedStations.map((station, index) => {
                  const [serial, name, phone] = station.length === 3
                    ? station
                    : [String(index + 1), station[0], station[1]];
                  return (
                    <article key={`${name}-${index}`} className="rounded-xl border border-gray-200 p-4">
                      <div className="flex items-start gap-3">
                        <span className="shrink-0 rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-600">{serial}</span>
                        <h2 className="min-w-0 flex-1 break-words text-sm font-semibold leading-5 text-[#1C2333]">{name}</h2>
                      </div>
                      <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="mt-3 inline-block max-w-full break-all font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">{phone}</a>
                    </article>
                  );
                })}
              </div>
              <div className="mt-4 hidden overflow-x-auto sm:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-gray-100 text-[#1C2333]">
                  <tr>
                    <th scope="col" className="border-b border-gray-300 px-4 py-3 font-bold">Serial</th>
                    <th scope="col" className="border-b border-gray-300 px-4 py-3 font-bold">Name of Office / Station</th>
                    <th scope="col" className="border-b border-gray-300 px-4 py-3 font-bold">New Contact Number</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedStations.map((station, index) => {
                    const [serial, name, phone] = station.length === 3
                      ? station
                      : [String(index + 1), station[0], station[1]];
                    return (
                    <tr key={`${name}-${index}`} className="odd:bg-white even:bg-gray-50">
                      <td className="border-b border-gray-200 px-4 py-3">{serial}</td>
                      <td className="border-b border-gray-200 px-4 py-3 font-medium text-[#1C2333]">{name}</td>
                      <td className="border-b border-gray-200 px-4 py-3">
                        <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900">{phone}</a>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            </>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {selectedDivision
              ? districtsByDivision[selectedDivision].map((district) => {
                  const isSelected = selectedDistrict === district;
                  return (
                    <button
                      key={district}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedDistrict(district)}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        isSelected
                          ? "border-[#ff7f11] bg-orange-50 text-[#9a3f00]"
                          : "border-gray-300 bg-white text-[#1C2333] hover:border-[#ff7f11] hover:bg-orange-50"
                      }`}
                    >
                      {district}
                    </button>
                  );
                })
              : divisions.map((division) => (
                <button
                  key={division}
                  type="button"
                  onClick={() => {
                    setSelectedDivision(division);
                    setSelectedDistrict("");
                  }}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-[#1C2333] transition hover:border-[#ff7f11] hover:bg-orange-50"
                >
                  {division}
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FireService;
