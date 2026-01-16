import { useState } from "react";
import "../styles/AvatarSelector.css";

export const avatars = [   // 👈 ahora sí lo exportamos
  "/assets/avatar1.png",
  "/assets/avatar2.png",
  "/assets/avatar3.png",
  "/assets/avatar4.png",
  "/assets/avatar5.png",
  "/assets/avatar6.png",
  "/assets/avatar7.png",
  "/assets/avatar8.png",
  "/assets/avatar9.png",
  "/assets/avatar10.png",
];

function AvatarSelector({ onSelect }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (avatar) => {
    setSelected(avatar);
    onSelect(avatar);
  };

  return (
    <div className="avatar-grid">
      {avatars.map((avatar, idx) => (
        <img
          key={idx}
          src={avatar}
          alt={`Avatar ${idx + 1}`}
          className={`avatar-img ${selected === avatar ? "selected" : ""}`}
          onClick={() => handleSelect(avatar)}
        />
      ))}
    </div>
  );
}

export default AvatarSelector;
