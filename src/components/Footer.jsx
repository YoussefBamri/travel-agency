import React from "react";
import styled from "styled-components";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function SimpleFooter() {
  return (
    <Footer>
      <div className="footer-content">
        <h2 className="brand">Travelo</h2>
        <p className="description">Explore the world with ease. Your journey starts here.</p>

        <div className="socials">
          <a href="#" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
        </div>

        <p className="copyright">
          &copy; {new Date().getFullYear()} Travelo. All rights reserved.
        </p>
      </div>
    </Footer>
  );
}

const Footer = styled.footer`
  background-color: #03045e;
  color: white;
  text-align: center;
  padding: 2rem 1rem;
  width: 100%;

  .footer-content {
    max-width: 800px;
    margin: 0 auto;

    .brand {
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }

    .description {
      font-size: 1rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1.5rem;
    }

    .socials {
      display: flex;
      justify-content: center;
      gap: 1.2rem;
      margin-bottom: 1rem;

      a {
        color: white;
        background: rgba(255, 255, 255, 0.1);
        padding: 0.6rem;
        border-radius: 50%;
        font-size: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s;

        &:hover {
          background: #4361ee;
        }
      }
    }

    .copyright {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.6);
    }
  }
`;
