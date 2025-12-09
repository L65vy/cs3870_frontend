import React from "react";
import { NavLink } from "react-router-dom";

const linkClassName = ({ isActive }) =>
  `nav-link border rounded-3 px-3 py-2 ${isActive ? "active bg-primary text-white" : "bg-white text-dark"}`;

export default function Sidebar() {
  return (
    <aside
      className="d-flex flex-column gap-2 p-3 bg-body-secondary h-100"
      aria-label="Sidebar navigation"
    >
      <NavLink end to="/" className={linkClassName}>
        Home
      </NavLink>
      <NavLink to="/contacts" className={linkClassName}>
        View Contacts
      </NavLink>
      <NavLink to="/add" className={linkClassName}>
        Add contact
      </NavLink>
      <NavLink to="/delete" className={linkClassName}>
        Delete contact
      </NavLink>
      <NavLink to="/update" className={linkClassName}>
        Update contact
      </NavLink>
      <NavLink to="/signup" className={linkClassName}>
        Signup
      </NavLink>
      <NavLink to="/login" className={linkClassName}>
        Login
      </NavLink>
    </aside>
  );
}
