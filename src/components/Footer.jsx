import React from "react";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-col about">
          <h3>About Us</h3>
          <p>
            Situated in the heart city of Biratnagar, HOPE TRUST, Krishna Ganga
            Drug &amp; Alcohol Deaddiction &amp; Rehabilitation Center.
          </p>

          <ul className="contact-list">
            <li>
              <i className="fas fa-home"></i> Janapath Tole, Biratnagar, Nepal
            </li>
            <li>
              <i className="fas fa-phone"></i> +977 21 471609
            </li>
            <li>
              <i className="fas fa-envelope"></i> krishnaganga@gmail.com
            </li>
          </ul>
        </div>

        <div className="footer-col links">
          <h3>Useful Links</h3>
          <ul>
            <li>
              <a
                href="https://www.neurohospital.com.np/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Neuro Hospital,Biratnagar
              </a>
            </li>
            <li>
              <a
                href="http://www.swc.org.np/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Social Welfare Council
              </a>
            </li>
            <li>
              <a
                href="https://ncb.nepalpolice.gov.np/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Narcotics Control Bureau
              </a>
            </li>
            <li>
              <a
                href="https://www.mofa.gov.np/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Ministry of Foreign Affairs
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col map">
          <h3>Location</h3>
          <div className="map-wrap">
            <iframe
              title="Krishna Ganga Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.XXXXX"
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-inner">
          <p> {year} All Rights Reserved by Krishna Ganga HOPE TRUST.</p>
          <p className="credit">
            Site By: <a href="#">Pracas Infosys</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
