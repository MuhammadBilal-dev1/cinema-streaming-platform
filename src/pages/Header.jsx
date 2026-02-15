import React, { useState } from "react";
import "./header.css";
import NavListItem from "../components/NavListItem";
import navListData from "../data/navListData";
import Search from "../components/Search";
import Button from "../components/Button";
import Modal from "../components/signInUpModal"; // Naya modal import kiya

const Header = () => {
  const [active, setActive] = useState(false);
  const [showModal, setShowModal] = useState(false); // Modal state

  const handleToggleMenu = () => setActive(!active);
  const handleToggleModal = () => setShowModal(!showModal);

  return (
    <>
      <header>
        <a href="/" className="logo">Cinema</a>
        
        <ul className={`nav ${active ? "active" : ""}`}>
          {navListData.map((nav) => (
            <NavListItem key={nav._id} nav={nav} />
          ))}
        </ul>
        
        <div className="search-container">
          <Search />
        </div>
        
        <div className="header-btns">
          {/* Button par click lagaya */}
          <div onClick={handleToggleModal}>
            <Button icon={<ion-icon name="log-in-outline"></ion-icon>} name='Sign in' />
          </div>
          <div className="menu-icon" onClick={handleToggleMenu}>
            <ion-icon name={active ? "close-outline" : "menu-outline"}></ion-icon>
          </div>
        </div>
      </header>

      {/* Modal component yahan call kiya */}
      <Modal show={showModal} toggle={handleToggleModal} />
    </>
  );
};

export default Header;