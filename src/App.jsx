import React, { useState } from "react";


import { AiFillHome, AiOutlineCompass } from "react-icons/ai";
import {
  MdSubscriptions,
  MdOutlineVideoLibrary,
  MdHistory,
  MdOutlineWatchLater,
  MdOutlineThumbUp,
} from "react-icons/md";
import { FaMusic, FaYoutube } from "react-icons/fa";



import Logo from '../src/assets/img/logo.png'
import You from "../src/assets/img/you.png";
import Insta from "../src/assets/img/insta.png";
import Tiktok from "../src/assets/img/tiktok.png";
import Twitter from "../src/assets/img/twitter.png";
import Netflix from "../src/assets/img/netflix.png";
import Spotfy from "../src/assets/img/spotfy.png";
import Discord from "../src/assets/img/discord.png";
import Tesla from "../src/assets/img/tesla.png";


const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [users, setUsers] = useState([{ username: "Shodiyor", password: "1234567" }]);

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      onLogin();
    } else {
      alert("Username yoki parol xato!");
    }
  };

  const handleRegister = () => {
    if (username && password) {
      setUsers([...users, { username, password }]);
      alert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      setIsRegister(false);
    } else {
      alert("Username va parolni kiriting!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-800 to-pink-600">
      <div className="bg-neutral-900 p-10 rounded-3xl shadow-2xl w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-white">
          {isRegister ? "Register" : "Login"}
        </h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 rounded-lg mb-4 bg-neutral-800 text-white outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg mb-6 bg-neutral-800 text-white outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={isRegister ? handleRegister : handleLogin}
          className="w-full bg-green-600 p-3 rounded-lg hover:bg-green-700 transition mb-3"
        >
          {isRegister ? "Register" : "Login"}
        </button>
        <p
          className="text-center text-sm text-purple-400 cursor-pointer"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "Back to Login" : "Don't have an account? Register"}
        </p>
      </div>
    </div>
  );
};


const App = () => {
 const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  if (!isLoggedIn) return <LoginPage onLogin={() => setIsLoggedIn(true)} />;

  const menuItems = [
    { name: "Home", icon: <AiFillHome size={20} /> },
    { name: "Explore", icon: <AiOutlineCompass size={20} /> },
    { name: "Subscriptions", icon: <MdSubscriptions size={20} /> },
    { name: "Originals", icon: <FaYoutube size={20} /> },
    { name: "YouTube Music", icon: <FaMusic size={20} /> },
    { name: "Library", icon: <MdOutlineVideoLibrary size={20} /> },
    { name: "History", icon: <MdHistory size={20} /> },
    { name: "Your Videos", icon: <MdOutlineVideoLibrary size={20} /> },
    { name: "Watch Later", icon: <MdOutlineWatchLater size={20} /> },
    { name: "Liked Videos", icon: <MdOutlineThumbUp size={20} /> },
  ];
  
  const sites = [
    {
      id: 1,
      name: "YouTube",
      logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
      creator: "Steve Chen, Chad Hurley, Jawed Karim",
      year: "2005",
      author: "James Gouse",
      views: "15K",
      time: "1 week ago",
      img: You,
    },
    {
      id: 2,
      name: "Instagram",
      logo: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
      creator: "Kevin Systrom, Mike Krieger",
      year: "2010",
      author: "Alan Cooper",
      views: "12K",
      time: "3 days ago",
      img: Insta,
    },
    {
      id: 3,
      name: "TikTok",
      logo: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png",
      creator: "Zhang Yiming",
      year: "2016",
      author: "Anna White",
      views: "20K",
      time: "4 days ago",
      img: Tiktok,
    },

    {
      id: 4,
      name: "Netflix",
      logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAjVBMVEUAAACxBg/lCRS2Bg////9/BAp8BAroCRSqBg5hBAg3AQTrCRQ9AgWtBg+ZBQ2iBg7Nzc0pAAMzAQQuAQMQEBCPBQyRkZGEBQvCBxHp6elVVVUtLS05OTnPCBLaCBOrq6udnZ2/v79AQEBzBAlmZmZeXl5JAgUMAAAlAQNpAwlaAwgaAAFTAgchAQMZGRlECYc4AAAEcklEQVR4nO2cW3ObMBSEBRSDTRCOYwVywU5La8e13f//8yo5ibloiR9Sa5kp+5IXTfKNVgetBDni27se5vePT0tB0vLp8X7+8MEi3n++PLN4aj2/tKC+s3k+9L2GWrNZaq0/oAbE9Ealoea05Y20nJ+g2BhdGagXNkRXL9/Eww82RFc/HsSczWBrLu7ZCLbuxS82gq1f4omNYGuASPpRxQYYNWrUqP9Bm93U0m17yHZm6/WqUCrxu0om7SG3WdxVWl0VqrKY/KjoQMVeV8EE/7Z/pGkZ2VPVNocAFQP/FBlql9tQHf8YUIXtn/+bC1WpDCyqln8EKKlWtn8lGSpD/iUbKtQkUxLUX8aFilW4sqYqKhtbzZ1zqNCTeQDqb8eF0v7ZTElaD3FvXxhkMgdbjb89DyHMVBDLPAVLvc4BDKg0U8qeqSigQnnYv9X5UUWBiqXywPMzp0IZ/8BWc44KFKge/5I9FUr7l30S9ThQ2r/cflBFxZYJZfz7JOqRoIx//VGPBGX8A/W3okJp/0IU9W6oUNo/dFTOqFDav/6otyBB6alCUS+ZkqFg1IupUB6uP58MJcMALPUdFcrUH1hUKRXKPD/tqBCtbphQpv5SMFUVGUopUH8FFUrXX4iOWq9UKO0futXLqVA9USHYsva+NygY9aID49h+/kvavwws9WyfMaF6ot5eEqFOUQ/cFVcqJUKZqAAWlaesReUQ6lR/4FZBWovKKRSOeqns+ucQytQfiHpRafnnEkr7NwH++TLrTFUQuoMy9efZ9ed7MiZC4agQld2l7hQKRz3jHxHqFBVA/QUd/1xDwVuhUmVEKFN/yL+sXX9uocxVFbjVi4q2f46hjH8oKrSXumOo1JxKwa7c9s8xlJ6qMAf1V7S2GvdQamEvdH/Vqj/XUPqodQSnGj9uRgXnULG8m4JF1ao/AtTiFb1Aatafc6hUzgR41x01/XMO5WUzcQBQZcM/91DxTIgLW417qPRGIP901CNDHWympn8cqD16gVTXHwdKgM+qGlGPBLUHi6o+apGgBLjAruvP5bmvCVWBR1UgyVA34AXSOSqwoAS6VZBsqOknUZ0GJcBKX9GhwKnGT9/qjwe16/ePB3Xsv1XgQQn0AiImQZk8ddKsN+oRoQS8lWVDgW8VfM/UHxPqgD4rNlPFhBLoBZKpPyoUinqeJEMdUdTT/lGhUFTQUY8MNcFRjwuFo1587e/RP4dCUV3XHxkKRL2kkB4Xagu3GgLUojkARb04vu4/iF2E2tlMUZGRofYw6u36ft/VoNr/dIg+K05dQgVG6bE1YpYkSWTU8K+cXh0qeJd5M6NUWG3bQ5QMiqJc+VFy0onvujNVxRokrKab2fHy4LvDLs8CDRjllwd/QbeL4/byqLbuNofN5VGjRo0aNeqrGmBnl+UQe+A8iUc2gq3HYbZ6GmRTrEG2DxtWlzyjtWlJN7CHwnKAzfv+zIfb5lBTDWauluu6deZQHDSNF4fWZHTd6Xxq2rH+fOa1Y33+2WjH+heCoF2TA6GgqwAAAABJRU5ErkJggg==",
      creator: "Mathias Biilmann, Chris Bach",
      year: "2014",
      author: "Olivia Stone",
      views: "17K",
      time: "5 days ago",
      img: Netflix,
    },
    {
      id: 5,
      name: "Twitter",
      logo: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
      creator: "Jack Dorsey, Noah Glass",
      year: "2006",
      author: "Marcus Levin",
      views: "9K",
      time: "2 weeks ago",
      img: Twitter,
    },
    {
      id: 6,
      name: "Spotify",
      logo: "https://cdn-icons-png.flaticon.com/512/174/174872.png",
      creator: "Daniel Ek, Martin Lorentzon",
      year: "2006",
      author: "Maria Lopez",
      views: "42K",
      time: "3 days ago",
      img: Spotfy,
    },
    {
      id: 7,
      name: "Discord",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968756.png",
      creator: "Jason Citron, Stan Vishnevskiy",
      year: "2015",
      author: "Alex Carter",
      views: "28K",
      time: "2 weeks ago",
      img: Discord,
    },
    {
      id: 8,
      name: "Tesla",
      logo: "data:image/jpeg;base64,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",
      creator:
        "Elon Musk, JB Straubel, Martin Eberhard, Marc Tarpenning, Ian Wright",
      year: "2003",
      author: "David Green",
      views: "35K",
      time: "1 week ago",
      img: Tesla,
    },
    {
      id: 9,
      name: "Instagram",
      logo: "https://cdn-icons-png.flaticon.com/512/174/174855.png",
      creator: "Kevin Systrom, Mike Krieger",
      year: "2010",
      author: "Alan Cooper",
      views: "12K",
      time: "3 days ago",
      img: Insta,
    },
    {
      id: 10,
      name: "YouTube",
      logo: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
      creator: "Steve Chen, Chad Hurley, Jawed Karim",
      year: "2005",
      author: "James Gouse",
      views: "15K",
      time: "1 week ago",
      img: You,
    },

    {
      id: 11,
      name: "TikTok",
      logo: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png",
      creator: "Zhang Yiming",
      year: "2016",
      author: "Anna White",
      views: "20K",
      time: "4 days ago",
      img: Tiktok,
    },

    {
      id: 12,
      name: "Netflix",
      logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAjVBMVEUAAACxBg/lCRS2Bg////9/BAp8BAroCRSqBg5hBAg3AQTrCRQ9AgWtBg+ZBQ2iBg7Nzc0pAAMzAQQuAQMQEBCPBQyRkZGEBQvCBxHp6elVVVUtLS05OTnPCBLaCBOrq6udnZ2/v79AQEBzBAlmZmZeXl5JAgUMAAAlAQNpAwlaAwgaAAFTAgchAQMZGRlECYc4AAAEcklEQVR4nO2cW3ObMBSEBRSDTRCOYwVywU5La8e13f//8yo5ibloiR9Sa5kp+5IXTfKNVgetBDni27se5vePT0tB0vLp8X7+8MEi3n++PLN4aj2/tKC+s3k+9L2GWrNZaq0/oAbE9Ealoea05Y20nJ+g2BhdGagXNkRXL9/Eww82RFc/HsSczWBrLu7ZCLbuxS82gq1f4omNYGuASPpRxQYYNWrUqP9Bm93U0m17yHZm6/WqUCrxu0om7SG3WdxVWl0VqrKY/KjoQMVeV8EE/7Z/pGkZ2VPVNocAFQP/FBlql9tQHf8YUIXtn/+bC1WpDCyqln8EKKlWtn8lGSpD/iUbKtQkUxLUX8aFilW4sqYqKhtbzZ1zqNCTeQDqb8eF0v7ZTElaD3FvXxhkMgdbjb89DyHMVBDLPAVLvc4BDKg0U8qeqSigQnnYv9X5UUWBiqXywPMzp0IZ/8BWc44KFKge/5I9FUr7l30S9ThQ2r/cflBFxZYJZfz7JOqRoIx//VGPBGX8A/W3okJp/0IU9W6oUNo/dFTOqFDav/6otyBB6alCUS+ZkqFg1IupUB6uP58MJcMALPUdFcrUH1hUKRXKPD/tqBCtbphQpv5SMFUVGUopUH8FFUrXX4iOWq9UKO0futXLqVA9USHYsva+NygY9aID49h+/kvavwws9WyfMaF6ot5eEqFOUQ/cFVcqJUKZqAAWlaesReUQ6lR/4FZBWovKKRSOeqns+ucQytQfiHpRafnnEkr7NwH++TLrTFUQuoMy9efZ9ed7MiZC4agQld2l7hQKRz3jHxHqFBVA/QUd/1xDwVuhUmVEKFN/yL+sXX9uocxVFbjVi4q2f46hjH8oKrSXumOo1JxKwa7c9s8xlJ6qMAf1V7S2GvdQamEvdH/Vqj/XUPqodQSnGj9uRgXnULG8m4JF1ao/AtTiFb1Aatafc6hUzgR41x01/XMO5WUzcQBQZcM/91DxTIgLW417qPRGIP901CNDHWympn8cqD16gVTXHwdKgM+qGlGPBLUHi6o+apGgBLjAruvP5bmvCVWBR1UgyVA34AXSOSqwoAS6VZBsqOknUZ0GJcBKX9GhwKnGT9/qjwe16/ePB3Xsv1XgQQn0AiImQZk8ddKsN+oRoQS8lWVDgW8VfM/UHxPqgD4rNlPFhBLoBZKpPyoUinqeJEMdUdTT/lGhUFTQUY8MNcFRjwuFo1587e/RP4dCUV3XHxkKRL2kkB4Xagu3GgLUojkARb04vu4/iF2E2tlMUZGRofYw6u36ft/VoNr/dIg+K05dQgVG6bE1YpYkSWTU8K+cXh0qeJd5M6NUWG3bQ5QMiqJc+VFy0onvujNVxRokrKab2fHy4LvDLs8CDRjllwd/QbeL4/byqLbuNofN5VGjRo0aNeqrGmBnl+UQe+A8iUc2gq3HYbZ6GmRTrEG2DxtWlzyjtWlJN7CHwnKAzfv+zIfb5lBTDWauluu6deZQHDSNF4fWZHTd6Xxq2rH+fOa1Y33+2WjH+heCoF2TA6GgqwAAAABJRU5ErkJggg==",
      creator: "Mathias Biilmann, Chris Bach",
      year: "2014",
      author: "Olivia Stone",
      views: "17K",
      time: "5 days ago",
      img: Netflix,
    },
  ];

  const filtered =
    filter === "All" ? sites : sites.filter((s) => s.name === filter);

  return (
    <div className="flex min-h-screen bg-neutral-900 text-white">
      
      <aside className="hidden md:flex flex-col w-60 border-r border-neutral-800 p-4 space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 6H3V5H21V6ZM21 11H3V12H21V11ZM21 17H3V18H21V17Z"
                fill="white"
              />
            </svg>
          </div>
          <img src={Logo} alt="YouTube" className="w-24 h-6" />
        </div>
        {menuItems.map((item) => (
          <button
            key={item}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-neutral-800 transition"
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </aside>

      
      <div className="flex-1 flex flex-col">
        
        <header className="flex items-center justify-between px-6 py-3 border-b border-neutral-800 sticky top-0 bg-neutral-900 z-20">
          <div className="flex-1 flex items-center justify-center gap-4">
            <div className="flex items-center w-full max-w-lg bg-neutral-800 rounded-full overflow-hidden">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-transparent px-4 py-2 text-sm outline-none"
              />
              <button className="bg-neutral-700 px-4 py-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20.87 20.17L15.28 14.58C16.35 13.35 17 11.75 17 10C17 6.13 13.87 3 10 3C6.13 3 3 6.13 3 10C3 13.87 6.13 17 10 17C11.75 17 13.35 16.35 14.58 15.29L20.17 20.88L20.87 20.17ZM10 16C6.69 16 4 13.31 4 10C4 6.69 6.69 4 10 4C13.31 4 16 6.69 16 10C16 13.31 13.31 16 10 16Z"
                    fill="white"
                  />
                </svg>
              </button>
            </div>
            <div className="w-10 h-10 rounded-[100px] bg-neutral-700 p-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 3C10.34 3 9 4.37 9 6.07V11.93C9 13.63 10.34 15 12 15C13.66 15 15 13.63 15 11.93V6.07C15 4.37 13.66 3 12 3ZM18.5 12H17.5C17.5 15.03 15.03 17.5 12 17.5C8.97 17.5 6.5 15.03 6.5 12H5.5C5.5 15.24 7.89 17.93 11 18.41V21H13V18.41C16.11 17.93 18.5 15.24 18.5 12Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-6">
            <div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 13H11V16H9V13H6V11H9V8H11V11H14V13ZM17 6H3V18H17V11.61L21 13.44V8.56L17 10.39V6ZM18 5V8.83L22 7V15L18 13.17V19H2V5H18Z"
                  fill="white"
                />
              </svg>
            </div>
            <div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 4V8H20V4H16ZM19 7H17V5H19V7ZM16 10V14H20V10H16ZM19 13H17V11H19V13ZM10 4V8H14V4H10ZM13 7H11V5H13V7ZM10 10V14H14V10H10ZM13 13H11V11H13V13ZM16 16V20H20V16H16ZM19 19H17V17H19V19ZM10 16V20H14V16H10ZM13 19H11V17H13V19ZM4 4V8H8V4H4ZM7 7H5V5H7V7ZM4 10V14H8V10H4ZM7 13H5V11H7V13ZM4 16V20H8V16H4ZM7 19H5V17H7V19Z"
                  fill="white"
                />
              </svg>
            </div>
            <div>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 20H14C14 21.1 13.1 22 12 22C10.9 22 10 21.1 10 20ZM20 17.35V19H4V17.35L6 15.47V10.32C6 7.40001 7.56 5.10001 10 4.34001V3.96001C10 2.54001 11.49 1.46001 12.99 2.20001C13.64 2.52001 14 3.23001 14 3.96001V4.35001C16.44 5.10001 18 7.41001 18 10.33V15.48L20 17.35ZM19 17.77L17 15.89V10.42C17 7.95001 15.81 6.06001 13.87 5.32001C12.61 4.79001 11.23 4.82001 10.03 5.35001C8.15 6.11001 7 7.99001 7 10.42V15.89L5 17.77V18H19V17.77Z"
                  fill="white"
                />
              </svg>
            </div>
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </header>

        
        <div className="flex gap-2 overflow-x-auto px-6 py-3 border-b border-neutral-800 scrollbar-hide">
          {["All", "YouTube", "Instagram", "Twitter", "TikTok", "Netflix", "Spotify", "Discord", "Tesla"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-1 rounded-full whitespace-nowrap text-sm ${
                filter === item
                  ? "bg-white text-black"
                  : "bg-neutral-800 hover:bg-neutral-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        
        <main className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((site) => (
            <div
              key={site.id}
              onClick={() => setSelected(site)}
              className="cursor-pointer bg-neutral-800 rounded-xl overflow-hidden hover:scale-[1.02] transition"
            >
              <div className="relative">
                <img
                  src={site.img}
                  alt={site.name}
                  className="w-full h-40 object-cover"
                />
                
              </div>
              <div className="p-3 flex items-start gap-3">
                <img
                  src={site.logo}
                  alt={site.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h2 className="font-semibold text-sm">
                    {site.name} Official Promo
                  </h2>
                  <p className="text-xs text-neutral-400 mt-1">
                    {site.author} • {site.views} Views • {site.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>

      
      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-neutral-800 rounded-2xl p-6 w-80 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-3 text-xl hover:text-red-400"
            >
              ×
            </button>
            <img
              src={selected.logo}
              alt={selected.name}
              className="w-20 h-20 mx-auto mb-4 rounded-xl"
            />
            <h2 className="text-center text-xl font-bold mb-2">
              {selected.name}
            </h2>
            <p className="text-sm text-neutral-400 text-center mb-3">
              Founded in {selected.year}
            </p>
            <p className="text-sm text-center">
              <span className="text-neutral-400">Creator(s):</span>{" "}
              {selected.creator}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;














