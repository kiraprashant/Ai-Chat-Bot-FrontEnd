import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import ListSideMessage from "./ListSideMessage";
import { IoMdLogOut } from "react-icons/io";
import { FiSidebar } from "react-icons/fi";
import { PiCodesandboxLogoFill } from "react-icons/pi";
import { BiSolidEdit } from "react-icons/bi";
import { Typography } from "@mui/material";
import { v4 as uuidv4 } from "uuid";

import { useDispatch, useSelector } from "react-redux";
import { AddToChat } from "../Redux/Slices/ChatSlices";
import { Link } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";

function Sidebar() {
  const [Toggle, setToggle] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [unique, setunique] = useState(uuidv4());
  const Dispatch = useDispatch();

  const GetChatDetails = useSelector((state) => state.ChatData.ChatData);
  const [AllList, setAllList] = useState(GetChatDetails);
  const { User, Loading, Error } = useSelector((state) => state.UserData);


  console.log("GetChatDetails : ", GetChatDetails);

  const sortedChats = [...GetChatDetails].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const CreateNewId = () => {
    setunique(uuidv4());
    setActiveIndex(0);
  };

  console.log(GetChatDetails);

  return (
    <Box
      sx={{
        width: Toggle ? "300px" : "60px",
        // minWidth: Toggle ? "360px" : "60px",
        // maxWidth: Toggle ? "360px" : "60px",
        // height: "100%",
        backgroundColor: "#000021",
        color: "white",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflow: "hidden",
        transition: "width 0.2s ease, min-width 0.2s ease",
        boxSizing: "border-box",
      }}
    >
    <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: Toggle ? "space-between" : "center",
    height: "64px",
    px: Toggle ? 2 : 0,
    flexShrink: 0,
    mb: 1,
    boxSizing: "border-box",
  }}
>
  {Toggle && (
    <PiCodesandboxLogoFill
      size={24}
      style={{
        flexShrink: 0,
      }}
    />
  )}

  <Box
    onClick={() => setToggle(!Toggle)}
    sx={{
      width: "40px",
      height: "40px",
      minWidth: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      cursor: "pointer",
      borderRadius: "50%",
      transition: "background-color 0.2s ease",
      "&:hover": {
        backgroundColor: "rgba(255,255,255,0.2)",
      },
    }}
  >
    <FiSidebar size={22} />
  </Box>
</Box>
      <Link
        style={{
          color: "white",
          textDecoration: "none",
        }}
        to={`${unique}`}
      >
        <Box sx={{ px: 1 }}>
          <Box
            sx={{
              // backgroundColor:"rgba(255,255,255,0.3)",
              p: 1,
              fontSize: 18,
              pt: 1,
              borderRadius: 2,
              mb: 1,
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => CreateNewId()}
          >
            <BiSolidEdit
              size={24}
              style={{ paddingRight: Toggle ? "8px" : 0 }}
            />
            {Toggle ? (
              <Typography variant="subtitle2"> New Chat </Typography>
            ) : null}
          </Box>
        </Box>
      </Link>
      {/* Top + Middle */}
      <Box sx={{ flexGrow: 1, overflow: "auto" }}>
        {/* Header */}

        {/* Menu */}
        {Toggle ? (
          <Box sx={{ px: 1, display: "flex", alignItems: "center" }}>
            <Typography
              sx={{ p: 1, fontWeight: 500, opacity: 0.8 }}
              variant="body1"
            >
              My Chat
            </Typography>
            <IoIosArrowDown />
          </Box>
        ) : null}

        {Toggle ? (
          <Box sx={{ p: 1 }}>
            {GetChatDetails.map((elem, i) => (
              <ListSideMessage
                key={i}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                data={elem}
              />
            ))}
          </Box>
        ) : null}
      </Box>

      {/* Bottom */}
      <Box
        sx={{
          borderTop: "1px solid #1e1e1e",
          backgroundColor: "#000021",

          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {Toggle ? (
          <Link to="/profile/">
            {" "}
            <Typography
              variant="body1"
              sx={{
                color: "#fff",
              }}
            >
              {User?.FullName}
            </Typography>{" "}
          </Link>
        ) : null}
        <IoMdLogOut size={24} color="red" />
      </Box>
    </Box>
  );
}

export default Sidebar;
