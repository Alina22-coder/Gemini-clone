import { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets.js";
import { Context } from "../../context/Context.jsx";

export const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompt, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="sidebar-top__menu"
          src={assets.menu_icon}
          alt="sidebar menu icon"
        />
        <div onClick={() => newChat()} className="sidebar-top__new-chat">
          <img src={assets.plus_icon} alt="sidebar new chat icon" />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended ? (
          <div className="sidebar-top__recent">
            <p className="sidebar-top__recent-title">Recent</p>
            {prevPrompt.map((item, index) => {
              return (
                <div
                  onClick={() => loadPrompt(item)}
                  className="sidebar-top__recent-entry"
                >
                  <img src={assets.message_icon} alt="sidebar message icon" />
                  <p>{item.slice(0, 18)} ...</p>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-bottom__item sidebar-top__recent-entry">
          <img src={assets.question_icon} alt="sidebar question icon" />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="sidebar-bottom__item sidebar-top__recent-entry">
          <img src={assets.history_icon} alt="sidebar history icon" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="sidebar-bottom__item sidebar-top__recent-entry">
          <img src={assets.setting_icon} alt="sidebar setting icon" />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
};
