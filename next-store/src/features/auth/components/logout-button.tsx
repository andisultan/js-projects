"use client";

export default function LogoutButton() {
  function handleLogout() {
    alert("Logout");
  }

  return (
    <button type="button" onClick={handleLogout}>
      Logout
    </button>
  );
}
