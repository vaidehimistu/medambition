
import React, { useMemo, useState } from "react";
import "./TopUniversitiesCarousel.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

import {
  FaGlobeAsia,
  FaMapMarkerAlt,
  FaArrowRight,
  FaUniversity,
} from "react-icons/fa";

// Existing local university photographs
import northWesternImg from "../assets/North_Western.png";
import kazanImg from "../assets/Kazan_University.jpg";
import farImg from "../assets/far1-585x295.jpg";
import kurskImg from "../assets/kursk.png";
import petroImg from "../assets/petro.png";
import CrimeanImg from "../assets/crimea.png";
import munichImg from "../assets/munich.png";
import chariteImg from "../assets/charite.png";

// Actual campus photographs from Wikimedia Commons
const aiimsImg =
  "https://commons.wikimedia.org/wiki/Special:FilePath/AIIMS.jpg";

const cmcImg =
  "https://commons.wikimedia.org/wiki/Special:FilePath/CMC%20Hospital%20Campus.jpg";

const universityDataByCountry = {
  India: [
    {
      name: "All India Institute of Medical Sciences (AIIMS)",
      location: "New Delhi, India",
      image: aiimsImg,
    },
    {
      name: "Christian Medical College (CMC)",
      location: "Vellore, India",
      image: cmcImg,
    },
    {
      name: "Institute of Medical Sciences, Banaras Hindu University",
      location: "Varanasi, India",
      image: null,
    },
    {
      name: "Amrita Institute of Medical Sciences",
      location: "Kochi, India",
      image: null,
    },
    {
      name: "Jawaharlal Institute of Postgraduate Medical Education",
      location: "Puducherry, India",
      image: null,
    },
    {
      name: "Kasturba Medical College",
      location: "Manipal, India",
      image: null,
    },
    {
      name: "King George's Medical University",
      location: "Lucknow, India",
      image: null,
    },
    {
      name: "Madras Medical College",
      location: "Chennai, India",
      image: null,
    },
    {
      name: "Sri Ramachandra Institute of Higher Education and Research",
      location: "Chennai, India",
      image: null,
    },
    {
      name: "St. John's Medical College",
      location: "Bengaluru, India",
      image: null,
    },
    {
      name: "Aligarh Muslim University",
      location: "Aligarh, India",
      image: null,
    },
    {
      name: "Christian Medical College",
      location: "Ludhiana, India",
      image: null,
    },
    {
      name: "JSS Medical College",
      location: "Mysuru, India",
      image: null,
    },
    {
      name: "M. S. Ramaiah Medical College",
      location: "Bengaluru, India",
      image: null,
    },
  ],

  Russia: [
    {
      name: "North-Western State Medical University",
      location: "Saint Petersburg, Russia",
      image: northWesternImg,
    },
    {
      name: "Kazan State Medical University",
      location: "Kazan, Russia",
      image: kazanImg,
    },
    {
      name: "Far Eastern Federal University",
      location: "Vladivostok, Russia",
      image: farImg,
    },
    {
      name: "Kursk State Medical University",
      location: "Kursk, Russia",
      image: kurskImg,
    },
    {
      name: "Petrozavodsk State University",
      location: "Petrozavodsk, Russia",
      image: petroImg,
    },
    {
      name: "Crimean Federal University",
      location: "Crimea, Russia",
      image: CrimeanImg,
    },
  ],

  Germany: [
    {
      name: "Ludwig Maximilian University of Munich",
      location: "Munich, Germany",
      image: munichImg,
    },
    {
      name: "Charité – Universitätsmedizin Berlin",
      location: "Berlin, Germany",
      image: chariteImg,
    },
  ],

  Georgia: [
    {
      name: "Tbilisi State Medical University",
      location: "Tbilisi, Georgia",
      image: null,
    },
  ],

  Belarus: [
    {
      name: "Belarusian State Medical University",
      location: "Minsk, Belarus",
      image: null,
    },
  ],

  Philippines: [
    {
      name: "AMA School of Medicine",
      location: "Manila, Philippines",
      image: null,
    },
  ],

  USA: [
    {
      name: "Harvard Medical School",
      location: "Boston, USA",
      image: null,
    },
    {
      name: "University of Washington School of Medicine",
      location: "Seattle, USA",
      image: null,
    },
  ],
};

const countries = Object.keys(universityDataByCountry).filter(
  (country) => country !== "India"
);

function TopUniversitiesCarousel() {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState("All");

  const displayedUniversities = useMemo(() => {
    if (selectedRegion === "India") {
      return universityDataByCountry.India.map((uni) => ({
        ...uni,
        country: "India",
      }));
    }

    if (selectedRegion === "Abroad") {
      const selectedCountries =
        selectedCountry === "All" ? countries : [selectedCountry];

      return selectedCountries.flatMap((country) =>
        universityDataByCountry[country].map((uni) => ({
          ...uni,
          country,
        }))
      );
    }

    return Object.entries(universityDataByCountry).flatMap(
      ([country, universities]) =>
        universities.map((uni) => ({
          ...uni,
          country,
        }))
    );
  }, [selectedRegion, selectedCountry]);

  const changeRegion = (region) => {
    setSelectedRegion(region);
    setSelectedCountry("All");
  };

  return (
    <section className="university-carousel-section">
      <div className="university-container">

        {/* Heading */}
        <div className="university-heading">
          <span className="university-eyebrow">
            <FaGlobeAsia />
            EXPLORE MEDICAL EDUCATION
          </span>

          <h2>
            Explore Medical Universities
            <span> in India & Abroad</span>
          </h2>

          <p>
            Discover medical colleges and universities in India and
            international destinations. Explore institutions and understand
            the opportunities available for your medical education journey.
          </p>
        </div>

        {/* Region Filters */}
        <div className="university-region-filters">
          {["All", "India", "Abroad"].map((region) => (
            <button
              type="button"
              key={region}
              className={`region-filter ${
                selectedRegion === region ? "active" : ""
              }`}
              onClick={() => changeRegion(region)}
            >
              {region === "All"
                ? "All Universities"
                : region === "India"
                ? "Study in India"
                : "Study Abroad"}
            </button>
          ))}
        </div>

        {/* Country Filters */}
        {selectedRegion === "Abroad" && (
          <div className="university-country-filters">
            <button
              type="button"
              className={`country-filter ${
                selectedCountry === "All" ? "active" : ""
              }`}
              onClick={() => setSelectedCountry("All")}
            >
              All Countries
            </button>

            {countries.map((country) => (
              <button
                type="button"
                key={country}
                className={`country-filter ${
                  selectedCountry === country ? "active" : ""
                }`}
                onClick={() => setSelectedCountry(country)}
              >
                {country}
              </button>
            ))}
          </div>
        )}

        {/* University Cards */}
        <div className="university-slider-wrapper">
          <Swiper
            key={`${selectedRegion}-${selectedCountry}`}
            modules={[Navigation, Autoplay]}
            navigation
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            loop={displayedUniversities.length > 3}
            spaceBetween={24}
            slidesPerView={1}
            grabCursor
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
          >
            {displayedUniversities.map((uni, index) => (
              <SwiperSlide key={`${uni.name}-${index}`}>
                <article className="university-card">

                  <div className="university-image-wrapper">
                    {uni.image ? (
                      <img
                        src={uni.image}
                        alt={`${uni.name} campus`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="university-image-placeholder">
                        <FaUniversity />
                        <span>Campus Photograph</span>
                      </div>
                    )}

                    <span className="university-country-badge">
                      {uni.country}
                    </span>
                  </div>

                  <div className="university-card-content">
                    <div className="university-location">
                      <FaMapMarkerAlt />
                      <span>{uni.location}</span>
                    </div>

                    <h3>{uni.name}</h3>

                    <div className="university-card-bottom">
                      <span>Explore University</span>
                      <FaArrowRight />
                    </div>
                  </div>

                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Disclaimer */}
        <div className="university-disclaimer">
          <p>
            <strong>Important:</strong> Course availability, admission
            eligibility, recognition and licensing requirements vary by
            institution and country. Students should verify the latest
            requirements before applying.
          </p>
        </div>

       

      </div>
    </section>
  );
}

export default TopUniversitiesCarousel;
