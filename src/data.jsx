import Img1 from "./assets/1.jpg"
import Img2 from "./assets/2.jpg"
import Img3 from "./assets/3.jpg"
import Img4 from "./assets/4.jpg"
import Img5 from "./assets/5.jpg"
import Img6 from "./assets/6.jpg"
import Img7 from "./assets/7.jpg"
import Img8 from "./assets/8.jpg"
import Img9 from "./assets/9.jpg"
import Img10 from "./assets/10.jpg"
import Img11 from "./assets/11.jpg"
import Img12 from "./assets/12.jpg"
import Img13 from "./assets/13.jpg"
import Img14 from "./assets/14.jpg"
import Img15 from "./assets/15.jpg"
import Img16 from "./assets/16.jpg"
import Img17 from "./assets/17.jpg"
import Img18 from "./assets/18.jpg"
import Img19 from "./assets/19.jpg"
import Img20 from "./assets/20.jpg"
import Img21 from "./assets/21.jpg"
import Img22 from "./assets/22.jpg"
import Img23 from "./assets/23.jpg"
import Img24 from "./assets/24.jpg"
import Img25 from "./assets/25.jpg"
import Img27 from "./assets/27.jpg"
import Img28 from "./assets/28.jpg"
import Img29 from "./assets/29.jpg"
import Img30 from "./assets/30.jpg"
import Img31 from "./assets/31.jpg"
import Img32 from "./assets/32.jpg"
import Img33 from "./assets/33.jpg"
import Img34 from "./assets/34.jpg"
import Img35 from "./assets/35.jpg"
import Img36 from "./assets/36.jpg"
import Img37 from "./assets/37.jpg"
import Img38 from "./assets/38.jpg"
import Img39 from "./assets/39.jpg"
import Img40 from "./assets/40.jpg"
import Img41 from "./assets/41.jpg"
import Img42 from "./assets/42.jpg"
import Img43 from "./assets/43.jpg"
import Img44 from "./assets/44.jpg"
import Img45 from "./assets/45.jpg"
import Img46 from "./assets/46.jpg"
import Img47 from "./assets/47.jpg"
import Img48 from "./assets/48.jpg"
import Img49 from "./assets/49.jpg"
import Img50 from "./assets/50.jpg"
import {
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle,
  CircleDollarSign,
  CirclePercent,
  CreditCard,
  Headset,
  KeyRound,
  Search,
  ShieldCheck,
} from "lucide-react"

const PROPERTIES = [
  {
    "id": "prop-001",
    "title": "2BHK Flat in Jubilee Hills, Hyderabad",
    "description": "Spacious 2bhk flat located in Jubilee Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Jubilee Hills",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "swimming pool",
      "lift",
      "power backup",
      "security"
    ],
    "photos": [Img4, Img32 , Img48, Img40],
    "reviews": 209,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "The flat is comfortable, well maintained, and conveniently located in Jubilee Hills.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.8
      }
    ],
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9147337803",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Pune Metro"
    },
    "rent": 39000
  },
  {
    "id": "prop-002",
    "title": "4BHK Villa in Hitech City, Hyderabad",
    "description": "Spacious 4bhk villa located in Hitech City, Hyderabad with modern amenities and easy access to local services.",
    "area": "Hitech City",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "lift",
      "parking"
    ],
    "photos": [Img5, Img4, Img29, Img44],
    "reviews": 161,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9138684919",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Delhi Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 87404,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Hitech City.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-003",
    "title": "2BHK Flat in Salt Lake, Kolkata",
    "description": "Spacious 2bhk flat located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "gym",
      "clubhouse",
      "lift",
      "parking"
    ],
    "photos":[ Img28, Img5, Img50, Img21],
    "reviews": 203,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9536344399",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Modern High School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 36000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Salt Lake.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-004",
    "title": "Studio Penthouse in Velachery, Chennai",
    "description": "Spacious studio penthouse located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "Studio",
    "amenities": [
      "gym",
      "garden",
      "parking",
      "power backup",
      "play area"
    ],
    "photos": [Img18, Img30, Img49, Img3],
    "reviews": 132,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9510751046",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Ryan International School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 25092,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Velachery.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-005",
    "title": "3BHK Flat in MG Road, Bangalore",
    "description": "Spacious 3bhk flat located in MG Road, Bangalore with modern amenities and easy access to local services.",
    "area": "MG Road",
    "city": "Bangalore",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "play area",
      "garden"
    ],
    "photos": [Img47, Img32, Img43, Img17],
    "reviews": 176,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9930353157",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 64800,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in MG Road.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-006",
    "title": "3BHK Flat in Hauz Khas, Delhi",
    "description": "Spacious 3bhk flat located in Hauz Khas, Delhi with modern amenities and easy access to local services.",
    "area": "Hauz Khas",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "garden",
      "swimming pool",
      "lift",
      "clubhouse",
      "gym",
      "parking"
    ],
    "photos": [Img15, Img45, Img17, Img40],
    "reviews": 167,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9944420824",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 63000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Hauz Khas.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-007",
    "title": "1BHK Bungalow in Anna Nagar, Chennai",
    "description": "Spacious 1bhk bungalow located in Anna Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Anna Nagar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "clubhouse"
    ],
    "photos": [Img1, Img47, Img12, Img8],
    "reviews": 200,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9872482077",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 28380,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Anna Nagar.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-008",
    "title": "1BHK Bungalow in Gachibowli, Hyderabad",
    "description": "Spacious 1bhk bungalow located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "garden",
      "wifi"
    ],
    "photos": [Img38, Img43, Img32, Img16],
    "reviews": 115,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9816070802",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 32120,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Gachibowli.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-009",
    "title": "2BHK Bungalow in Pimpri, Pune",
    "description": "Spacious 2bhk bungalow located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "garden",
      "power backup"
    ],
    "photos": [Img40, Img49, Img19, Img37],
    "reviews": 85,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9995205588",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 46500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Pimpri.",
        "rating": 3.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-010",
    "title": "2BHK Bungalow in Viman Nagar, Pune",
    "description": "Spacious 2bhk bungalow located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "security",
      "parking"
    ],
    "photos": [Img18, Img37, Img17, Img29],
    "reviews": 181,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9191048514",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 48000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Viman Nagar.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-011",
    "title": "3BHK Bungalow in Bandra, Mumbai",
    "description": "Spacious 3bhk bungalow located in Bandra, Mumbai with modern amenities and easy access to local services.",
    "area": "Bandra",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "clubhouse",
      "gym"
    ],
    "photos": [Img10, Img42, Img41, Img6],
    "reviews": 30,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9756350429",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 84672,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Bandra.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-012",
    "title": "4BHK Flat in Viman Nagar, Pune",
    "description": "Spacious 4bhk flat located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "gym",
      "parking",
      "swimming pool",
      "power backup",
      "security"
    ],
    "photos": [Img28, Img21, Img33, Img25],
    "reviews": 190,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9334978881",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 71500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Viman Nagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-013",
    "title": "3BHK Villa in Powai, Mumbai",
    "description": "Spacious 3bhk villa located in Powai, Mumbai with modern amenities and easy access to local services.",
    "area": "Powai",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "play area",
      "security",
      "garden",
      "clubhouse",
      "power backup"
    ],
    "photos": [Img39, Img47, Img16, Img15],
    "reviews": 126,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9991816852",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Ryan International School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 92208,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Powai.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-014",
    "title": "2BHK Penthouse in Alipore, Kolkata",
    "description": "Spacious 2bhk penthouse located in Alipore, Kolkata with modern amenities and easy access to local services.",
    "area": "Alipore",
    "city": "Kolkata",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "gym",
      "garden",
      "security",
      "swimming pool",
      "play area"
    ],
    "photos": [Img15, Img3, Img1, Img6],
    "reviews": 93,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9351785565",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Modern High School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 48060,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Alipore.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-015",
    "title": "3BHK Villa in Thane, Mumbai",
    "description": "Spacious 3bhk villa located in Thane, Mumbai with modern amenities and easy access to local services.",
    "area": "Thane",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "lift",
      "power backup",
      "wifi"
    ],
    "photos": [Img4, Img19, Img31, Img46],
    "reviews": 27,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9682624278",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 95208,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Thane.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-016",
    "title": "3BHK Penthouse in Viman Nagar, Pune",
    "description": "Spacious 3bhk penthouse located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "play area",
      "garden"
    ],
    "photos": [Img22, Img41, Img16, Img19],
    "reviews": 203,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9997356828",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 69300,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Viman Nagar.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-017",
    "title": "2BHK Penthouse in Viman Nagar, Pune",
    "description": "Spacious 2bhk penthouse located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "power backup",
      "play area"
    ],
    "photos": [Img3, Img35, Img14, Img34],
    "reviews": 197,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9829223044",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 51000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Viman Nagar.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-018",
    "title": "3BHK Flat in Madhapur, Hyderabad",
    "description": "Spacious 3bhk flat located in Madhapur, Hyderabad with modern amenities and easy access to local services.",
    "area": "Madhapur",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "lift",
      "power backup"
    ],
    "photos": [Img39, Img42, Img22, Img21],
    "reviews": 78,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9595744935",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 57600,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Madhapur.",
        "rating": 3.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-019",
    "title": "1BHK Penthouse in South Extension, Delhi",
    "description": "Spacious 1bhk penthouse located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "lift",
      "security",
      "swimming pool",
      "play area"
    ],
    "photos": [Img49, Img19, Img40, Img22],
    "reviews": 101,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9155926488",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 44100,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in South Extension.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-020",
    "title": "1BHK Bungalow in Salt Lake, Kolkata",
    "description": "Spacious 1bhk bungalow located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "parking",
      "gym",
      "clubhouse",
      "wifi",
      "play area",
      "swimming pool"
    ],
    "photos": [Img27, Img3, Img22, Img1],
    "reviews": 77,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9334037646",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Fortis Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 30640,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Salt Lake.",
        "rating": 3.9
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-021",
    "title": "3BHK Villa in Park Street, Kolkata",
    "description": "Spacious 3bhk villa located in Park Street, Kolkata with modern amenities and easy access to local services.",
    "area": "Park Street",
    "city": "Kolkata",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "lift",
      "swimming pool",
      "garden",
      "security"
    ],
    "photos": [Img15, Img28, Img11, Img12],
    "reviews": 195,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9502982778",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 54516,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Park Street.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-022",
    "title": "1BHK Flat in Behala, Kolkata",
    "description": "Spacious 1bhk flat located in Behala, Kolkata with modern amenities and easy access to local services.",
    "area": "Behala",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "lift",
      "swimming pool",
      "play area",
      "garden",
      "gym",
      "parking"
    ],
    "photos": [Img23, Img3, Img34, Img4],
    "reviews": 15,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9643271261",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Pune Metro"
    },
    "rent": 23500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Behala.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-023",
    "title": "2BHK Villa in T Nagar, Chennai",
    "description": "Spacious 2bhk villa located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "parking",
      "wifi",
      "garden",
      "security",
      "power backup"
    ],
    "photos": [Img11, Img13, Img24, Img40],
    "reviews": 199,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9599154414",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 45480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in T Nagar.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-024",
    "title": "3BHK Bungalow in Powai, Mumbai",
    "description": "Spacious 3bhk bungalow located in Powai, Mumbai with modern amenities and easy access to local services.",
    "area": "Powai",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "clubhouse",
      "power backup",
      "play area",
      "swimming pool",
      "gym",
      "parking"
    ],
    "photos": [Img41, Img45, Img22, Img46],
    "reviews": 216,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9623502759",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 89172,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Powai.",
        "rating": 3.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-025",
    "title": "4BHK Bungalow in Hebbal, Bangalore",
    "description": "Spacious 4bhk bungalow located in Hebbal, Bangalore with modern amenities and easy access to local services.",
    "area": "Hebbal",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "4BHK",
    "amenities": [
      "lift",
      "gym",
      "power backup"
    ],
    "photos": [Img16, Img45, Img14, Img8],
    "reviews": 188,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9696115913",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 93808,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Hebbal.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-026",
    "title": "3BHK Flat in Pimpri, Pune",
    "description": "Spacious 3bhk flat located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "garden",
      "play area",
      "security"
    ],
    "photos": [Img7, Img11, Img40, Img44],
    "reviews": 202,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9670073085",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 52500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Pimpri.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-027",
    "title": "2BHK Flat in Andheri, Mumbai",
    "description": "Spacious 2bhk flat located in Andheri, Mumbai with modern amenities and easy access to local services.",
    "area": "Andheri",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "play area",
      "lift",
      "parking"
    ],
    "photos": [Img35, Img2, Img49, Img13],
    "reviews": 82,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9332341238",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 55500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Andheri.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-028",
    "title": "3BHK Villa in Hauz Khas, Delhi",
    "description": "Spacious 3bhk villa located in Hauz Khas, Delhi with modern amenities and easy access to local services.",
    "area": "Hauz Khas",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "parking",
      "garden",
      "swimming pool",
      "play area"
    ],
    "photos": [Img3, Img39, Img9, Img46],
    "reviews": 25,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9235917419",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 77340,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Hauz Khas.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-029",
    "title": "1BHK Flat in Salt Lake, Kolkata",
    "description": "Spacious 1bhk flat located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "garden",
      "security",
      "wifi",
      "gym",
      "parking",
      "lift"
    ],
    "photos": [Img1, Img37, Img16, Img15],
    "reviews": 134,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9371096600",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 26500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Salt Lake.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-030",
    "title": "Studio Bungalow in Adyar, Chennai",
    "description": "Spacious studio bungalow located in Adyar, Chennai with modern amenities and easy access to local services.",
    "area": "Adyar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "Studio",
    "amenities": [
      "parking",
      "garden",
      "lift"
    ],
    "photos": [Img16, Img11, Img6, Img38],
    "reviews": 118,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9227186396",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 23472,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Adyar.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-031",
    "title": "1BHK Villa in Hinjewadi, Pune",
    "description": "Spacious 1bhk villa located in Hinjewadi, Pune with modern amenities and easy access to local services.",
    "area": "Hinjewadi",
    "city": "Pune",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "power backup",
      "garden",
      "swimming pool",
      "wifi",
      "play area",
      "security"
    ],
    "photos": [Img3, Img32, Img31, Img42],
    "reviews": 181,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9771641650",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Modern High School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 29500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Hinjewadi.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-032",
    "title": "3BHK Bungalow in Indiranagar, Bangalore",
    "description": "Spacious 3bhk bungalow located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "clubhouse",
      "security",
      "garden",
      "swimming pool",
      "lift"
    ],
    "photos": [Img36, Img14, Img1, Img27],
    "reviews": 128,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9859088046",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 67356,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Indiranagar.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-033",
    "title": "1BHK Villa in Hebbal, Bangalore",
    "description": "Spacious 1bhk villa located in Hebbal, Bangalore with modern amenities and easy access to local services.",
    "area": "Hebbal",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "parking",
      "garden",
      "clubhouse"
    ],
    "photos": [Img35, Img29, Img7, Img8],
    "reviews": 90,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9164035859",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 36040,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Hebbal.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-034",
    "title": "1BHK Flat in Gurgaon, Delhi",
    "description": "Spacious 1bhk flat located in Gurgaon, Delhi with modern amenities and easy access to local services.",
    "area": "Gurgaon",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "garden",
      "wifi",
      "security",
      "gym",
      "swimming pool"
    ],
    "photos": [Img15, Img38, Img41, Img8],
    "reviews": 200,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9142800191",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 34500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Gurgaon.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-035",
    "title": "3BHK Penthouse in Alipore, Kolkata",
    "description": "Spacious 3bhk penthouse located in Alipore, Kolkata with modern amenities and easy access to local services.",
    "area": "Alipore",
    "city": "Kolkata",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "garden",
      "clubhouse",
      "power backup",
      "lift",
      "gym"
    ],
    "photos": [Img18, Img23, Img12, Img4],
    "reviews": 83,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9799552991",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 66984,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Alipore.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-036",
    "title": "2BHK Villa in Hinjewadi, Pune",
    "description": "Spacious 2bhk villa located in Hinjewadi, Pune with modern amenities and easy access to local services.",
    "area": "Hinjewadi",
    "city": "Pune",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "lift",
      "parking",
      "play area",
      "gym"
    ],
    "photos": [Img31, Img45, Img1, Img22],
    "reviews": 114,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9632005813",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 44250,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Hinjewadi.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-037",
    "title": "2BHK Penthouse in Indiranagar, Bangalore",
    "description": "Spacious 2bhk penthouse located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "swimming pool",
      "wifi",
      "security",
      "gym",
      "clubhouse",
      "lift"
    ],
    "photos": [Img12, Img48, Img32, Img11],
    "reviews": 139,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9488457631",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 56940,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Indiranagar.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-038",
    "title": "Studio Flat in South Extension, Delhi",
    "description": "Spacious studio flat located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "Studio",
    "amenities": [
      "lift",
      "swimming pool",
      "gym",
      "play area",
      "clubhouse"
    ],
    "photos": [Img1, Img40, Img39, Img22],
    "reviews": 116,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9691458887",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 22500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in South Extension.",
        "rating": 3.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-039",
    "title": "1BHK Penthouse in Pimpri, Pune",
    "description": "Spacious 1bhk penthouse located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "garden",
      "power backup",
      "security"
    ],
    "photos": [Img20, Img25, Img33, Img22],
    "reviews": 153,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9607042130",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 37500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Pimpri.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-040",
    "title": "4BHK Penthouse in Salt Lake, Kolkata",
    "description": "Spacious 4bhk penthouse located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "penthouse",
    "size": "4BHK",
    "amenities": [
      "power backup",
      "play area",
      "garden",
      "clubhouse"
    ],
    "photos": [Img42, Img50, Img3, Img28],
    "reviews": 162,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9403696046",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 87312,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Salt Lake.",
        "rating": 4.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-041",
    "title": "4BHK Flat in Noida, Delhi",
    "description": "Spacious 4bhk flat located in Noida, Delhi with modern amenities and easy access to local services.",
    "area": "Noida",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "power backup",
      "security",
      "play area",
      "clubhouse",
      "lift",
      "wifi"
    ],
    "photos": [Img46, Img8, Img13, Img11],
    "reviews": 210,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9511211819",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 84000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Noida.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-042",
    "title": "2BHK Penthouse in Besant Nagar, Chennai",
    "description": "Spacious 2bhk penthouse located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "security",
      "swimming pool",
      "parking"
    ],
    "photos": [Img2, Img42, Img41, Img24],
    "reviews": 37,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9733701411",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 49020,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Besant Nagar.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-043",
    "title": "1BHK Flat in Pimpri, Pune",
    "description": "Spacious 1bhk flat located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "lift",
      "security",
      "garden"
    ],
    "photos": [Img8, Img35, Img17, Img18],
    "reviews": 178,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9769219685",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 28000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Pimpri.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-044",
    "title": "3BHK Villa in Anna Nagar, Chennai",
    "description": "Spacious 3bhk villa located in Anna Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Anna Nagar",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "lift",
      "gym",
      "play area",
      "power backup",
      "parking"
    ],
    "photos": [Img41, Img45, Img25, Img18],
    "reviews": 37,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9901834280",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 63972,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Anna Nagar.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-045",
    "title": "3BHK Bungalow in Jayanagar, Bangalore",
    "description": "Spacious 3bhk bungalow located in Jayanagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Jayanagar",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "garden",
      "play area"
    ],
    "photos": [Img45, Img48, Img22, Img32],
    "reviews": 147,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9562446417",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 71856,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Jayanagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-046",
    "title": "2BHK Flat in Jubilee Hills, Hyderabad",
    "description": "Spacious 2bhk flat located in Jubilee Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Jubilee Hills",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "gym",
      "security",
      "parking",
      "lift",
      "clubhouse",
      "wifi"
    ],
    "photos": [Img45, Img27, Img22, Img11],
    "reviews": 217,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9374154962",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 39000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Jubilee Hills.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-047",
    "title": "3BHK Bungalow in Noida, Delhi",
    "description": "Spacious 3bhk bungalow located in Noida, Delhi with modern amenities and easy access to local services.",
    "area": "Noida",
    "city": "Delhi",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "garden",
      "security",
      "clubhouse"
    ],
    "photos": [Img12, Img24, Img10, Img7],
    "reviews": 135,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9313907621",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 72060,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Noida.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-048",
    "title": "2BHK Bungalow in Velachery, Chennai",
    "description": "Spacious 2bhk bungalow located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "power backup",
      "garden"
    ],
    "photos": [Img49, Img12, Img35, Img46],
    "reviews": 211,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9707661655",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 43320,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Velachery.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-049",
    "title": "2BHK Flat in Howrah, Kolkata",
    "description": "Spacious 2bhk flat located in Howrah, Kolkata with modern amenities and easy access to local services.",
    "area": "Howrah",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "gym",
      "garden",
      "parking"
    ],
    "photos": [Img20, Img38, Img13, Img30],
    "reviews": 177,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9204328975",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 37500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Howrah.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-050",
    "title": "3BHK Villa in Andheri, Mumbai",
    "description": "Spacious 3bhk villa located in Andheri, Mumbai with modern amenities and easy access to local services.",
    "area": "Andheri",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "play area",
      "power backup",
      "parking",
      "lift"
    ],
    "photos": [Img6, Img30, Img47, Img10],
    "reviews": 105,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9944511703",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 95208,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Andheri.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-051",
    "title": "2BHK Villa in Velachery, Chennai",
    "description": "Spacious 2bhk villa located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "security",
      "lift"
    ],
    "photos": [Img7, Img37, Img15, Img38],
    "reviews": 185,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9909763993",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 42480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Velachery.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-052",
    "title": "2BHK Villa in Noida, Delhi",
    "description": "Spacious 2bhk villa located in Noida, Delhi with modern amenities and easy access to local services.",
    "area": "Noida",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "security",
      "play area"
    ],
    "photos": [Img17, Img41, Img36, Img40],
    "reviews": 161,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9904245086",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 54600,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Noida.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-053",
    "title": "2BHK Bungalow in Gachibowli, Hyderabad",
    "description": "Spacious 2bhk bungalow located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "gym",
      "lift",
      "security",
      "play area",
      "parking",
      "clubhouse"
    ],
    "photos": [Img47, Img42, Img20, Img15],
    "reviews": 21,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9250084428",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Modern High School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 46680,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Gachibowli.",
        "rating": 3.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-054",
    "title": "3BHK Bungalow in Viman Nagar, Pune",
    "description": "Spacious 3bhk bungalow located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "power backup",
      "parking",
      "gym"
    ],
    "photos": [Img27, Img18, Img5, Img19],
    "reviews": 169,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9206323670",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Ryan International School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 63300,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Viman Nagar.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-055",
    "title": "2BHK Villa in Juhu, Mumbai",
    "description": "Spacious 2bhk villa located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "play area",
      "wifi"
    ],
    "photos": [Img7, Img9, Img34, Img25],
    "reviews": 82,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9485123110",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 69720,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Juhu.",
        "rating": 3.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-056",
    "title": "1BHK Penthouse in OMR, Chennai",
    "description": "Spacious 1bhk penthouse located in OMR, Chennai with modern amenities and easy access to local services.",
    "area": "OMR",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "swimming pool",
      "play area"
    ],
    "photos": [Img32, Img5, Img31, Img36],
    "reviews": 64,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9235209737",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 31680,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in OMR.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-057",
    "title": "3BHK Bungalow in Park Street, Kolkata",
    "description": "Spacious 3bhk bungalow located in Park Street, Kolkata with modern amenities and easy access to local services.",
    "area": "Park Street",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "garden",
      "parking",
      "lift",
      "wifi",
      "security"
    ],
    "photos": [Img38, Img20, Img7, Img42],
    "reviews": 18,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9218032515",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 53244,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Park Street.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-058",
    "title": "Studio Penthouse in Juhu, Mumbai",
    "description": "Spacious studio penthouse located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "Studio",
    "amenities": [
      "parking",
      "power backup"
    ],
    "photos": [Img5, Img32, Img10, Img40],
    "reviews": 133,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9222030010",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 33888,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Juhu.",
        "rating": 4.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-059",
    "title": "1BHK Flat in Lower Parel, Mumbai",
    "description": "Spacious 1bhk flat located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "garden"
    ],
    "photos": [Img19, Img33, Img25, Img48],
    "reviews": 27,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9790781796",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Pune Metro"
    },
    "rent": 40500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Lower Parel.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-060",
    "title": "2BHK Villa in Koramangala, Bangalore",
    "description": "Spacious 2bhk villa located in Koramangala, Bangalore with modern amenities and easy access to local services.",
    "area": "Koramangala",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "parking",
      "lift",
      "security"
    ],
    "photos": [Img10, Img32, Img18, Img13],
    "reviews": 152,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9770355806",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 55560,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Koramangala.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-061",
    "title": "2BHK Flat in Madhapur, Hyderabad",
    "description": "Spacious 2bhk flat located in Madhapur, Hyderabad with modern amenities and easy access to local services.",
    "area": "Madhapur",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "lift",
      "clubhouse",
      "gym",
      "security",
      "power backup"
    ],
    "photos": [Img45, Img34, Img46, Img5],
    "reviews": 128,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9544328940",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 39000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Madhapur.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-062",
    "title": "1BHK Villa in Velachery, Chennai",
    "description": "Spacious 1bhk villa located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "parking",
      "security",
      "lift",
      "swimming pool"
    ],
    "photos": [Img11, Img43, Img50, Img37],
    "reviews": 202,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9200105056",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 29820,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Velachery.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-063",
    "title": "3BHK Villa in Gachibowli, Hyderabad",
    "description": "Spacious 3bhk villa located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "play area"
    ],
    "photos": [Img34, Img28, Img16, Img46],
    "reviews": 196,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9905611583",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 67428,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Gachibowli.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-064",
    "title": "4BHK Flat in Banjara Hills, Hyderabad",
    "description": "Spacious 4bhk flat located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "security",
      "gym",
      "lift"
    ],
    "photos": [Img50, Img8, Img29, Img35],
    "reviews": 207,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9697285504",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 77300,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Banjara Hills.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-065",
    "title": "3BHK Penthouse in Besant Nagar, Chennai",
    "description": "Spacious 3bhk penthouse located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "garden",
      "clubhouse",
      "lift",
      "parking",
      "play area"
    ],
    "photos": [Img35, Img27, Img1, Img31],
    "reviews": 48,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9476908532",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 72528,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Besant Nagar.",
        "rating": 3.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-066",
    "title": "2BHK Penthouse in MG Road, Bangalore",
    "description": "Spacious 2bhk penthouse located in MG Road, Bangalore with modern amenities and easy access to local services.",
    "area": "MG Road",
    "city": "Bangalore",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "gym",
      "power backup",
      "wifi",
      "clubhouse",
      "parking",
      "lift"
    ],
    "photos": [Img18, Img28, Img23, Img43],
    "reviews": 210,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9434618074",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Modern High School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 55440,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in MG Road.",
        "rating": 4.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-067",
    "title": "3BHK Bungalow in MG Road, Bangalore",
    "description": "Spacious 3bhk bungalow located in MG Road, Bangalore with modern amenities and easy access to local services.",
    "area": "MG Road",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "garden",
      "security"
    ],
    "photos": [Img19, Img7, Img6, Img29],
    "reviews": 125,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9555282394",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 67356,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in MG Road.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-068",
    "title": "1BHK Villa in Jayanagar, Bangalore",
    "description": "Spacious 1bhk villa located in Jayanagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Jayanagar",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "security",
      "wifi",
      "garden",
      "swimming pool",
      "lift",
      "gym"
    ],
    "photos": [Img16, Img29, Img20, Img22],
    "reviews": 89,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9158821683",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Modern High School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 36040,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Jayanagar.",
        "rating": 3.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-069",
    "title": "1BHK Penthouse in Pimpri, Pune",
    "description": "Spacious 1bhk penthouse located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "parking",
      "clubhouse",
      "power backup",
      "garden",
      "play area"
    ],
    "photos": [Img5, Img29, Img1, Img24],
    "reviews": 183,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9637152602",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 37500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Pimpri.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-070",
    "title": "4BHK Villa in Jayanagar, Bangalore",
    "description": "Spacious 4bhk villa located in Jayanagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Jayanagar",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "power backup",
      "clubhouse",
      "wifi",
      "parking",
      "swimming pool",
      "gym"
    ],
    "photos": [Img22, Img19, Img1, Img5],
    "reviews": 170,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9448717183",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 98512,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Jayanagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-071",
    "title": "3BHK Penthouse in Jubilee Hills, Hyderabad",
    "description": "Spacious 3bhk penthouse located in Jubilee Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Jubilee Hills",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "lift",
      "power backup",
      "garden",
      "play area",
      "parking",
      "clubhouse"
    ],
    "photos": [Img30, Img10, Img29, Img22],
    "reviews": 142,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9936571442",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 72072,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Jubilee Hills.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-072",
    "title": "4BHK Penthouse in Besant Nagar, Chennai",
    "description": "Spacious 4bhk penthouse located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "4BHK",
    "amenities": [
      "gym",
      "lift",
      "parking"
    ],
    "photos": [Img38, Img17, Img45, Img40],
    "reviews": 51,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9311818984",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 90204,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Besant Nagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-073",
    "title": "2BHK Villa in Pimpri, Pune",
    "description": "Spacious 2bhk villa located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "play area",
      "wifi",
      "lift",
      "gym",
      "swimming pool"
    ],
    "photos": [Img19, Img30, Img42, Img4],
    "reviews": 215,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9574817290",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "National Public School",
        "Ryan International School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 47250,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Pimpri.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-074",
    "title": "2BHK Bungalow in Viman Nagar, Pune",
    "description": "Spacious 2bhk bungalow located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "swimming pool",
      "play area"
    ],
    "photos": [Img35, Img23, Img19, Img27],
    "reviews": 35,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9182389284",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 46500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Viman Nagar.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-075",
    "title": "3BHK Bungalow in Behala, Kolkata",
    "description": "Spacious 3bhk bungalow located in Behala, Kolkata with modern amenities and easy access to local services.",
    "area": "Behala",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "security",
      "gym"
    ],
    "photos": [Img50, Img10, Img28, Img37],
    "reviews": 50,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9749620068",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Ryan International School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 57744,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Behala.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-076",
    "title": "2BHK Flat in T Nagar, Chennai",
    "description": "Spacious 2bhk flat located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "gym",
      "security"
    ],
    "photos": [Img39, Img19, Img40, Img44],
    "reviews": 52,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9662714327",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 36000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in T Nagar.",
        "rating": 3.9
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-077",
    "title": "2BHK Penthouse in Hitech City, Hyderabad",
    "description": "Spacious 2bhk penthouse located in Hitech City, Hyderabad with modern amenities and easy access to local services.",
    "area": "Hitech City",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "lift",
      "play area",
      "clubhouse",
      "garden"
    ],
    "photos": [Img39, Img30, Img3, Img27],
    "reviews": 197,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9515070154",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 52980,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Hitech City.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-078",
    "title": "2BHK Flat in Juhu, Mumbai",
    "description": "Spacious 2bhk flat located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "power backup",
      "parking",
      "lift",
      "wifi"
    ],
    "photos": [Img11, Img12, Img23, Img44],
    "reviews": 96,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9504456327",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 57000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Juhu.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-079",
    "title": "2BHK Bungalow in Dwarka, Delhi",
    "description": "Spacious 2bhk bungalow located in Dwarka, Delhi with modern amenities and easy access to local services.",
    "area": "Dwarka",
    "city": "Delhi",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "gym",
      "play area",
      "security"
    ],
    "photos": [Img1, Img49, Img39, Img15],
    "reviews": 51,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9343248743",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "St. Mary’s School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hitech City Metro"
    },
    "rent": 54900,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Dwarka.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-080",
    "title": "Studio Bungalow in MG Road, Bangalore",
    "description": "Spacious studio bungalow located in MG Road, Bangalore with modern amenities and easy access to local services.",
    "area": "MG Road",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "Studio",
    "amenities": [
      "clubhouse",
      "parking",
      "power backup",
      "lift"
    ],
    "photos": [Img16, Img27, Img40, Img17],
    "reviews": 209,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9294181873",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 26384,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in MG Road.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-081",
    "title": "2BHK Flat in Besant Nagar, Chennai",
    "description": "Spacious 2bhk flat located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "security",
      "garden",
      "clubhouse"
    ],
    "photos": [Img18, Img44, Img29, Img10],
    "reviews": 219,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9673390109",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 36000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Besant Nagar.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-082",
    "title": "3BHK Flat in New Town, Kolkata",
    "description": "Spacious 3bhk flat located in New Town, Kolkata with modern amenities and easy access to local services.",
    "area": "New Town",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "power backup",
      "parking",
      "clubhouse",
      "lift",
      "garden"
    ],
    "photos": [Img3, Img34, Img19, Img45],
    "reviews": 135,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9368438908",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "National Public School",
        "St. Mary’s School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 47700,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in New Town.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-083",
    "title": "2BHK Flat in Park Street, Kolkata",
    "description": "Spacious 2bhk flat located in Park Street, Kolkata with modern amenities and easy access to local services.",
    "area": "Park Street",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "security",
      "wifi",
      "parking",
      "power backup"
    ],
    "photos": [Img33, Img14, Img22, Img10],
    "reviews": 68,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9198476695",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 36000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Park Street.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-084",
    "title": "3BHK Penthouse in Hauz Khas, Delhi",
    "description": "Spacious 3bhk penthouse located in Hauz Khas, Delhi with modern amenities and easy access to local services.",
    "area": "Hauz Khas",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "lift",
      "play area",
      "gym",
      "swimming pool",
      "parking"
    ],
    "photos": [Img37, Img10, Img29, Img35],
    "reviews": 214,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9867407868",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Ryan International School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 87660,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Hauz Khas.",
        "rating": 4.1
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-085",
    "title": "3BHK Bungalow in Behala, Kolkata",
    "description": "Spacious 3bhk bungalow located in Behala, Kolkata with modern amenities and easy access to local services.",
    "area": "Behala",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "security",
      "swimming pool",
      "lift",
      "wifi",
      "parking"
    ],
    "photos": [Img47, Img20, Img5, Img22],
    "reviews": 198,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9996534803",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 57744,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Behala.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-086",
    "title": "1BHK Villa in Koramangala, Bangalore",
    "description": "Spacious 1bhk villa located in Koramangala, Bangalore with modern amenities and easy access to local services.",
    "area": "Koramangala",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "power backup",
      "security",
      "lift"
    ],
    "photos": [Img8, Img15, Img22, Img50],
    "reviews": 164,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9998386592",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 33040,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Koramangala.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-087",
    "title": "1BHK Bungalow in Juhu, Mumbai",
    "description": "Spacious 1bhk bungalow located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "swimming pool",
      "play area",
      "gym",
      "garden",
      "security"
    ],
    "photos": [Img39, Img41, Img2, Img43],
    "reviews": 146,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9813363254",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 41820,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Juhu.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-088",
    "title": "3BHK Bungalow in Indiranagar, Bangalore",
    "description": "Spacious 3bhk bungalow located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "power backup",
      "play area",
      "parking",
      "security"
    ],
    "photos": [Img16, Img13, Img49, Img40],
    "reviews": 100,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9483426624",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 68856,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Indiranagar.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-089",
    "title": "3BHK Bungalow in Gachibowli, Hyderabad",
    "description": "Spacious 3bhk bungalow located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "security",
      "clubhouse",
      "parking"
    ],
    "photos": [Img45, Img22, Img2, Img24],
    "reviews": 129,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9167753684",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "National Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 65652,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Gachibowli.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-090",
    "title": "4BHK Bungalow in Noida, Delhi",
    "description": "Spacious 4bhk bungalow located in Noida, Delhi with modern amenities and easy access to local services.",
    "area": "Noida",
    "city": "Delhi",
    "propertyType": "bungalow",
    "size": "4BHK",
    "amenities": [
      "wifi",
      "security",
      "garden",
      "swimming pool",
      "play area"
    ],
    "photos": [Img39, Img25, Img4, Img34],
    "reviews": 211,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9407209235",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 100080,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Noida.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-091",
    "title": "2BHK Penthouse in Anna Nagar, Chennai",
    "description": "Spacious 2bhk penthouse located in Anna Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Anna Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "play area",
      "parking",
      "security",
      "clubhouse",
      "gym"
    ],
    "photos": [Img24, Img37, Img28, Img3],
    "reviews": 217,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9956084565",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 47520,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Anna Nagar.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-092",
    "title": "2BHK Penthouse in Dwarka, Delhi",
    "description": "Spacious 2bhk penthouse located in Dwarka, Delhi with modern amenities and easy access to local services.",
    "area": "Dwarka",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "lift",
      "play area"
    ],
    "photos": [Img43, Img31, Img47, Img36],
    "reviews": 166,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9417440983",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 60900,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Dwarka.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-093",
    "title": "3BHK Penthouse in Velachery, Chennai",
    "description": "Spacious 3bhk penthouse located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "garden",
      "swimming pool",
      "security",
      "play area",
      "gym"
    ],
    "photos": [Img14, Img23, Img40, Img38],
    "reviews": 185,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9650921917",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 69528,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Velachery.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-094",
    "title": "2BHK Bungalow in Andheri, Mumbai",
    "description": "Spacious 2bhk bungalow located in Andheri, Mumbai with modern amenities and easy access to local services.",
    "area": "Andheri",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "play area",
      "clubhouse",
      "power backup"
    ],
    "photos": [Img1, Img15, Img32, Img14],
    "reviews": 185,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9134773472",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 64980,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Andheri.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-095",
    "title": "3BHK Villa in Gachibowli, Hyderabad",
    "description": "Spacious 3bhk villa located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "play area",
      "garden",
      "gym",
      "swimming pool",
      "power backup"
    ],
    "photos": [Img10, Img22, Img21, Img18],
    "reviews": 111,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9299767568",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Modern High School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 70428,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Gachibowli.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-096",
    "title": "2BHK Bungalow in Gachibowli, Hyderabad",
    "description": "Spacious 2bhk bungalow located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "gym",
      "lift",
      "parking",
      "power backup",
      "swimming pool"
    ],
    "photos": [Img4, Img27, Img30, Img1],
    "reviews": 125,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9285388355",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 43680,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Gachibowli.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-097",
    "title": "1BHK Bungalow in Gachibowli, Hyderabad",
    "description": "Spacious 1bhk bungalow located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "parking",
      "clubhouse",
      "play area",
      "garden"
    ],
    "photos": [Img45, Img14, Img25, Img4],
    "reviews": 214,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9230311939",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 30620,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Gachibowli.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-098",
    "title": "4BHK Flat in South Extension, Delhi",
    "description": "Spacious 4bhk flat located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "parking",
      "lift",
      "wifi",
      "clubhouse",
      "gym",
      "play area"
    ],
    "photos": [Img44, Img1, Img5, Img21],
    "reviews": 159,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9541087900",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 87000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in South Extension.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-099",
    "title": "3BHK Flat in Gachibowli, Hyderabad",
    "description": "Spacious 3bhk flat located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "parking",
      "clubhouse"
    ],
    "photos": [Img42, Img17, Img25, Img43],
    "reviews": 26,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9639945876",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 59100,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Gachibowli.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-100",
    "title": "2BHK Bungalow in T Nagar, Chennai",
    "description": "Spacious 2bhk bungalow located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "garden",
      "lift",
      "parking"
    ],
    "photos": [Img31, Img16, Img30, Img35],
    "reviews": 82,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9781887358",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 46320,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in T Nagar.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-101",
    "title": "4BHK Villa in Lower Parel, Mumbai",
    "description": "Spacious 4bhk villa located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "parking",
      "clubhouse",
      "play area",
      "power backup",
      "garden",
      "swimming pool"
    ],
    "photos": [Img42, Img6, Img21, Img41],
    "reviews": 176,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9187212377",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 118944,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Lower Parel.",
        "rating": 3.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-102",
    "title": "1BHK Flat in Adyar, Chennai",
    "description": "Spacious 1bhk flat located in Adyar, Chennai with modern amenities and easy access to local services.",
    "area": "Adyar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "garden",
      "clubhouse",
      "gym",
      "lift"
    ],
    "photos": [Img48, Img32, Img41, Img21],
    "reviews": 30,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9536038528",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 25500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Adyar.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-103",
    "title": "1BHK Flat in Juhu, Mumbai",
    "description": "Spacious 1bhk flat located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "parking",
      "play area",
      "wifi",
      "security",
      "clubhouse",
      "gym"
    ],
    "photos": [Img47, Img12, Img8, Img48],
    "reviews": 155,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9916757816",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 39000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Juhu.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-104",
    "title": "4BHK Penthouse in Bandra, Mumbai",
    "description": "Spacious 4bhk penthouse located in Bandra, Mumbai with modern amenities and easy access to local services.",
    "area": "Bandra",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "4BHK",
    "amenities": [
      "swimming pool",
      "garden"
    ],
    "photos": [Img23, Img48, Img40, Img19],
    "reviews": 52,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9760756497",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "Ryan International School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 137556,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Bandra.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-105",
    "title": "2BHK Penthouse in Jubilee Hills, Hyderabad",
    "description": "Spacious 2bhk penthouse located in Jubilee Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Jubilee Hills",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "garden",
      "security",
      "swimming pool",
      "wifi",
      "gym"
    ],
    "photos": [Img11, Img8, Img41, Img20],
    "reviews": 67,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9590947659",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Modern High School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 57480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Jubilee Hills.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-106",
    "title": "2BHK Penthouse in Behala, Kolkata",
    "description": "Spacious 2bhk penthouse located in Behala, Kolkata with modern amenities and easy access to local services.",
    "area": "Behala",
    "city": "Kolkata",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "garden",
      "wifi",
      "swimming pool",
      "power backup",
      "security"
    ],
    "photos": [Img30, Img48, Img31, Img33],
    "reviews": 198,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9243811545",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Manipal Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 43560,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Behala.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-107",
    "title": "3BHK Villa in Banjara Hills, Hyderabad",
    "description": "Spacious 3bhk villa located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "garden",
      "lift",
      "gym"
    ],
    "photos": [Img4, Img9, Img24, Img23],
    "reviews": 83,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9583564328",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 65928,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Banjara Hills.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-108",
    "title": "3BHK Penthouse in Howrah, Kolkata",
    "description": "Spacious 3bhk penthouse located in Howrah, Kolkata with modern amenities and easy access to local services.",
    "area": "Howrah",
    "city": "Kolkata",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "play area",
      "parking",
      "gym",
      "garden",
      "power backup",
      "security"
    ],
    "photos": [Img12, Img33, Img16, Img13],
    "reviews": 47,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9143223380",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 63984,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Howrah.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-109",
    "title": "Studio Bungalow in Banjara Hills, Hyderabad",
    "description": "Spacious studio bungalow located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "Studio",
    "amenities": [
      "clubhouse",
      "play area",
      "parking",
      "gym"
    ],
    "photos": [Img25, Img10, Img23, Img15],
    "reviews": 163,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9893838119",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hitech City Metro"
    },
    "rent": 23428,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable Studio home with a convenient location in Banjara Hills.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-110",
    "title": "3BHK Villa in South Extension, Delhi",
    "description": "Spacious 3bhk villa located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "play area",
      "clubhouse"
    ],
    "photos": [Img13, Img36, Img6, Img30],
    "reviews": 161,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9217687031",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hitech City Metro"
    },
    "rent": 80340,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in South Extension.",
        "rating": 4.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-111",
    "title": "4BHK Flat in Banjara Hills, Hyderabad",
    "description": "Spacious 4bhk flat located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "clubhouse",
      "security"
    ],
    "photos": [Img43, Img17, Img15, Img16],
    "reviews": 170,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9662890182",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 72800,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Banjara Hills.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-112",
    "title": "3BHK Bungalow in Whitefield, Bangalore",
    "description": "Spacious 3bhk bungalow located in Whitefield, Bangalore with modern amenities and easy access to local services.",
    "area": "Whitefield",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "security",
      "play area"
    ],
    "photos": [Img10, Img31, Img34, Img11],
    "reviews": 64,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9262598077",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 67356,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Whitefield.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-113",
    "title": "1BHK Flat in T Nagar, Chennai",
    "description": "Spacious 1bhk flat located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "gym",
      "wifi",
      "play area",
      "security",
      "clubhouse",
      "garden"
    ],
    "photos": [Img32, Img2, Img43, Img14],
    "reviews": 129,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9436889280",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 27000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in T Nagar.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-114",
    "title": "2BHK Flat in Besant Nagar, Chennai",
    "description": "Spacious 2bhk flat located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "security",
      "gym",
      "lift"
    ],
    "photos": [Img33, Img44, Img46, Img47],
    "reviews": 88,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9699240979",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 40500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Besant Nagar.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-115",
    "title": "3BHK Flat in Secunderabad, Hyderabad",
    "description": "Spacious 3bhk flat located in Secunderabad, Hyderabad with modern amenities and easy access to local services.",
    "area": "Secunderabad",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "garden",
      "lift",
      "power backup",
      "gym"
    ],
    "photos": [Img41, Img15, Img33, Img36],
    "reviews": 86,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9930071496",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 60600,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Secunderabad.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-116",
    "title": "3BHK Penthouse in Gurgaon, Delhi",
    "description": "Spacious 3bhk penthouse located in Gurgaon, Delhi with modern amenities and easy access to local services.",
    "area": "Gurgaon",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "gym",
      "clubhouse",
      "garden",
      "security",
      "play area"
    ],
    "photos": [Img46, Img5, Img19, Img4],
    "reviews": 201,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9247395716",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 83160,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Gurgaon.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-117",
    "title": "3BHK Bungalow in T Nagar, Chennai",
    "description": "Spacious 3bhk bungalow located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "lift",
      "power backup"
    ],
    "photos": [Img15, Img46, Img45, Img40],
    "reviews": 186,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9870257350",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Pune Metro"
    },
    "rent": 57948,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in T Nagar.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-118",
    "title": "3BHK Penthouse in Pimpri, Pune",
    "description": "Spacious 3bhk penthouse located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "garden",
      "play area",
      "clubhouse"
    ],
    "photos": [Img29, Img24, Img38, Img21],
    "reviews": 34,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9163525343",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 72300,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Pimpri.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-119",
    "title": "3BHK Bungalow in Powai, Mumbai",
    "description": "Spacious 3bhk bungalow located in Powai, Mumbai with modern amenities and easy access to local services.",
    "area": "Powai",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "swimming pool",
      "power backup",
      "security"
    ],
    "photos": [Img49, Img4, Img12, Img39],
    "reviews": 86,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9904236062",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 89172,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Powai.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-120",
    "title": "1BHK Penthouse in South Extension, Delhi",
    "description": "Spacious 1bhk penthouse located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "security",
      "parking",
      "power backup",
      "garden",
      "gym"
    ],
    "photos": [Img27, Img29, Img25, Img9],
    "reviews": 96,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9307029662",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Modern High School",
        "Ryan International School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 45600,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in South Extension.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-121",
    "title": "2BHK Villa in Velachery, Chennai",
    "description": "Spacious 2bhk villa located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "gym",
      "parking",
      "garden"
    ],
    "photos": [Img43, Img39, Img2, Img13],
    "reviews": 143,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9535391971",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 42480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Velachery.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-122",
    "title": "2BHK Flat in Hauz Khas, Delhi",
    "description": "Spacious 2bhk flat located in Hauz Khas, Delhi with modern amenities and easy access to local services.",
    "area": "Hauz Khas",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "garden",
      "power backup"
    ],
    "photos": [Img11, Img6, Img20, Img50],
    "reviews": 96,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9579678614",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 46500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Hauz Khas.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-123",
    "title": "1BHK Villa in Gurgaon, Delhi",
    "description": "Spacious 1bhk villa located in Gurgaon, Delhi with modern amenities and easy access to local services.",
    "area": "Gurgaon",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "swimming pool",
      "lift",
      "security"
    ],
    "photos": [Img20, Img22, Img38, Img21],
    "reviews": 140,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9271494637",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 38400,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Gurgaon.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-124",
    "title": "2BHK Bungalow in Banjara Hills, Hyderabad",
    "description": "Spacious 2bhk bungalow located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "parking",
      "security",
      "clubhouse"
    ],
    "photos": [Img5, Img2, Img14, Img19],
    "reviews": 107,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9902874167",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 48180,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Banjara Hills.",
        "rating": 4.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-125",
    "title": "3BHK Flat in OMR, Chennai",
    "description": "Spacious 3bhk flat located in OMR, Chennai with modern amenities and easy access to local services.",
    "area": "OMR",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "security"
    ],
    "photos": [Img28, Img29, Img30, Img36],
    "reviews": 156,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9855663125",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Modern High School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 56400,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in OMR.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-126",
    "title": "3BHK Flat in Bandra, Mumbai",
    "description": "Spacious 3bhk flat located in Bandra, Mumbai with modern amenities and easy access to local services.",
    "area": "Bandra",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "security",
      "lift",
      "play area"
    ],
    "photos": [Img13, Img44, Img2, Img18],
    "reviews": 35,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9869784803",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 75600,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Bandra.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-127",
    "title": "2BHK Villa in Shivaji Nagar, Pune",
    "description": "Spacious 2bhk villa located in Shivaji Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Shivaji Nagar",
    "city": "Pune",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "security"
    ],
    "photos": [Img37, Img45, Img30, Img6],
    "reviews": 17,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9966418765",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 45750,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Shivaji Nagar.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-128",
    "title": "2BHK Penthouse in Hinjewadi, Pune",
    "description": "Spacious 2bhk penthouse located in Hinjewadi, Pune with modern amenities and easy access to local services.",
    "area": "Hinjewadi",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "swimming pool"
    ],
    "photos": [Img35, Img13, Img42, Img30],
    "reviews": 116,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9606882594",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 52500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Hinjewadi.",
        "rating": 3.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-129",
    "title": "2BHK Bungalow in New Town, Kolkata",
    "description": "Spacious 2bhk bungalow located in New Town, Kolkata with modern amenities and easy access to local services.",
    "area": "New Town",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "lift",
      "wifi",
      "parking",
      "play area",
      "security"
    ],
    "photos": [Img2, Img4, Img22, Img45],
    "reviews": 112,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9291634595",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 41460,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in New Town.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-130",
    "title": "2BHK Villa in Pimpri, Pune",
    "description": "Spacious 2bhk villa located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "power backup",
      "wifi",
      "clubhouse",
      "security",
      "lift",
      "play area"
    ],
    "photos": [Img19, Img20, Img18, Img1],
    "reviews": 60,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9471686188",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 50250,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Pimpri.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-131",
    "title": "2BHK Villa in Andheri, Mumbai",
    "description": "Spacious 2bhk villa located in Andheri, Mumbai with modern amenities and easy access to local services.",
    "area": "Andheri",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "swimming pool"
    ],
    "photos": [Img12, Img18, Img32, Img7],
    "reviews": 24,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9741866641",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 63720,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Andheri.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-132",
    "title": "2BHK Villa in Salt Lake, Kolkata",
    "description": "Spacious 2bhk villa located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "garden",
      "gym"
    ],
    "photos": [Img23, Img45, Img27, Img48],
    "reviews": 165,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9718593766",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hitech City Metro"
    },
    "rent": 40440,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Salt Lake.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-133",
    "title": "2BHK Bungalow in Powai, Mumbai",
    "description": "Spacious 2bhk bungalow located in Powai, Mumbai with modern amenities and easy access to local services.",
    "area": "Powai",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "garden",
      "swimming pool",
      "parking",
      "play area"
    ],
    "photos": [Img43, Img10, Img39, Img27],
    "reviews": 24,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9558703133",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Manipal Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 63480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Powai.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-134",
    "title": "3BHK Penthouse in Juhu, Mumbai",
    "description": "Spacious 3bhk penthouse located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "parking",
      "wifi",
      "security",
      "lift",
      "power backup"
    ],
    "photos": [Img32, Img13, Img18, Img23],
    "reviews": 130,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9859754807",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 104292,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Juhu.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-135",
    "title": "Studio Villa in Baner, Pune",
    "description": "Spacious studio villa located in Baner, Pune with modern amenities and easy access to local services.",
    "area": "Baner",
    "city": "Pune",
    "propertyType": "villa",
    "size": "Studio",
    "amenities": [
      "gym",
      "play area",
      "lift",
      "clubhouse"
    ],
    "photos": [Img2, Img14, Img33, Img34],
    "reviews": 60,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9199282456",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 25175,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable Studio home with a convenient location in Baner.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-136",
    "title": "3BHK Penthouse in Lower Parel, Mumbai",
    "description": "Spacious 3bhk penthouse located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "gym",
      "security",
      "clubhouse",
      "power backup",
      "parking",
      "play area"
    ],
    "photos": [Img46, Img21, Img35, Img42],
    "reviews": 201,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9327426863",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Pune Metro"
    },
    "rent": 99792,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Lower Parel.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-137",
    "title": "1BHK Bungalow in Lower Parel, Mumbai",
    "description": "Spacious 1bhk bungalow located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "garden",
      "power backup",
      "security",
      "clubhouse"
    ],
    "photos": [Img46, Img40, Img4, Img45],
    "reviews": 104,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9485752015",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Oakridge International",
        "National Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 41820,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Lower Parel.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-138",
    "title": "4BHK Penthouse in Juhu, Mumbai",
    "description": "Spacious 4bhk penthouse located in Juhu, Mumbai with modern amenities and easy access to local services.",
    "area": "Juhu",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "4BHK",
    "amenities": [
      "power backup",
      "swimming pool",
      "gym",
      "play area"
    ],
    "photos": [Img42, Img43, Img21, Img27],
    "reviews": 161,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9117415986",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 136056,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Juhu.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-139",
    "title": "3BHK Penthouse in Shivaji Nagar, Pune",
    "description": "Spacious 3bhk penthouse located in Shivaji Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Shivaji Nagar",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "security",
      "wifi",
      "play area"
    ],
    "photos": [Img41, Img31, Img16, Img32],
    "reviews": 197,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9919652226",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 73800,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Shivaji Nagar.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-140",
    "title": "2BHK Flat in Thane, Mumbai",
    "description": "Spacious 2bhk flat located in Thane, Mumbai with modern amenities and easy access to local services.",
    "area": "Thane",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "security",
      "parking",
      "swimming pool",
      "garden",
      "clubhouse",
      "play area"
    ],
    "photos": [Img45, Img19, Img25, Img10],
    "reviews": 117,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9152091933",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 60000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Thane.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-141",
    "title": "2BHK Penthouse in Hinjewadi, Pune",
    "description": "Spacious 2bhk penthouse located in Hinjewadi, Pune with modern amenities and easy access to local services.",
    "area": "Hinjewadi",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "security"
    ],
    "photos": [Img10, Img8, Img43, Img19],
    "reviews": 148,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9623829662",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "National Public School",
        "Modern High School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 49500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Hinjewadi.",
        "rating": 3.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-142",
    "title": "3BHK Villa in Gachibowli, Hyderabad",
    "description": "Spacious 3bhk villa located in Gachibowli, Hyderabad with modern amenities and easy access to local services.",
    "area": "Gachibowli",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "power backup"
    ],
    "photos": [Img4, Img18, Img24, Img8],
    "reviews": 146,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9214908010",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 65928,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Gachibowli.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-143",
    "title": "1BHK Bungalow in South Extension, Delhi",
    "description": "Spacious 1bhk bungalow located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "play area",
      "power backup"
    ],
    "photos": [Img2, Img43, Img50, Img6],
    "reviews": 190,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9706666479",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 36600,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in South Extension.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-144",
    "title": "2BHK Bungalow in Indiranagar, Bangalore",
    "description": "Spacious 2bhk bungalow located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "power backup",
      "wifi",
      "security",
      "swimming pool",
      "play area"
    ],
    "photos": [Img40, Img39, Img24, Img11],
    "reviews": 139,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9854674236",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "National Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 51540,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Indiranagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-145",
    "title": "2BHK Penthouse in Thane, Mumbai",
    "description": "Spacious 2bhk penthouse located in Thane, Mumbai with modern amenities and easy access to local services.",
    "area": "Thane",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "security",
      "garden",
      "swimming pool",
      "clubhouse",
      "play area",
      "parking"
    ],
    "photos": [Img7, Img34, Img18, Img44],
    "reviews": 57,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9705064109",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Pune Metro"
    },
    "rent": 77280,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Thane.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-146",
    "title": "2BHK Bungalow in Jayanagar, Bangalore",
    "description": "Spacious 2bhk bungalow located in Jayanagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Jayanagar",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "gym",
      "power backup"
    ],
    "photos": [Img37, Img14, Img5, Img3],
    "reviews": 205,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9680424495",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 47040,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Jayanagar.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-147",
    "title": "3BHK Flat in Koramangala, Bangalore",
    "description": "Spacious 3bhk flat located in Koramangala, Bangalore with modern amenities and easy access to local services.",
    "area": "Koramangala",
    "city": "Bangalore",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "gym",
      "lift",
      "play area",
      "garden",
      "power backup"
    ],
    "photos": [Img42, Img32, Img8, Img13],
    "reviews": 95,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9525956648",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 60300,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Koramangala.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-148",
    "title": "1BHK Villa in Viman Nagar, Pune",
    "description": "Spacious 1bhk villa located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "clubhouse",
      "power backup",
      "lift"
    ],
    "photos": [Img29, Img28, Img8, Img35],
    "reviews": 194,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9417161302",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 32500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Viman Nagar.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-149",
    "title": "2BHK Villa in Thane, Mumbai",
    "description": "Spacious 2bhk villa located in Thane, Mumbai with modern amenities and easy access to local services.",
    "area": "Thane",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "play area",
      "clubhouse",
      "lift",
      "swimming pool",
      "power backup"
    ],
    "photos": [Img12, Img38, Img19, Img24],
    "reviews": 81,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9577531502",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "National Public School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 68220,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Thane.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-150",
    "title": "1BHK Penthouse in Madhapur, Hyderabad",
    "description": "Spacious 1bhk penthouse located in Madhapur, Hyderabad with modern amenities and easy access to local services.",
    "area": "Madhapur",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "lift",
      "swimming pool",
      "clubhouse",
      "parking",
      "garden"
    ],
    "photos": [Img7, Img37, Img24, Img8],
    "reviews": 95,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9740942859",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 40320,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Madhapur.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-151",
    "title": "3BHK Flat in Banjara Hills, Hyderabad",
    "description": "Spacious 3bhk flat located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "parking",
      "power backup",
      "lift",
      "security",
      "clubhouse"
    ],
    "photos": [Img19, Img31, Img2, Img25],
    "reviews": 28,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9388199600",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 54600,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Banjara Hills.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-152",
    "title": "3BHK Flat in Dwarka, Delhi",
    "description": "Spacious 3bhk flat located in Dwarka, Delhi with modern amenities and easy access to local services.",
    "area": "Dwarka",
    "city": "Delhi",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "security",
      "gym",
      "clubhouse"
    ],
    "photos": [Img28, Img15, Img13, Img49],
    "reviews": 113,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9245480775",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Ryan International School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 64500,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Dwarka.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-153",
    "title": "1BHK Flat in Behala, Kolkata",
    "description": "Spacious 1bhk flat located in Behala, Kolkata with modern amenities and easy access to local services.",
    "area": "Behala",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "parking",
      "garden",
      "play area",
      "wifi",
      "security",
      "lift"
    ],
    "photos": [Img38, Img43, Img42, Img21],
    "reviews": 113,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9437351729",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 25000,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Behala.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-154",
    "title": "2BHK Penthouse in Hinjewadi, Pune",
    "description": "Spacious 2bhk penthouse located in Hinjewadi, Pune with modern amenities and easy access to local services.",
    "area": "Hinjewadi",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "play area",
      "lift",
      "gym",
      "garden",
      "power backup"
    ],
    "photos": [Img34, Img15, Img45, Img13],
    "reviews": 18,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9831983367",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 54000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Hinjewadi.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-155",
    "title": "2BHK Villa in Indiranagar, Bangalore",
    "description": "Spacious 2bhk villa located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "parking",
      "garden",
      "gym",
      "clubhouse",
      "play area"
    ],
    "photos": [Img39, Img6, Img2, Img3],
    "reviews": 108,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9867979226",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 55560,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Indiranagar.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-156",
    "title": "2BHK Bungalow in Secunderabad, Hyderabad",
    "description": "Spacious 2bhk bungalow located in Secunderabad, Hyderabad with modern amenities and easy access to local services.",
    "area": "Secunderabad",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "swimming pool",
      "play area",
      "security",
      "garden"
    ],
    "photos": [Img25, Img47, Img13, Img35],
    "reviews": 39,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9785240944",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 43680,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Secunderabad.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-157",
    "title": "1BHK Penthouse in Besant Nagar, Chennai",
    "description": "Spacious 1bhk penthouse located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "play area",
      "power backup",
      "lift",
      "swimming pool",
      "wifi"
    ],
    "photos": [Img42, Img41, Img27, Img21],
    "reviews": 144,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9338371847",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 33180,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Besant Nagar.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-158",
    "title": "2BHK Villa in Viman Nagar, Pune",
    "description": "Spacious 2bhk villa located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "parking",
      "play area",
      "swimming pool",
      "gym",
      "power backup"
    ],
    "photos": [Img13, Img39, Img2, Img42],
    "reviews": 33,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9546650213",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Modern High School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 47250,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Viman Nagar.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-159",
    "title": "4BHK Bungalow in Jubilee Hills, Hyderabad",
    "description": "Spacious 4bhk bungalow located in Jubilee Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Jubilee Hills",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "4BHK",
    "amenities": [
      "security",
      "lift",
      "clubhouse",
      "play area"
    ],
    "photos": [Img24, Img36, Img45, Img40],
    "reviews": 88,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9585811477",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 86036,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Jubilee Hills.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-160",
    "title": "Studio Villa in Park Street, Kolkata",
    "description": "Spacious studio villa located in Park Street, Kolkata with modern amenities and easy access to local services.",
    "area": "Park Street",
    "city": "Kolkata",
    "propertyType": "villa",
    "size": "Studio",
    "amenities": [
      "wifi",
      "parking",
      "clubhouse"
    ],
    "photos": [Img39, Img6, Img40, Img41],
    "reviews": 130,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9701133236",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 22874,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Park Street.",
        "rating": 3.8
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-161",
    "title": "2BHK Penthouse in Viman Nagar, Pune",
    "description": "Spacious 2bhk penthouse located in Viman Nagar, Pune with modern amenities and easy access to local services.",
    "area": "Viman Nagar",
    "city": "Pune",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "gym"
    ],
    "photos": [Img14, Img28, Img34, Img22],
    "reviews": 13,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9735873300",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 49500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Viman Nagar.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.1
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.4
      }
    ]
  },
  {
    "id": "prop-162",
    "title": "4BHK Flat in Hebbal, Bangalore",
    "description": "Spacious 4bhk flat located in Hebbal, Bangalore with modern amenities and easy access to local services.",
    "area": "Hebbal",
    "city": "Bangalore",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "play area",
      "clubhouse",
      "gym"
    ],
    "photos": [Img16, Img2, Img15, Img35],
    "reviews": 137,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9222358216",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 79900,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Hebbal.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-163",
    "title": "1BHK Penthouse in Jayanagar, Bangalore",
    "description": "Spacious 1bhk penthouse located in Jayanagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Jayanagar",
    "city": "Bangalore",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "security",
      "parking",
      "garden",
      "clubhouse"
    ],
    "photos": [Img41, Img22, Img20, Img42],
    "reviews": 92,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9191001735",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 39960,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Jayanagar.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-164",
    "title": "3BHK Flat in Lower Parel, Mumbai",
    "description": "Spacious 3bhk flat located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "parking",
      "clubhouse",
      "gym",
      "lift"
    ],
    "photos": [Img16, Img36, Img19, Img48],
    "reviews": 177,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9782364690",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 80100,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Lower Parel.",
        "rating": 4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-165",
    "title": "2BHK Penthouse in South Extension, Delhi",
    "description": "Spacious 2bhk penthouse located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "swimming pool",
      "play area",
      "clubhouse",
      "gym",
      "lift",
      "wifi"
    ],
    "photos": [Img36, Img8, Img41, Img18],
    "reviews": 138,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9702994164",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Modern High School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 65400,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in South Extension.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-166",
    "title": "4BHK Flat in Hitech City, Hyderabad",
    "description": "Spacious 4bhk flat located in Hitech City, Hyderabad with modern amenities and easy access to local services.",
    "area": "Hitech City",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "4BHK",
    "amenities": [
      "garden",
      "swimming pool",
      "clubhouse"
    ],
    "photos": [Img41, Img27, Img7, Img21],
    "reviews": 211,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9677252858",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 72800,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Hitech City.",
        "rating": 3.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-167",
    "title": "2BHK Flat in Hitech City, Hyderabad",
    "description": "Spacious 2bhk flat located in Hitech City, Hyderabad with modern amenities and easy access to local services.",
    "area": "Hitech City",
    "city": "Hyderabad",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "play area",
      "swimming pool",
      "power backup"
    ],
    "photos": [Img5, Img4, Img19, Img50],
    "reviews": 120,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9573913756",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 40500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Hitech City.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-168",
    "title": "1BHK Flat in Salt Lake, Kolkata",
    "description": "Spacious 1bhk flat located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "lift",
      "gym",
      "wifi",
      "power backup",
      "play area"
    ],
    "photos": [Img19, Img37, Img30, Img24],
    "reviews": 193,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9839951555",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 25000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Salt Lake.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-169",
    "title": "2BHK Bungalow in Salt Lake, Kolkata",
    "description": "Spacious 2bhk bungalow located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "play area",
      "wifi",
      "garden",
      "security",
      "power backup",
      "lift"
    ],
    "photos": [Img6, Img18, Img13, Img22],
    "reviews": 158,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9855971970",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "MG Road Metro"
    },
    "rent": 41460,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Salt Lake.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-170",
    "title": "3BHK Penthouse in Gurgaon, Delhi",
    "description": "Spacious 3bhk penthouse located in Gurgaon, Delhi with modern amenities and easy access to local services.",
    "area": "Gurgaon",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "parking",
      "gym",
      "clubhouse"
    ],
    "photos": [Img5, Img48, Img43, Img7],
    "reviews": 206,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9445848708",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Delhi Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 89160,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Gurgaon.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-171",
    "title": "3BHK Penthouse in Anna Nagar, Chennai",
    "description": "Spacious 3bhk penthouse located in Anna Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Anna Nagar",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "security",
      "lift",
      "wifi",
      "gym",
      "garden"
    ],
    "photos": [Img2, Img32, Img38, Img8],
    "reviews": 106,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9398742558",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 66528,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Anna Nagar.",
        "rating": 4.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-172",
    "title": "2BHK Bungalow in Anna Nagar, Chennai",
    "description": "Spacious 2bhk bungalow located in Anna Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Anna Nagar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "2BHK",
    "amenities": [
      "lift",
      "wifi",
      "power backup",
      "clubhouse"
    ],
    "photos": [Img11, Img10, Img33, Img6],
    "reviews": 80,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9985673417",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "St. Mary’s School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 41820,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Anna Nagar.",
        "rating": 3.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-173",
    "title": "2BHK Villa in New Town, Kolkata",
    "description": "Spacious 2bhk villa located in New Town, Kolkata with modern amenities and easy access to local services.",
    "area": "New Town",
    "city": "Kolkata",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "swimming pool",
      "clubhouse",
      "lift",
      "play area"
    ],
    "photos": [Img21, Img43, Img50, Img40],
    "reviews": 52,
    "owner": {
      "name": "Sanjay Mehta",
      "phone": "+91 9117481970",
      "email": "sanjay.mehta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 41940,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in New Town.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-174",
    "title": "Studio Bungalow in Velachery, Chennai",
    "description": "Spacious studio bungalow located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "Studio",
    "amenities": [
      "garden",
      "lift",
      "play area"
    ],
    "photos": [Img48, Img41, Img49, Img15],
    "reviews": 178,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9188498371",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Ryan International School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Bandra Metro"
    },
    "rent": 21972,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Velachery.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-175",
    "title": "3BHK Flat in Pimpri, Pune",
    "description": "Spacious 3bhk flat located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "lift",
      "swimming pool"
    ],
    "photos": [Img10, Img4, Img38, Img47],
    "reviews": 163,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9611967311",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "Oakridge International"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 58500,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Pimpri.",
        "rating": 3.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-176",
    "title": "2BHK Villa in Saket, Delhi",
    "description": "Spacious 2bhk villa located in Saket, Delhi with modern amenities and easy access to local services.",
    "area": "Saket",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "parking",
      "security",
      "lift",
      "wifi",
      "gym"
    ],
    "photos": [Img17, Img5, Img10, Img34],
    "reviews": 38,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9884651200",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 53100,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Saket.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-177",
    "title": "3BHK Villa in T Nagar, Chennai",
    "description": "Spacious 3bhk villa located in T Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "T Nagar",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "wifi",
      "swimming pool"
    ],
    "photos": [Img31, Img24, Img48, Img3],
    "reviews": 101,
    "owner": {
      "name": "Dinesh Khanna",
      "phone": "+91 9797953888",
      "email": "dinesh.khanna@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Modern High School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 60972,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in T Nagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-178",
    "title": "Studio Bungalow in Baner, Pune",
    "description": "Spacious studio bungalow located in Baner, Pune with modern amenities and easy access to local services.",
    "area": "Baner",
    "city": "Pune",
    "propertyType": "bungalow",
    "size": "Studio",
    "amenities": [
      "lift",
      "parking"
    ],
    "photos": [Img37, Img5, Img7, Img38],
    "reviews": 101,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9733050169",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Modern High School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 21200,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable Studio home with a convenient location in Baner.",
        "rating": 4.2
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.6
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.9
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The Studio layout is practical, and the neighborhood is convenient.",
        "rating": 4.5
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.8
      }
    ]
  },
  {
    "id": "prop-179",
    "title": "3BHK Villa in Lower Parel, Mumbai",
    "description": "Spacious 3bhk villa located in Lower Parel, Mumbai with modern amenities and easy access to local services.",
    "area": "Lower Parel",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "clubhouse",
      "garden",
      "swimming pool",
      "power backup",
      "play area",
      "parking"
    ],
    "photos": [Img21, Img37, Img14, Img49],
    "reviews": 60,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9655928892",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Manipal Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 93708,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Lower Parel.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-180",
    "title": "3BHK Bungalow in Whitefield, Bangalore",
    "description": "Spacious 3bhk bungalow located in Whitefield, Bangalore with modern amenities and easy access to local services.",
    "area": "Whitefield",
    "city": "Bangalore",
    "propertyType": "bungalow",
    "size": "3BHK",
    "amenities": [
      "clubhouse",
      "lift",
      "swimming pool",
      "parking",
      "power backup"
    ],
    "photos": [Img29, Img7, Img3, Img8],
    "reviews": 157,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9515364404",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "St. Mary’s School",
        "Delhi Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "MG Road Metro"
    },
    "rent": 71856,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Whitefield.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-181",
    "title": "2BHK Villa in Hitech City, Hyderabad",
    "description": "Spacious 2bhk villa located in Hitech City, Hyderabad with modern amenities and easy access to local services.",
    "area": "Hitech City",
    "city": "Hyderabad",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "garden",
      "gym"
    ],
    "photos": [Img29, Img27, Img28, Img37],
    "reviews": 113,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9164927936",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Modern High School",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 46020,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Hitech City.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-182",
    "title": "2BHK Flat in Koregaon Park, Pune",
    "description": "Spacious 2bhk flat located in Koregaon Park, Pune with modern amenities and easy access to local services.",
    "area": "Koregaon Park",
    "city": "Pune",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "wifi",
      "parking",
      "garden",
      "swimming pool",
      "clubhouse",
      "power backup"
    ],
    "photos": [Img37, Img29, Img7, Img21],
    "reviews": 51,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9318181642",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 39000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Koregaon Park.",
        "rating": 4.6
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 5
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.9
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-183",
    "title": "1BHK Bungalow in Adyar, Chennai",
    "description": "Spacious 1bhk bungalow located in Adyar, Chennai with modern amenities and easy access to local services.",
    "area": "Adyar",
    "city": "Chennai",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "power backup",
      "gym",
      "swimming pool",
      "lift"
    ],
    "photos": [Img35, Img27, Img25, Img16],
    "reviews": 168,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9566523205",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Central Railway Station",
      "metroStation": "Esplanade Metro"
    },
    "rent": 29880,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Adyar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-184",
    "title": "1BHK Penthouse in Thane, Mumbai",
    "description": "Spacious 1bhk penthouse located in Thane, Mumbai with modern amenities and easy access to local services.",
    "area": "Thane",
    "city": "Mumbai",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "parking",
      "security"
    ],
    "photos": [Img42, Img12, Img48, Img8],
    "reviews": 196,
    "owner": {
      "name": "Vikram Reddy",
      "phone": "+91 9661572729",
      "email": "vikram.reddy@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Fortis Hospital"
      ],
      "schools": [
        "Ryan International School",
        "Delhi Public School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 52020,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Thane.",
        "rating": 3.9
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.3
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 4.6
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.2
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.5
      }
    ]
  },
  {
    "id": "prop-185",
    "title": "1BHK Villa in Koramangala, Bangalore",
    "description": "Spacious 1bhk villa located in Koramangala, Bangalore with modern amenities and easy access to local services.",
    "area": "Koramangala",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "power backup",
      "garden",
      "lift",
      "parking"
    ],
    "photos": [Img43, Img31, Img38, Img35],
    "reviews": 139,
    "owner": {
      "name": "Manish Gupta",
      "phone": "+91 9719175016",
      "email": "manish.gupta@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Ryan International School",
        "National Public School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 39040,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Koramangala.",
        "rating": 4.1
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.5
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4.8
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.4
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.7
      }
    ]
  },
  {
    "id": "prop-186",
    "title": "2BHK Penthouse in Hauz Khas, Delhi",
    "description": "Spacious 2bhk penthouse located in Hauz Khas, Delhi with modern amenities and easy access to local services.",
    "area": "Hauz Khas",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "lift",
      "clubhouse",
      "gym",
      "play area"
    ],
    "photos": [Img30, Img13, Img7, Img16],
    "reviews": 15,
    "owner": {
      "name": "Ritu Sharma",
      "phone": "+91 9102757916",
      "email": "ritu.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Ryan International School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Bandra Metro"
    },
    "rent": 59400,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Hauz Khas.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-187",
    "title": "3BHK Flat in Salt Lake, Kolkata",
    "description": "Spacious 3bhk flat located in Salt Lake, Kolkata with modern amenities and easy access to local services.",
    "area": "Salt Lake",
    "city": "Kolkata",
    "propertyType": "flat",
    "size": "3BHK",
    "amenities": [
      "power backup",
      "gym",
      "play area",
      "lift",
      "wifi",
      "parking"
    ],
    "photos": [Img41, Img37, Img31, Img11],
    "reviews": 107,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9986907524",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Modern High School",
        "National Public School"
      ],
      "airport": "Kolkata International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 47700,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Salt Lake.",
        "rating": 3.3
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Kolkata; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-188",
    "title": "1BHK Flat in Indiranagar, Bangalore",
    "description": "Spacious 1bhk flat located in Indiranagar, Bangalore with modern amenities and easy access to local services.",
    "area": "Indiranagar",
    "city": "Bangalore",
    "propertyType": "flat",
    "size": "1BHK",
    "amenities": [
      "security",
      "garden"
    ],
    "photos": [Img37, Img39, Img16, Img35],
    "reviews": 128,
    "owner": {
      "name": "Neha Verma",
      "phone": "+91 9451436694",
      "email": "neha.verma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Viviana Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 31000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Indiranagar.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-189",
    "title": "3BHK Penthouse in Banjara Hills, Hyderabad",
    "description": "Spacious 3bhk penthouse located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "3BHK",
    "amenities": [
      "play area",
      "security",
      "gym",
      "clubhouse",
      "garden"
    ],
    "photos": [Img17, Img33, Img16, Img44],
    "reviews": 116,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9261669421",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "St. Mary’s School",
        "Ryan International School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "MG Road Metro"
    },
    "rent": 76572,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 3BHK home with a convenient location in Banjara Hills.",
        "rating": 3.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-190",
    "title": "4BHK Villa in Saket, Delhi",
    "description": "Spacious 4bhk villa located in Saket, Delhi with modern amenities and easy access to local services.",
    "area": "Saket",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "garden",
      "lift",
      "gym",
      "clubhouse",
      "wifi"
    ],
    "photos": [Img15, Img8, Img6, Img50],
    "reviews": 48,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9628311983",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "National Public School",
        "Modern High School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 105120,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Saket.",
        "rating": 4.5
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.9
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.8
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  },
  {
    "id": "prop-191",
    "title": "1BHK Penthouse in Velachery, Chennai",
    "description": "Spacious 1bhk penthouse located in Velachery, Chennai with modern amenities and easy access to local services.",
    "area": "Velachery",
    "city": "Chennai",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "lift",
      "clubhouse",
      "parking",
      "play area",
      "gym"
    ],
    "photos": [Img36, Img46, Img33, Img42],
    "reviews": 123,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9735543236",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Rainbow Children’s Hospital",
        "Fortis Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Gorakhpur Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 31680,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in Velachery.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-192",
    "title": "4BHK Villa in Besant Nagar, Chennai",
    "description": "Spacious 4bhk villa located in Besant Nagar, Chennai with modern amenities and easy access to local services.",
    "area": "Besant Nagar",
    "city": "Chennai",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "play area",
      "security",
      "garden",
      "lift"
    ],
    "photos": [Img25, Img24, Img9, Img29],
    "reviews": 209,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9317661025",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Cloudnine Hospital",
        "Apollo Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "National Public School"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Pune Metro"
    },
    "rent": 80796,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 4BHK home with a convenient location in Besant Nagar.",
        "rating": 3.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 4.1
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4
      }
    ]
  },
  {
    "id": "prop-193",
    "title": "1BHK Penthouse in South Extension, Delhi",
    "description": "Spacious 1bhk penthouse located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "penthouse",
    "size": "1BHK",
    "amenities": [
      "wifi",
      "play area"
    ],
    "photos": [Img38, Img48, Img28, Img46],
    "reviews": 79,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9585242269",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Apollo Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Ryan International School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "Express Avenue"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Hitech City Metro"
    },
    "rent": 42600,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in South Extension.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.3
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.9
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 4.2
      }
    ]
  },
  {
    "id": "prop-194",
    "title": "2BHK Villa in Whitefield, Bangalore",
    "description": "Spacious 2bhk villa located in Whitefield, Bangalore with modern amenities and easy access to local services.",
    "area": "Whitefield",
    "city": "Bangalore",
    "propertyType": "villa",
    "size": "2BHK",
    "amenities": [
      "parking",
      "lift",
      "gym",
      "clubhouse"
    ],
    "photos": [Img24, Img35, Img30, Img34],
    "reviews": 88,
    "owner": {
      "name": "Kavita Joshi",
      "phone": "+91 9651323128",
      "email": "kavita.joshi@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Fortis Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Bangalore International Airport",
      "malls": [
        "Inorbit Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 54060,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Whitefield.",
        "rating": 3.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Bangalore; the home matched what was listed.",
        "rating": 4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 3.9
      }
    ]
  },
  {
    "id": "prop-195",
    "title": "2BHK Penthouse in Banjara Hills, Hyderabad",
    "description": "Spacious 2bhk penthouse located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "penthouse",
    "size": "2BHK",
    "amenities": [
      "security",
      "lift"
    ],
    "photos": [Img17, Img25, Img37, Img36],
    "reviews": 211,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9230409444",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "Oakridge International"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Chennai Central",
      "metroStation": "Esplanade Metro"
    },
    "rent": 57480,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 2BHK home with a convenient location in Banjara Hills.",
        "rating": 3.2
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The penthouse was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.6
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 3.9
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.5
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the penthouse comfortable.",
        "rating": 3.8
      }
    ]
  },
  {
    "id": "prop-196",
    "title": "2BHK Flat in Adyar, Chennai",
    "description": "Spacious 2bhk flat located in Adyar, Chennai with modern amenities and easy access to local services.",
    "area": "Adyar",
    "city": "Chennai",
    "propertyType": "flat",
    "size": "2BHK",
    "amenities": [
      "clubhouse",
      "garden",
      "lift",
      "swimming pool",
      "power backup",
      "security"
    ],
    "photos": [Img39, Img7, Img33, Img5],
    "reviews": 35,
    "owner": {
      "name": "Deepa Nair",
      "phone": "+91 9576130756",
      "email": "deepa.nair@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "National Public School",
        "Oakridge International"
      ],
      "airport": "Chennai International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "City Railway Station",
      "metroStation": "Hitech City Metro"
    },
    "rent": 36000,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 2BHK home with a convenient location in Adyar.",
        "rating": 4.3
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The flat was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.7
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Chennai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 2BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.6
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the flat comfortable.",
        "rating": 4.9
      }
    ]
  },
  {
    "id": "prop-197",
    "title": "4BHK Villa in Pimpri, Pune",
    "description": "Spacious 4bhk villa located in Pimpri, Pune with modern amenities and easy access to local services.",
    "area": "Pimpri",
    "city": "Pune",
    "propertyType": "villa",
    "size": "4BHK",
    "amenities": [
      "security",
      "swimming pool",
      "power backup",
      "play area",
      "gym"
    ],
    "photos": [Img17, Img38, Img7, Img36],
    "reviews": 59,
    "owner": {
      "name": "Rajesh Patel",
      "phone": "+91 9480043678",
      "email": "rajesh.patel@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Rainbow Children’s Hospital"
      ],
      "schools": [
        "Oakridge International",
        "Delhi Public School"
      ],
      "airport": "Pune International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hitech City Metro"
    },
    "rent": 84100,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 4BHK home with a convenient location in Pimpri.",
        "rating": 3.5
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 3.9
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Pune; the home matched what was listed.",
        "rating": 4.2
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 4BHK layout is practical, and the neighborhood is convenient.",
        "rating": 3.8
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.1
      }
    ]
  },
  {
    "id": "prop-198",
    "title": "1BHK Bungalow in Banjara Hills, Hyderabad",
    "description": "Spacious 1bhk bungalow located in Banjara Hills, Hyderabad with modern amenities and easy access to local services.",
    "area": "Banjara Hills",
    "city": "Hyderabad",
    "propertyType": "bungalow",
    "size": "1BHK",
    "amenities": [
      "security",
      "power backup",
      "clubhouse",
      "swimming pool"
    ],
    "photos": [Img25, Img5, Img49, Img29],
    "reviews": 119,
    "owner": {
      "name": "Priya Singh",
      "phone": "+91 9400407178",
      "email": "priya.singh@example.com"
    },
    "nearby": {
      "hospitals": [
        "Fortis Hospital",
        "Cloudnine Hospital"
      ],
      "schools": [
        "Delhi Public School",
        "St. Mary’s School"
      ],
      "airport": "Hyderabad International Airport",
      "malls": [
        "Forum Mall"
      ],
      "railwayStation": "Secunderabad Junction",
      "metroStation": "Esplanade Metro"
    },
    "rent": 32120,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 1BHK home with a convenient location in Banjara Hills.",
        "rating": 3.7
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The bungalow was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.1
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Hyderabad; the home matched what was listed.",
        "rating": 4.4
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the bungalow comfortable.",
        "rating": 4.3
      }
    ]
  },
  {
    "id": "prop-199",
    "title": "1BHK Villa in South Extension, Delhi",
    "description": "Spacious 1bhk villa located in South Extension, Delhi with modern amenities and easy access to local services.",
    "area": "South Extension",
    "city": "Delhi",
    "propertyType": "villa",
    "size": "1BHK",
    "amenities": [
      "security",
      "play area",
      "wifi",
      "gym",
      "parking",
      "lift"
    ],
    "photos": [Img22, Img11, Img35, Img21],
    "reviews": 19,
    "owner": {
      "name": "Amit Sharma",
      "phone": "+91 9442392183",
      "email": "amit.sharma@example.com"
    },
    "nearby": {
      "hospitals": [
        "Max Healthcare",
        "Apollo Hospital"
      ],
      "schools": [
        "Oakridge International",
        "St. Mary’s School"
      ],
      "airport": "Delhi International Airport",
      "malls": [
        "DLF Mall"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Bandra Metro"
    },
    "rent": 39900,
    "reviewDetails": [
      {
        "reviewerName": "Aarav Mehta",
        "comment": "A comfortable 1BHK home with a convenient location in South Extension.",
        "rating": 4
      },
      {
        "reviewerName": "Ananya Rao",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.4
      },
      {
        "reviewerName": "Ishaan Kapoor",
        "comment": "Good access to essentials around Delhi; the home matched what was listed.",
        "rating": 4.7
      },
      {
        "reviewerName": "Meera Nair",
        "comment": "The 1BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.3
      },
      {
        "reviewerName": "Kabir Shah",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 4.6
      }
    ]
  },
  {
    "id": "prop-200",
    "title": "3BHK Villa in Andheri, Mumbai",
    "description": "Spacious 3bhk villa located in Andheri, Mumbai with modern amenities and easy access to local services.",
    "area": "Andheri",
    "city": "Mumbai",
    "propertyType": "villa",
    "size": "3BHK",
    "amenities": [
      "gym",
      "garden",
      "swimming pool"
    ],
    "photos": [Img23, Img33, Img2, Img20],
    "reviews": 216,
    "owner": {
      "name": "Sneha Kulkarni",
      "phone": "+91 9718144695",
      "email": "sneha.kulkarni@example.com"
    },
    "nearby": {
      "hospitals": [
        "Manipal Hospital",
        "Max Healthcare"
      ],
      "schools": [
        "Delhi Public School",
        "Modern High School"
      ],
      "airport": "Mumbai International Airport",
      "malls": [
        "Phoenix Marketcity"
      ],
      "railwayStation": "Howrah Junction",
      "metroStation": "Hauz Khas Metro"
    },
    "rent": 95208,
    "reviewDetails": [
      {
        "reviewerName": "Priya Menon",
        "comment": "A comfortable 3BHK home with a convenient location in Andheri.",
        "rating": 4.4
      },
      {
        "reviewerName": "Rohan Das",
        "comment": "The villa was well maintained, and the amenities made day-to-day living easier.",
        "rating": 4.8
      },
      {
        "reviewerName": "Aditi Kulkarni",
        "comment": "Good access to essentials around Mumbai; the home matched what was listed.",
        "rating": 5
      },
      {
        "reviewerName": "Arjun Sen",
        "comment": "The 3BHK layout is practical, and the neighborhood is convenient.",
        "rating": 4.7
      },
      {
        "reviewerName": "Sana Iyer",
        "comment": "I enjoyed staying here and found the villa comfortable.",
        "rating": 5
      }
    ]
  }
];

export const FEATURES = [
  {
    title: "Verified Listings",
    icon: <BadgeCheck className="feature-icon"/>,
    description: "All listings are verified for authenticity.",
  },
  {
    title: "No Brokerage",
    icon: <CirclePercent className="feature-icon"/>,
    description: "Rent directly without paying brokerage fees.",
  },
  {
    title: "24/7 Customer Support",
    icon: <Headset className="feature-icon" />,
    description: "Get help with your rental questions at any time.",
  },
  {
    title: "Flexible Lease Terms",
    icon: <Calendar className="feature-icon"/>,
    description: "Choose lease terms that work for your needs.",
  },
  {
    title: "Wide Range of Properties",
    icon: <Building2 className="feature-icon"/>,
    description: "Explore a variety of properties to find the right fit.",
  },
  {
    title: "Transparent Pricing",
    icon: <CircleDollarSign className="feature-icon"/>,
    description: "See clear pricing details before making a decision.",
  },
  {
    title: "Easy Property Search",
    icon: <Search className="feature-icon"/>,
    description: "Find properties easily with a straightforward search.",
  },
  {
    title: "Online Rent Payments",
    icon: <CreditCard className="feature-icon"/>,
    description: "Pay your rent conveniently online.",
  },
  {
    title: "Secure Booking",
    icon: <ShieldCheck className="feature-icon"/>,
    description: "Book your property through a secure process.",
  },
  {
    title: "Move-in Assistance",
    icon: <KeyRound className="feature-icon"/>,
    description: "Get support to make your move-in smoother.",
  },
];

export default PROPERTIES;
